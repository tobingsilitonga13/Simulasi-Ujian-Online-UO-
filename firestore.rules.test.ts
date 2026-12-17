import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');
const rulesText = fs.readFileSync(rulesPath, 'utf-8');
const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf-8'));

test('firestore.rules enforces default-deny catch-all, rules_version 2, and covers every blueprint collection', () => {
  assert.match(rulesText, /rules_version\s*=\s*'2'/);
  assert.match(rulesText, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);

  const collectionPaths = Object.keys(blueprint.firestore);
  assert.deepEqual(collectionPaths.sort(), [
    '/app_config/{configId}',
    '/birthday_wishes/{wishId}',
    '/developer_features/{featureId}',
    '/developer_ratings/{ratingId}',
    '/initial_checkins/{checkinId}',
    '/portal_bar_overrides/{barId}',
    '/reflections/{reflectionId}',
    '/visitor_logs/{logId}',
  ]);

  assert.match(rulesText, /match \/reflections\/\{reflectionId\}/);
  assert.match(rulesText, /match \/developer_ratings\/\{ratingId\}/);
  assert.match(rulesText, /match \/app_config\/\{configId\}/);
  assert.match(rulesText, /match \/developer_features\/\{featureId\}/);
  assert.match(rulesText, /match \/portal_bar_overrides\/\{barId\}/);
  assert.match(rulesText, /match \/visitor_logs\/\{logId\}/);
  assert.match(rulesText, /match \/initial_checkins\/\{checkinId\}/);
  assert.match(rulesText, /match \/birthday_wishes\/\{wishId\}/);
});

test('firestore.rules enforces Dirty Dozen security invariants (developer email_verified, strict keys, bounds, URL guard)', () => {
  // Developer admin read/delete/write requires verified email restricted strictly to the two developer accounts
  assert.match(rulesText, /request\.auth\.token\.email_verified\s*==\s*true/);
  assert.match(rulesText, /'tobingsilitonga13@gmail\.com'/);
  assert.match(rulesText, /'ecampusuttobingsilitonga@gmail\.com'/);
  assert.match(rulesText, /request\.auth\.token\.email\.lower\(\)\s+in\s+\[/);
  assert.match(rulesText, /allow get: if isDeveloperAdmin\(\) && isValidId\(/);
  assert.match(rulesText, /allow list: if isDeveloperAdmin\(\);/);
  assert.match(rulesText, /allow delete: if isDeveloperAdmin\(\) && isValidId\(/);

  // Immutable feedback entries (no updates)
  assert.match(rulesText, /allow update: if false;/);

  // Studio collections restrict mutations to developer admin & enforce UID match, timestamps, and HTTPS links
  assert.match(rulesText, /data\.updatedByUid == request\.auth\.uid/);
  assert.match(rulesText, /data\.actionType != 'external-link' \|\| data\.actionValue\.matches\('\^https\?:\/\/\.\+'\)/);
  assert.match(rulesText, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rulesText, /configId == 'portal_studio'/);

  // Strict keys & ID hardening
  assert.match(rulesText, /isValidId\(id\)/);
  assert.match(rulesText, /data\.keys\(\)\.hasAll\(/);
  assert.match(rulesText, /data\.keys\(\)\.hasOnly\(/);

  // Branding & countdown validation matching firebase-blueprint.json
  assert.match(rulesText, /data\.appName is string &&\s*data\.appName\.size\(\) <= 60/);
  assert.match(rulesText, /data\.appSubtitle is string &&\s*data\.appSubtitle\.size\(\) <= 80/);
  assert.match(rulesText, /data\.appLogoUrl is string &&\s*data\.appLogoUrl\.size\(\) <= 120000/);
  assert.match(rulesText, /data\.appLogoUrl\.matches\('\^data:image\/\(png\|jpeg\|jpg\|webp\);base64,\[A-Za-z0-9\+\/=\]\+\$'\)/);
  assert.match(rulesText, /data\.announcementCountdownEnabled is bool/);
  assert.match(rulesText, /data\.announcementCountdownLabel is string &&\s*data\.announcementCountdownLabel\.size\(\) <= 60/);
  assert.match(rulesText, /data\.announcementCountdownTargetAt is string &&\s*data\.announcementCountdownTargetAt\.size\(\) <= 40/);

  // Enum & boundary validations matching firebase-blueprint.json
  assert.match(rulesText, /data\.readiness in \['menguasai', 'pendalaman', 'kesulitan'\]/);
  assert.match(rulesText, /data\.prodi in \['PGSD', 'PAI', 'KEARSIPAN'\]/);
  assert.match(rulesText, /data\.rating is int &&\s*data\.rating >= 1 &&\s*data\.rating <= 5/);
  assert.match(rulesText, /data\.reflectionText\.size\(\) >= 10 &&\s*data\.reflectionText\.size\(\) <= 1500/);
  assert.match(rulesText, /data\.eventType in \['visit', 'feature', 'exam'\]/);
  assert.match(rulesText, /data\.deviceType in \['Desktop', 'Mobile', 'Tablet'\]/);
  assert.match(rulesText, /data\.deviceBrand is string &&\s*data\.deviceBrand\.size\(\) >= 1 &&\s*data\.deviceBrand\.size\(\) <= 80/);
  assert.ok(blueprint.entities.VisitorLog.properties.deviceBrand);
  assert.match(rulesText, /data\.mood in \['bersyukur', 'bahagia', 'semangat', 'sedih', 'bingung', 'ragu', 'lelah'\]/);
  assert.match(rulesText, /data\.reflectionAnswer\.size\(\) >= 3 &&\s*data\.reflectionAnswer\.size\(\) <= 600/);
  assert.ok(blueprint.entities.InitialCheckin);
  assert.match(rulesText, /data\.senderName\.size\(\) >= 2 &&\s*data\.senderName\.size\(\) <= 80/);
  assert.match(rulesText, /data\.wishMessage\.size\(\) >= 5 &&\s*data\.wishMessage\.size\(\) <= 600/);
  assert.match(rulesText, /data\.birthdayYear is int &&\s*data\.birthdayYear >= 2024 &&\s*data\.birthdayYear <= 2100/);
  assert.ok(blueprint.entities.BirthdayWish);
  assert.match(rulesText, /\(data\.visitorType != 'pengembang' \|\| isDeveloperAdmin\(\)\)/);
});
