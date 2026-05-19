import user from './user';
import cases from './cases';
import discussions from './discussions';
import messages from './messages';
import notifications from './notifications';
import uploads from './uploads';
import feed from './feed';
import drugs from './drugs';
import stats from './stats';
import reports from './reports';
import type { APIs } from '@api/types/internal.types';

const availableAPIs = {
  user,
  cases,
  discussions,
  messages,
  notifications,
  uploads,
  feed,
  drugs,
  stats,
  reports,
} as const satisfies APIs;

export default availableAPIs;
