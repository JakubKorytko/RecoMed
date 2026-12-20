# Profile and Settings

Routes:
- `app/(tabs)/profile.tsx` - Profile hub
- `app/settings/edit-profile.tsx`
- `app/settings/account-security.tsx`
- `app/settings/blocked-users.tsx`
- `app/settings/privacy-security.tsx` - see [privacy-and-sessions.md](privacy-and-sessions.md)
- `app/settings/verification.tsx` - see [verification.md](verification.md)
- `app/settings/saved-posts.tsx` - see [saved-posts.md](saved-posts.md)
- `app/settings/privacy-policy.tsx`
- `app/settings/terms-of-service.tsx`
- `app/settings/notifications.tsx` - Full notifications list (also drawer on wide)
- `app/support/help-center.tsx`, `app/support/about.tsx`, `app/support/video-tutorials.tsx` (see [video-tutorials.md](video-tutorials.md))

Core: `src/core/Profile/`, `ProfileEdit/`, `AccountSecurity/`, `BlockedUsers/`, `PrivacySecurity/`, etc.

## Profile tab (`app/(tabs)/profile.tsx`)

Sections:
- `ProfileHeader` - avatar edit opens photo upload modal chain
- `ProfileStats` - `stats$getUserStats` for current user
- `ProfileBio` - link to edit profile
- `ProfileMenu` - settings links and toggles

Local toggles (modals, not all persisted to API on profile screen):
- `notificationsEnabled` - informational modal only on toggle
- `isDarkMode` - `ThemeContext` toggle + modal
- `selectedLanguage` - `LanguageSelectionModal`, `changeLanguage`

Actions:
- Edit bio -> `/settings/edit-profile`
- Change password / delete account -> `/settings/account-security`
- Sign out -> `user$logout`, `refreshCurrentUser`, `/auth/login`

Verification: the menu entry opens `/settings/verification` (see [verification.md](verification.md))

Footer text from content `profile.footer`

## ProfileMenu links

Both Compact and Wide menus:
- Edit profile -> `/settings/edit-profile`
- Account security -> `/settings/account-security` (via `onChangePassword`)
- Verification -> `/settings/verification`
- Saved posts -> `/settings/saved-posts`
- Privacy and security -> `/settings/privacy-security`
- Blocked users -> `/settings/blocked-users` (see [social.md](social.md))
- Notifications toggle (local); bell in Header -> `/settings/notifications` on wide
- Help center -> `/support/help-center`
- About -> `/support/about`
- Privacy policy -> `/settings/privacy-policy`
- Terms -> `/settings/terms-of-service`
- Moderation panel -> `/admin/moderation` (if `canAccessModerationPanel(role)`)

## Edit profile (`app/settings/edit-profile.tsx`)

`ProfileEditProvider` sections:
- `ProfilePhoto` - avatar upload via `ImageUploader.upload('avatar')`
- `BasicInfoSection` - name, email
- `ProfessionalInfoSection` - hospital, specialization, years
- `AboutSection` - bio
- `VerificationBanner` - real status from `user$getVerification`, links to `/settings/verification`

`useProfileEditActions`:
- `user$updateProfile` on save; the name field must contain a first and a last name (split on whitespace), a single word is rejected with `profile.edit.modals.enterFullName`
- `handleChangePhoto`: pick library, validate size, multipart avatar upload, refresh user

Complete-profile screen reuses same sections with completion gate UI.

## Account security

`ChangePasswordCard`, `DeleteAccountCard`
- Password change API from card forms
- Delete account clears token and redirects login

## Blocked users

`user$getBlockedUsers` list
- Unblock via `user$unblockUser` per row
- Compact / Wide layouts

## Static legal pages

`privacy-policy.tsx`, `terms-of-service.tsx` - render `PrivacyPolicy` / `TermsOfService` content components (Compact/Wide readable text).

`privacy-security.tsx` - `PrivacySecurity/Content`: privacy toggles and active sessions, backed by the API (see [privacy-and-sessions.md](privacy-and-sessions.md)).
