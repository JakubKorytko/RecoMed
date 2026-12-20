import { APIStatus } from '@api';

type ResourceStatus = (typeof APIStatus)[keyof typeof APIStatus];

/** A loaded screen has nothing to show when the fetch failed or returned no record. */
const isMissingResource = (status: ResourceStatus, record: unknown) =>
  status === APIStatus.failed || (status === APIStatus.success && !record);

export default isMissingResource;
