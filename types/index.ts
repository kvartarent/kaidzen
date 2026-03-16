export interface MicroStep {
  id: string;
  title: string;
  description: string;
  category: 'water' | 'walk' | 'breath' | 'read' | 'sleep' | 'custom';
  icon: string;
}

export interface ActiveStep {
  step: MicroStep;
  startDate: string; // ISO date
  completedDays: string[]; // ISO dates when completed
  isLocked: boolean; // locked for 14 days
}

export interface JournalEntry {
  date: string;
  ikigaiReflection?: string;
  effortPercent?: number; // Hara Hachi Bu
  gambaruUsed?: boolean;
}

export interface UserData {
  ikigai: string;
  ikigaiAnswers: string[];
  onboardingComplete: boolean;
  activeSteps: ActiveStep[];
  completedSteps: ActiveStep[];
  journal: JournalEntry[];
  createdAt: string;
}

export const INITIAL_USER_DATA: UserData = {
  ikigai: '',
  ikigaiAnswers: [],
  onboardingComplete: false,
  activeSteps: [],
  completedSteps: [],
  journal: [],
  createdAt: new Date().toISOString(),
};

export const LOCK_PERIOD_DAYS = 14;
