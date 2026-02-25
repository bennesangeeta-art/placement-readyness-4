import type { ExtractedSkills } from './skillExtractor';
import type { RoundChecklist, DayPlan } from './analysisEngine';

const STORAGE_KEY = 'placement_readiness_history';

export interface HistoryEntry {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: ExtractedSkills;
  plan: DayPlan[];
  checklist: RoundChecklist[];
  questions: string[];
  readinessScore: number;
}

export function saveAnalysis(entry: Omit<HistoryEntry, 'id' | 'createdAt'>): HistoryEntry {
  const history = getHistory();
  
  const newEntry: HistoryEntry = {
    ...entry,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };

  history.unshift(newEntry); // Add to beginning
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  
  return newEntry;
}

export function getHistory(): HistoryEntry[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  
  try {
    return JSON.parse(stored) as HistoryEntry[];
  } catch {
    return [];
  }
}

export function getEntryById(id: string): HistoryEntry | null {
  const history = getHistory();
  return history.find(entry => entry.id === id) || null;
}

export function deleteEntry(id: string): void {
  const history = getHistory();
  const filtered = history.filter(entry => entry.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
