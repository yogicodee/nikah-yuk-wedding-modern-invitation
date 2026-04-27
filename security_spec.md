# Security Specification - NikahYuk

## 1. Data Invariants
- An invitation must have a unique slug.
- Only the owner of an invitation can modify it.
- Anyone can read an invitation if they have the slug (slug-based discovery).
- Anyone can submit an RSVP to an invitation, but they cannot edit or delete it once submitted (or maybe only owner can manage).
- Users can only edit their own profile.

## 2. The "Dirty Dozen" Payloads (Deny Examples)
1. **Identity Spoofing**: Attempt to create an invitation with `ownerId` of another user.
2. **Slug Hijacking**: Attempt to update an existing invitation's slug to steal a URL.
3. **Ghost Fields**: Adding `isVerified: true` to a user profile.
4. **Invalid Date**: Wedding date in the past or invalid format.
5. **Unauthorized RSVP Deletion**: A guest trying to delete their own or others' RSVPs.
6. **Bypass Membership**: Attempt to RSVP to a non-existent invitation ID.
7. **Resource Poisoning**: Extremely long string in `groomName`.
8. **Admin Promotion**: User trying to set `role: 'admin'` on their own profile.
9. **Creation Timestamp Spoofing**: Sending a `createdAt` from the client.
10. **Partial Update Violation**: Trying to update `ownerId` field.
11. **Mass RSVP Extraction**: Attempting to list all RSVPs across all invitations.
12. **Unverified Email Write**: User with unverified email trying to create an invitation.

## 3. Test Runner Concept (firestore.rules.test.ts)
The tests will verify that:
- `create` on `/invitations` requires `auth.uid == incoming().ownerId` and `email_verified == true`.
- `update` on `/invitations` requires `auth.uid == existing().ownerId` and `incoming().ownerId == existing().ownerId`.
- `create` on `/invitations/{id}/rsvps/{rsvpId}` is allowed for anyone (public) but must be a valid schema.
- `list` on `/invitations/{id}/rsvps` is only allowed for the invitation owner.
