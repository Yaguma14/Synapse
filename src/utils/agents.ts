export type Agent = {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
};

export const AGENTS: Agent[] = [
  { id: 'gpt5', name: 'GPT-5', icon: '🧠', color: '#10A37F', description: 'Modelo general de propósito amplio.' },
  { id: 'claude', name: 'Claude 4', icon: '💬', color: '#EAB308', description: 'Agente de razonamiento y redacción.' },
  { id: 'grok', name: 'Grok Code', icon: '⚙️', color: '#8B5CF6', description: 'Especialista en programación y debugging.' },
  { id: 'data', name: 'DataAgent', icon: '📊', color: '#06B6D4', description: 'Analista de datos y visualización.' },
];



