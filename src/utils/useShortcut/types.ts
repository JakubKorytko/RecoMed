import type { Alphanumeric } from 'type-fest';

type ShortcutKey = 'ctrl' | 'cmd' | 'meta' | 'shift' | 'alt' | Alphanumeric;

type Shortcut = ShortcutKey | ShortcutKey[];

export type { ShortcutKey, Shortcut };
