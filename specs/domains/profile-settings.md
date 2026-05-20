# Profile and Settings

Routes:
- `app/(tabs)/profile.tsx` - Profile hub
- `app/settings/edit-profile.tsx`
- `app/settings/account-security.tsx`
- `app/settings/blocked-users.tsx`
- `app/settings/privacy-security.tsx`
- `app/settings/privacy-policy.tsx`
- `app/settings/terms-of-service.tsx`
- `app/settings/notifications.tsx` - Full notifications list (also drawer on wide)
- `app/support/help-center.tsx`, `app/support/about.tsx`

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

Verification: `createHandleVerificationModal` when extended profile flag on

Footer text from content `profile.footer`

## ProfileMenu links

Both Compact and Wide menus:
- Edit profile -> `/settings/edit-profile`
- Account security -> `/settings/account-security` (via `onChangePassword`)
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
- `VerificationBanner` (feature flag)

`useProfileEditActions`:
- `user$updateProfile` on save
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

`privacy-security.tsx` - `PrivacySecurity/Content` interactive settings copy.

## Feature flags

- `shouldShowVerificationSection` - extended profile + verification UI
- `shouldShowPhysicianProfileMoreMenu` - profile menu density
