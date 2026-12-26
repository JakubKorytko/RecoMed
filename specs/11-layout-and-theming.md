# Layout and Theming

## ThemeContext (light / dark / system)

`src/context/ThemeContext.tsx`

  - `themeMode`: `light` | `dark` | `system` (`values.themes`), persisted in `Storage`.
  - `isDarkMode`: system follows `useColorScheme()`; otherwise explicit mode.
  - `colors`: from `getColors(isDarkMode)` in `src/theme/colors.ts`.
  - Default `system`. Profile and auth screens pick the mode in `ThemeSelectionModal`.
  - Returns `null` until stored preference loads (avoids theme flash).

## Color tokens and spacing (`src/theme`)

`colors.ts` - Shared palette (primary teal, secondary coral, neutral slate, semantic success/warning/error/info) plus theme-specific background, text, and border tokens via `getColors(isDarkMode)`.

`sizes.ts` - borderRadius (sm–full), spacing (xs–xxxl), shadows (sm/md/lg with boxShadow and elevation).

`typography.ts` - font families and text styles used across components.

`textInputStyles.ts` - shared TextInput styling helpers.

`types.ts` - `SizeObject`, `ResponsiveLayout` (`'compact'` | `'wide'`).

## useResponsiveLayout breakpoints

`src/hooks/useResponsiveLayout.ts` + `src/theme/breakpoints.ts`

  - `Breakpoints.wide` = 1024 (CSS pixels from `useWindowDimensions` width).
  - `layout` = `width >= 1024 ? 'wide' : 'compact'`.
  - Returns `{ width, layout, isWide, breakpoints }`.

Used throughout navigation, case/discussion detail, messages, profile, and `AuthenticatedShell`.

## Compact vs Wide component pattern

Feature screens split layout by `isWide`:

  - Case detail: `CaseDetail/Wide.tsx` vs `Compact.tsx`; wide uses `CaseDetailWideLayout` wrapping `DetailWideLayout`.
  - Discussion detail: `DiscussionDetail/Wide.tsx` vs `Compact.tsx`; compact uses `StickyKeyboardFooter` for reply input.
  - Messages: wide shows list + embedded `ChatThread`; narrow pushes `/messages/[id]`.
  - Physicians, profile edit, account security, case new - parallel wide/narrow or column layouts.

Screen entry files (e.g. `app/case/[id].tsx`) choose Wide or Compact based on `useResponsiveLayout()`.

## PersistentNavBar placement

`src/components/PersistentNavBar/index.tsx` - delegates to `PersistentNavBarWide` or `PersistentNavBarCompact`.

`AuthenticatedShell` (`src/core/RootLayout/AuthenticatedShell.tsx`):
  - Wide: left sidebar `PersistentNavBar`, content fills remainder.
  - Narrow: content on top, bottom tab bar `PersistentNavBar`.
  - `NotificationsDrawer` overlays shell (URL `panel=notifications`).
  - Hidden on auth screens and when `showPersistentNav` is `false`.

Nav items: home, community, cases, messages, profile - paths and active-state rules include related deep links (e.g. `/case/*` under cases).

## DetailWideLayout and thread panes

`src/components/DetailWideLayout/index.tsx` - two-column shell for detail + thread:

  - Left `detailsPane`: `ScrollView` for metadata/body.
  - Right `threadPane`: card with thread `ScrollView` and `threadComposer` footer.
  - `ThreadPaneLayoutProvider` supplies measured content width for nested reply layout.
  - Used by case and discussion wide layouts.

`fillStyle.ts` (`detailWideHostFill`) lets `ApiStatusView` placeholders fill the wide host.

## Keyboard handling

Root: `KeyboardProvider` from `react-native-keyboard-controller` in `app/_layout.tsx`.

`StickyKeyboardFooter` - wraps composer areas; on native uses `KeyboardStickyView` with offset from `useKeyboardStickyOffset` (accounts for tab bar when `aboveTabBar`). On web, plain `View`.

`FormKeyboardRoot` / `KeyboardAvoidingView` - eslint rules steer forms toward shared keyboard-aware components instead of raw `KeyboardAvoidingView`.

Chat thread composer and discussion compact reply input use `StickyKeyboardFooter`.

Android `app.json` sets `softwareKeyboardLayoutMode: resize`.

## Content / i18n

All user-visible strings go through `useContent()` (en/pl). Persistence, file layout, and how to add keys: **[15-content-i18n.md](15-content-i18n.md)**.

## Safe areas and AuthenticatedShell layout

`SafeAreaProvider` at root; `RootLayoutContent` uses `SafeAreaView` edges top, left, right.

`PersistentNavBar` and `DevSettingsBanner` respect safe area insets (banner uses `useSafeAreaInsets`).

`AuthenticatedShell` styles (`authenticatedShellWide` / `authenticatedShellNarrow`) flex the content region; background from `colors.background.primary`.

`StatusBar` style follows `isDarkMode` via `refs.theme` mapping in `_layout`.
