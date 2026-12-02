# Firestore Security Specification — Simulasi Ujian Online (UO) mandiri Universitas Terbuka

## 1. Data Invariants
1. **Strict Document IDs (`isValidId`)**: Every document ID under `/reflections/{reflectionId}` and `/developer_ratings/{ratingId}` must match `^[a-zA-Z0-9_\-]+$` with length <= 128.
2. **Developer-Only Global Reads & Moderation (`isDeveloperAdmin`)**: Only the verified developer account (`request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'tobingsilitonga13@gmail.com'`) can `get`, `list`, or `delete` entries across `/reflections` and `/developer_ratings`. Unauthenticated visitors or other Google accounts cannot scrape participant names, scores, or feedback.
3. **Immutable Append-Only Submissions**: `update` is completely denied (`if false;`) on both `/reflections` and `/developer_ratings` so neither participants nor third parties can alter submitted feedback or timestamps.
4. **Strict Schema & Bounds (`keys().hasAll` + `keys().hasOnly`)**:
   - `Reflection`: Requires `studentName` (2..80 chars), `courseLabel` (1..120 chars), `readiness` in `['menguasai', 'pendalaman', 'kesulitan']`, `reflectionText` (10..1500 chars), `nextAction` (0..300 chars), `createdAt == request.time`, and optional `examScore` (int/float `0 <= examScore <= 100`). No extra shadow keys allowed.
   - `DeveloperRating`: Requires `studentName` (2..80 chars), `prodi` in `['PGSD', 'PAI', 'KEARSIPAN']`, `rating` integer in `1..5`, `feedbackText` (0..1500 chars), `createdAt == request.time`. No extra shadow keys allowed.
5. **Server Timestamp Integrity**: Client-provided timestamps are rejected; `createdAt` must strictly equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Shadow/Ghost Field Injection (Reflection)**: `{ studentName: "Budi", courseLabel: "FSAR4101", readiness: "menguasai", reflectionText: "Sangat jelas dan membantu sekali", nextAction: "", createdAt: request.time, isAdmin: true }` -> Rejected by `hasOnly(...)`.
2. **Shadow/Ghost Field Injection (Rating)**: `{ studentName: "Ani", prodi: "PGSD", rating: 5, feedbackText: "Bagus", createdAt: request.time, verified: true }` -> Rejected by `hasOnly(...)`.
3. **Client Timestamp Spoofing**: Submitting `createdAt: Timestamp.fromDate(new Date('2020-01-01'))` instead of `serverTimestamp()` -> Rejected by `data.createdAt == request.time`.
4. **Oversized String Payload (Denial of Wallet)**: `reflectionText` with 5,000 chars or `studentName` with 250 chars -> Rejected by `.size() <= 1500` / `.size() <= 80`.
5. **Document ID Poisoning**: Creating `/reflections/${'x'.repeat(200)}` or ID containing `$` / spaces -> Rejected by `isValidId()`.
6. **Out-of-Range Star Rating**: `{ ..., rating: 99 }` or `{ ..., rating: 0 }` or `{ ..., rating: "5" }` -> Rejected by `data.rating is int && data.rating >= 1 && data.rating <= 5`.
7. **Invalid Prodi Enum**: `{ ..., prodi: "HUKUM" }` -> Rejected by `data.prodi in ['PGSD', 'PAI', 'KEARSIPAN']`.
8. **Invalid Readiness Enum**: `{ ..., readiness: "master" }` -> Rejected by `data.readiness in ['menguasai', 'pendalaman', 'kesulitan']`.
9. **Out-of-Range Exam Score**: `{ ..., examScore: 150 }` or `{ ..., examScore: "100" }` -> Rejected by examScore range/type check.
10. **Blank / Short Reflection Spam**: `reflectionText: "ok"` (< 10 chars) or `studentName: "A"` (< 2 chars) -> Rejected by `.size() >= 10` / `.size() >= 2`.
11. **Non-Admin Read / Scrape Attempt**: Unauthenticated or third-party user (`hacker@example.com`) calling `getDocs(collection(db, 'reflections'))` or `getDoc(...)` -> Rejected by `isDeveloperAdmin()`.
12. **Email Spoofing Without Verification**: Signed-in token with `email: 'tobingsilitonga13@gmail.com'` and `email_verified: false` attempting `list` or `delete` -> Rejected by `request.auth.token.email_verified == true`.
