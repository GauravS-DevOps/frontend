// ============================================================================
// TASK FULL DETAIL RESPONSE (add this to your existing tasks.types.ts)
// ============================================================================

import { Engineer, HealthReport, Task, TaskAsset } from "../tasks";

export interface TaskFullDetailResponse {
  task: Task;
  asset: TaskAsset | null;
  healthReport: HealthReport | null;
  availableEngineers: Engineer[];
}

// Detail sections enum — extensible for new sections
export type DetailSection =
  | 'task'
  | 'asset'
  | 'healthReport'
  | 'engineers'
  | 'visualInspection'
  | 'electricalTest'
  | 'oilAnalysis'
  | 'workLogs'
  | 'spareParts'
  | 'incidentReport';