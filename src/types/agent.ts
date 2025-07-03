export interface AgentTask {
  taskId: string;
  type: 'upgrade-file';
  file: {
    path: string;
    currentContents: string;
    diff: string;
  };
  prompts: {
    orientation: string;
    convertPrompt: string;
    admonishments: string;
    generalPrompt?: string;
  };
  metadata: {
    fromVersion: string;
    toVersion: string;
  };
}

export interface AgentResponse {
  taskId: string;
  action: 'patch' | 'create' | 'delete' | 'skip';
  patchData?: {
    search: string;
    replace: string;
  }[];
  createData?: {
    contents: string;
  };
  reason?: string;
}