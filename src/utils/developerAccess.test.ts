import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEVELOPER_ADMIN_EMAILS,
  isDeveloperEmail,
  mapGoogleAuthError,
} from './developerAccess';

test('developerAccess allowlist contains exactly the two authorized developer emails', () => {
  assert.deepEqual(
    [...DEVELOPER_ADMIN_EMAILS],
    ['tobingsilitonga13@gmail.com', 'ecampusuttobingsilitonga@gmail.com']
  );
});

test('isDeveloperEmail grants access only to verified authorized developer emails', () => {
  assert.equal(isDeveloperEmail('tobingsilitonga13@gmail.com', true), true);
  assert.equal(isDeveloperEmail('ecampusuttobingsilitonga@gmail.com', true), true);
  assert.equal(isDeveloperEmail('  TobingSilitonga13@gmail.com ', true), true);
  assert.equal(isDeveloperEmail('ECAMPUSUTTOBINGSILITONGA@GMAIL.COM', true), true);
});

test('isDeveloperEmail denies unverified, blank, null, or unauthorized emails', () => {
  assert.equal(isDeveloperEmail('tobingsilitonga13@gmail.com', false), false);
  assert.equal(isDeveloperEmail('ecampusuttobingsilitonga@gmail.com', false), false);
  assert.equal(isDeveloperEmail('oranglain@gmail.com', true), false);
  assert.equal(isDeveloperEmail('tobingsilitonga13@gmail.com.evil.com', true), false);
  assert.equal(isDeveloperEmail('fake+tobingsilitonga13@gmail.com', true), false);
  assert.equal(isDeveloperEmail('', true), false);
  assert.equal(isDeveloperEmail(null, true), false);
  assert.equal(isDeveloperEmail(undefined, true), false);
});

test('mapGoogleAuthError translates Firebase Auth codes into actionable Indonesian guidance', () => {
  const blocked = mapGoogleAuthError({ code: 'auth/popup-blocked', message: 'blocked' });
  assert.equal(blocked.code, 'auth/popup-blocked');
  assert.match(blocked.message, /diblokir/i);
  assert.doesNotMatch(blocked.message, /pengalihan/i);

  const domain = mapGoogleAuthError({ code: 'auth/unauthorized-domain', message: 'domain' });
  assert.equal(domain.code, 'auth/unauthorized-domain');
  assert.match(domain.message, /Authorized Domains/i);

  const network = mapGoogleAuthError(new Error('Firebase: Error (auth/network-request-failed).'));
  assert.equal(network.code, 'auth/network-request-failed');
  assert.match(network.message, /internet/i);
});
