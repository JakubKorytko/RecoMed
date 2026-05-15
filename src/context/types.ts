import type { ReactNode } from 'react';
import type { StorageValues } from '@src/Storage';
import type { ThemeColors } from '@src/theme/colors';
import type { ModalButton, ModalSwitch } from '@components/CustomModal/types';
import type { Ionicon } from '@src/types/misc';
import type { ScrollView, StyleProp, ViewStyle } from 'react-native';
import type {
  ContentGroupPath,
  ContentMethodParams,
  ContentPath,
  ContentPrimitiveType,
  Language,
} from '@src/content/types';
import type { Get } from 'type-fest';
import type { Locale } from '@src/content/meta.types';
import type { APIStatusValue, APITypes } from '@api';

type NotificationsDrawerProviderProps = {
  children: ReactNode;
};

type NotificationsDrawerContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

interface ThemeContextType {
  isDarkMode: boolean;
  themeMode: StorageValues['themeMode'];
  colors: ThemeColors;
  setThemeMode: (mode: StorageValues['themeMode']) => void;
  toggleDarkMode: () => void;
}

interface ThemeProviderProps {
  children: ReactNode;
}

interface ModalConfig {
  title: string;
  message?: string;
  buttons?: ModalButton[];
  icon?: Ionicon;
  iconColor?: string;
  switches?: ModalSwitch[];
  showVerticalScroll?: boolean;
  scrollViewStyles?: StyleProp<ViewStyle>;
}

interface ModalContextType {
  showModal: (config: ModalConfig) => void;
  hideModal: () => void;
}

interface ModalProviderProps {
  children: ReactNode;
}

interface ContentContextType {
  content: <T extends ContentPath>(
    path: T,
    ...args: ContentMethodParams<T>
  ) => string;
  contentGroup: <T extends ContentGroupPath>(
    path: T,
  ) => Get<ContentPrimitiveType, T>;
  language: Language;
  locale: Locale;
  changeLanguage: (language: Language) => void;
}

interface ContentProviderProps {
  children: ReactNode;
}

interface DataBankContextType {
  currentUser: APITypes.User.User | null;
  currentUserStatus: APIStatusValue;
  refreshCurrentUser: () => Promise<void>;
}

interface DataBankProviderProps {
  children: ReactNode;
}

type CaseCommentScrollContextValue = {
  scrollView: ScrollView | null;
  targetCommentId: number | null;
  clearScrollTarget: () => void;
};

type CaseCommentScrollProviderProps = CaseCommentScrollContextValue & {
  children: ReactNode;
};

type MeasuredRepliesListener = () => void;

type MeasuredRepliesExpandRegistry = {
  get: (key: string) => boolean;
  set: (key: string, value: boolean) => void;
  subscribe: (onStoreChange: MeasuredRepliesListener) => () => void;
};

export type {
  NotificationsDrawerProviderProps,
  NotificationsDrawerContextValue,
  ThemeProviderProps,
  ThemeContextType,
  ModalConfig,
  ModalProviderProps,
  ModalContextType,
  ContentContextType,
  ContentProviderProps,
  DataBankProviderProps,
  DataBankContextType,
  CaseCommentScrollContextValue,
  CaseCommentScrollProviderProps,
  MeasuredRepliesListener,
  MeasuredRepliesExpandRegistry,
};
