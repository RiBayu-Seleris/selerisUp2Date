import { createStore, useStoreValue } from '@/stores/createStore'

const SELECTED_JOB_ID_KEY = 'selectedJobId'
const SELECTED_JOB_DATA_KEY = 'selectedJobData'

export interface SelectedJob {
  id: string | number
  [field: string]: unknown
}

interface JobApplyState {
  selectedJobId: string | number | null
  selectedJobData: SelectedJob | null
}

function readSavedJob(): SelectedJob | null {
  const saved = localStorage.getItem(SELECTED_JOB_DATA_KEY)
  return saved ? (JSON.parse(saved) as SelectedJob | null) : null
}

let jobApplyStoreInstance: ReturnType<typeof createStore<JobApplyState>> | null = null

function getJobApplyStore() {
  if (!jobApplyStoreInstance) {
    jobApplyStoreInstance = createStore<JobApplyState>({
      selectedJobId: localStorage.getItem(SELECTED_JOB_ID_KEY) || null,
      selectedJobData: readSavedJob() || null,
    })
  }
  return jobApplyStoreInstance
}

function setJob(job: SelectedJob): void {
  getJobApplyStore().setState({ selectedJobId: job.id, selectedJobData: job })
  localStorage.setItem(SELECTED_JOB_ID_KEY, String(job.id))
  localStorage.setItem(SELECTED_JOB_DATA_KEY, JSON.stringify(job))
}

function clearJob(): void {
  getJobApplyStore().setState({ selectedJobId: null, selectedJobData: null })
  localStorage.removeItem(SELECTED_JOB_ID_KEY)
  localStorage.removeItem(SELECTED_JOB_DATA_KEY)
}

export function useJobApplyStore() {
  const store = getJobApplyStore()
  const selectedJobId = useStoreValue(store, (state) => state.selectedJobId)
  const selectedJobData = useStoreValue(store, (state) => state.selectedJobData)
  return { selectedJobId, selectedJobData, setJob, clearJob }
}
