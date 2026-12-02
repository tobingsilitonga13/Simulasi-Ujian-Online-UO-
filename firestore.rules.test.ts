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
    '/developer_ratings/{ratingId}',
    '/reflections/{reflectionId}',
  ]);

  assert.match(rulesText, /match \/reflections\/\{reflectionId\}/);
  assert.match(rulesText, /match \/developer_ratings\/\{ratingId\}/);
});

test('firestore.rules enforces Dirty Dozen security invariants (developer email_verified, server timestamp, strict keys, no updates)', () => {
  // Developer admin read/delete requires verified email
  assert.match(rulesText, /request\.auth\.token\.email_verified\s*==\s*true/);
  assert.match(rulesText, /request\.auth\.token\.email\s*==\s*'tobingsilitonga13@gmail\.com'/);
  assert.match(rulesText, /allow get: if isDeveloperAdmin\(\) && isValidId\(/);
  assert.match(rulesText, /allow list: if isDeveloperAdmin\(\);/);
  assert.match(rulesText, /allow delete: if isDeveloperAdmin\(\) && isValidId\(/);

  // Immutable entries (no updates)
  assert.match(rulesText, /allow update: if false;/);

  // Server timestamp integrity
  assert.match(rulesText, /data\.createdAt\s*==\s*request\.time/);

  // Strict keys & ID hardening
  assert.match(rulesText, /isValidId\(id\)/);
  assert.match(rulesText, /data\.keys\(\)\.hasAll\(/);
  assert.match(rulesText, /data\.keys\(\)\.hasOnly\(/);

  // Enum & boundary validations matching firebase-blueprint.json
  assert.match(rulesText, /data\.readiness in \['menguasai', 'pendalaman', 'kesulitan'\]/);
  assert.match(rulesText, /data\.prodi in \['PGSD', 'PAI', 'KEARSIPAN'\]/);
  assert.match(rulesText, /data\.rating is int &&\s*data\.rating >= 1 &&\s*data\.rating <= 5/);
  assert.match(rulesText, /data\.reflectionText\.size\(\) >= 10 &&\s*data\.reflectionText\.size\(\) <= 1500/);
});
