import type { APIStatusValue, APITypes } from '@api';

type RemovalHistoryProps = {
  historyReports: APITypes.Reports.ContentReport[];
  historyStatus: APIStatusValue;
};

export type { RemovalHistoryProps };
