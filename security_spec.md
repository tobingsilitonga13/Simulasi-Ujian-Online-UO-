# Firestore Security Specification — Mr. T Official Apps

## 1. Data Invariants
1. **Strict Document IDs (`isValidId`)**: Every document ID under `/reflections/{reflectionId}`, `/developer_ratings/{ratingId}`, `/app_config/{configId}`, `/developer_features/{featureId}`, and `/portal_bar_overrides/{barId}` must match `^[a-zA-Z0-9_\-]+$` with length <= 128.
2. **Developer-Only Global Reads & Configuration Writes (`isDeveloperAdmin`)**: Only the two verified developer accounts (`request.auth != null && request.auth.token.email_verified == true && request.auth.token.email is string && request.auth.token.email.lower() in ['tobingsilitonga13@gmail.com', 'ecampusuttobingsilitonga@gmail.com']`) can read/delete participant feedback (`reflections`, `developer_ratings`) and mutate studio organization (`/app_config/portal_studio`, `/developer_features/*`, `/portal_bar_overrides/*`).
3. **Immutable Append-Only Feedback Submissions**: `update` is completely denied (`if false;`) on both `/reflections` and `/developer_ratings`.
4. **Public Non-PII Configuration Reads**:
   - `/app_config/portal_studio`: readable only via single-document `get` (`allow list: if false;`), never containing user emails or PII (`updatedByUid` stores Firebase UID only).
   - `/developer_features/{featureId}`: enabled features (`resource.data.enabled == true`) are readable/listable by visitors; disabled drafts are readable only by `isDeveloperAdmin()`.
   - `/portal_bar_overrides/{barId}`: limited strictly to known built-in bar IDs (`simulasi`, `dokumen`, `drillbit`, `modul`, `karil`, `privasi`) with `isPublic == true`.
5. **Safe External Link & Update-Gap Guards**:
   - `DeveloperFeature` with `actionType == 'external-link'` strictly validates `actionValue` matches `^https?://.+` (rejecting `javascript:` or `data:` schemes).
   - `createdAt` is immutable on updates (`incoming().createdAt == existing().createdAt`), and `updatedAt` must equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Shadow/Ghost Field Injection (Reflection / DeveloperFeature)**: Extra unexpected key injected into any document -> Rejected by `keys().hasOnly(...)` / `affectedKeys().hasOnly(...)`.
2. **Client Timestamp Spoofing**: Submitting client timestamps instead of `serverTimestamp()` -> Rejected by `== request.time`.
3. **Oversized Payload (Denial of Wallet)**: Strings exceeding blueprint `maxLength` or `disabledIds.size() > 40` -> Rejected by `.size()` bounds.
4. **Document ID Poisoning**: IDs > 128 chars or containing spaces/`$` -> Rejected by `isValidId()`.
5. **Non-Admin Studio Config Tampering**: Visitor attempting to disable apps or publish announcements at `/app_config/portal_studio` -> Rejected by `isDeveloperAdmin()`.
6. **Malicious Redirect Injection (`javascript:` XSS)**: Developer feature with `actionType: 'external-link'` and `actionValue: 'javascript:alert(1)'` -> Rejected by regex `^https?://.+`.
7. **Unauthorized Draft Scraping**: Visitor listing `/developer_features` where `enabled == false` -> Rejected by `resource.data.enabled == true || isDeveloperAdmin()`.
8. **Blanket `app_config` Listing**: Any list query against `/app_config` -> Rejected by `allow list: if false;`.
9. **Spoofed `updatedByUid`**: Admin payload claiming another user's UID -> Rejected by `data.updatedByUid == request.auth.uid`.
10. **Immutable `createdAt` Tampering**: Updating a feature's `createdAt` timestamp -> Rejected by `incoming().createdAt == existing().createdAt`.
11. **Non-Admin Read / Scrape Attempt on Reflections/Ratings**: Unauthenticated or third-party user reading `/reflections` or `/developer_ratings` -> Rejected by `isDeveloperAdmin()`.
12. **Email Spoofing Without Verification**: Signed-in token with admin email and `email_verified: false` -> Rejected by `request.auth.token.email_verified == true`.
