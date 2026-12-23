# Security Specification — Rhode Peptide Lip Tint

## 1. Data Invariants
1. **Waitlist Ownership & PII Isolation**: Every `/waitlist/{entryId}` document belongs strictly to the authenticated, email-verified user whose UID equals both `entryId` and `ownerId`. Non-owners cannot `get` or `list` other subscribers' email addresses; only verified admins (`isAdmin()`) may list or manage all entries.
2. **Private Profile Isolation**: `/users/{userId}/profile/info` can only be read or modified by `userId` (with `email_verified == true`) or an admin.
3. **Design Ownership & Schema Integrity**: Every `/users/{userId}/designs/{designId}` document enforces strict hex color regexes, string length caps matching `firebase-blueprint.json`, a fixed 4-item allowlisted `layerOrder` array, immutable `ownerId` and `createdAt`, and server-enforced `request.time` timestamps.
4. **No Client Admin Writes**: `/admins/{userId}` denies all client writes.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated waitlist write**: `create /waitlist/anon` with no auth token -> `PERMISSION_DENIED`.
2. **Unverified email spoofing**: `create /waitlist/u1` with `email_verified: false` claiming admin email -> `PERMISSION_DENIED`.
3. **Cross-user waitlist impersonation**: User `u1` creates `/waitlist/u2` with `ownerId: "u2"` -> `PERMISSION_DENIED`.
4. **Waitlist PII scraping**: Non-admin user `u1` executes `list /waitlist` -> `PERMISSION_DENIED`.
5. **Waitlist shadow field injection**: User `u1` updates `/waitlist/u1` with extra key `isVip: true` -> `PERMISSION_DENIED`.
6. **Immutable field tampering**: User `u1` updates `/waitlist/u1` modifying `ownerId` or `createdAt` -> `PERMISSION_DENIED`.
7. **Forged client timestamp**: User `u1` creates `/waitlist/u1` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` -> `PERMISSION_DENIED`.
8. **Oversized string poisoning**: User `u1` creates `/users/u1/designs/d1` with a 500-char `headline` -> `PERMISSION_DENIED`.
9. **Invalid hex color / script injection in design**: User `u1` saves `accentColor: "javascript:alert(1)"` -> `PERMISSION_DENIED`.
10. **Unbounded layer array injection**: User `u1` saves `layerOrder` with 10 elements or unknown layer IDs -> `PERMISSION_DENIED`.
11. **Path ID poisoning**: User `u1` writes `/users/u1/designs/bad$id%20with!chars` -> `PERMISSION_DENIED`.
12. **Self-assigned admin escalation**: User `u1` creates `/admins/u1` -> `PERMISSION_DENIED`.
