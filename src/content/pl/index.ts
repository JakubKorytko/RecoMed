import common from './common';
import termsOfService from './termsOfService';
import faq from './faq';
import cases from './cases';
import privacyAndPolicy from './privacyAndPolicy';
import privacyAndSecurity from './privacyAndSecurity';
import discussions from './discussions';
import profile from './profile';
import notifications from './notifications';
import helpCenter from './helpCenter';
import about from './about';
import drugLookup from './drugLookup';
import interactionChecker from './interactionChecker';
import home from './home';
import chat from './chat';
import physician from './physician';
import community from './community';
import login from './login';
import moderation from './moderation';
import verification from './verification';
import savedPosts from './savedPosts';
import videoTutorials from './videoTutorials';
import recommendations from './recommendations';
import development from './development';
import demo from './demo';
import legal from './legal';
import type { ContentPrimitiveType } from '@src/content/types';

const pl = {
  common,
  termsOfService,
  faq,
  cases,
  privacyAndPolicy,
  privacyAndSecurity,
  discussions,
  profile,
  notifications,
  helpCenter,
  about,
  drugLookup,
  interactionChecker,
  home,
  chat,
  physician,
  community,
  login,
  moderation,
  verification,
  savedPosts,
  videoTutorials,
  recommendations,
  development,
  demo,
  legal,
} as const satisfies ContentPrimitiveType;

export default pl;
