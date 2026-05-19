import * as CallAPISessionCache from './callAPISessionCache';
import * as SessionCacheInvalidation from './sessionCacheInvalidation';

const APISessionCache = {
  ...SessionCacheInvalidation,
  ...CallAPISessionCache,
};

export default APISessionCache;
