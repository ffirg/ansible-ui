import { useParams } from 'react-router-dom';
import { usePersistentFilters } from '../../../../common/PersistentFilters';
import { JobsList } from '../../../views/jobs/JobsList';
import { useHostsJobsColumns } from './hooks/useHostsJobsColumns';

export function InventoryHostJobs() {
  usePersistentFilters('inventories');
  const jobsColumns = useHostsJobsColumns();
  const { host_id = '', inventory_type = '' } = useParams<{
    host_id: string;
    inventory_type: string;
  }>();
  const queryParams: { [key: string]: string } = { not__launch_type: 'sync' };
  if (inventory_type === 'constructed_inventory') {
    queryParams.job__job_host_summaries__constructed_host = host_id;
  } else {
    queryParams.job__hosts = host_id;
  }
  return <JobsList queryParams={queryParams} columns={jobsColumns} />;
}
