# Ratescape Academy — Firestore Security Spec (Phase 0)

## 1. Data Invariants
1. **Strict Ownership**: Every document under `/users/{userId}` and `/users/{userId}/transactions/{txId}` is strictly private to the authenticated, email-verified user whose `request.auth.uid == userId`.
2. **Master Gate Relational Sync**: A transaction under `/users/{userId}/transactions/{txId}` can only be created, updated, or read if the parent profile `/users/{userId}` exists and `ownerId == request.auth.uid`.
3. **Immutable Identity & Timestamps**: `uid`, `ownerId`, and `createdAt` can never be mutated after creation; `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
4. **Bounded Sizes & Arrays**: All strings have explicit `.size()` limits, all document IDs match `^[a-zA-Z0-9_\-]+$` (<= 128 chars), and arrays are strictly bounded (`completedModules <= 10`, `completedChallenges <= 60`, `unlockedItems <= 20`, `unlockedCards <= 30`).
5. **Zero Shadow Fields**: Every create enforces `hasAll` + `hasOnly`, and every update enforces `affectedKeys().hasOnly(...)` combined with full `isValid[Entity](incoming())`.

## 2. "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated read**: Unauthenticated client reads `/users/alice`.
2. **Cross-user profile read**: Verified user `bob` reads `/users/alice`.
3. **Unverified email write**: User with `email_verified: false` attempts to create `/users/alice`.
4. **Identity spoofing**: User `bob` writes `/users/bob` with `{ uid: "alice", ... }`.
5. **Shadow / ghost field injection**: User `alice` creates `/users/alice` with extra `{ isAdmin: true }`.
6. **Immutable timestamp tampering**: User `alice` updates `/users/alice` and alters `createdAt`.
7. **Client-forged updatedAt**: User `alice` updates `/users/alice` with `updatedAt` != `request.time`.
8. **ID poisoning**: User `alice` creates transaction with 200-char ID or invalid characters `tx/../../hack`.
9. **Orphan transaction write**: User `alice` creates `/users/alice/transactions/tx1` before `/users/alice` exists.
10. **Negative or NaN amount**: User `alice` creates transaction with `amount: -500` or `title` > 100 chars.
11. **Array flooding**: User `alice` updates `unlockedCards` with 35 items (> 30 max).
12. **Cross-user list query**: User `bob` lists `/users/alice/transactions`.
