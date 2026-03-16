import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { UserData, INITIAL_USER_DATA, ActiveStep, MicroStep, LOCK_PERIOD_DAYS } from '../types';
import { loadUserData, saveUserData, getToday, daysSinceStart } from '../utils/storage';

interface AppContextType {
  userData: UserData;
  loading: boolean;
  setIkigai: (ikigai: string, answers: string[]) => Promise<void>;
  addMicroStep: (step: MicroStep) => Promise<void>;
  completeTodayStep: (stepId: string) => Promise<void>;
  logEffort: (percent: number) => Promise<void>;
  logGambaru: () => Promise<void>;
  canAddNewStep: () => boolean;
  getMissedDays: (stepId: string) => number;
  isStepCompletedToday: (stepId: string) => boolean;
  getStepProgress: (step: ActiveStep) => { day: number; total: number; isLocked: boolean };
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userData, setUserData] = useState<UserData>(INITIAL_USER_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData().then((data) => {
      setUserData(data);
      setLoading(false);
    });
  }, []);

  const persist = useCallback(async (data: UserData) => {
    setUserData(data);
    await saveUserData(data);
  }, []);

  const setIkigai = useCallback(async (ikigai: string, answers: string[]) => {
    const updated = { ...userData, ikigai, ikigaiAnswers: answers, onboardingComplete: true };
    await persist(updated);
  }, [userData, persist]);

  const addMicroStep = useCallback(async (step: MicroStep) => {
    const activeStep: ActiveStep = {
      step,
      startDate: getToday(),
      completedDays: [],
      isLocked: true,
    };
    const updated = { ...userData, activeSteps: [...userData.activeSteps, activeStep] };
    await persist(updated);
  }, [userData, persist]);

  const completeTodayStep = useCallback(async (stepId: string) => {
    const today = getToday();
    const updated = {
      ...userData,
      activeSteps: userData.activeSteps.map((as) => {
        if (as.step.id === stepId && !as.completedDays.includes(today)) {
          return { ...as, completedDays: [...as.completedDays, today] };
        }
        return as;
      }),
    };
    await persist(updated);
  }, [userData, persist]);

  const logEffort = useCallback(async (percent: number) => {
    const today = getToday();
    const existingIndex = userData.journal.findIndex((j) => j.date === today);
    const entry = existingIndex >= 0
      ? { ...userData.journal[existingIndex], effortPercent: percent }
      : { date: today, effortPercent: percent };

    const journal = [...userData.journal];
    if (existingIndex >= 0) {
      journal[existingIndex] = entry;
    } else {
      journal.push(entry);
    }
    await persist({ ...userData, journal });
  }, [userData, persist]);

  const logGambaru = useCallback(async () => {
    const today = getToday();
    const existingIndex = userData.journal.findIndex((j) => j.date === today);
    const entry = existingIndex >= 0
      ? { ...userData.journal[existingIndex], gambaruUsed: true }
      : { date: today, gambaruUsed: true };

    const journal = [...userData.journal];
    if (existingIndex >= 0) {
      journal[existingIndex] = entry;
    } else {
      journal.push(entry);
    }
    await persist({ ...userData, journal });
  }, [userData, persist]);

  const canAddNewStep = useCallback(() => {
    if (userData.activeSteps.length === 0) return true;
    return userData.activeSteps.every((as) => daysSinceStart(as.startDate) >= LOCK_PERIOD_DAYS);
  }, [userData]);

  const getMissedDays = useCallback((stepId: string) => {
    const step = userData.activeSteps.find((as) => as.step.id === stepId);
    if (!step || step.completedDays.length === 0) return 0;
    const lastCompleted = step.completedDays[step.completedDays.length - 1];
    const missed = daysSinceStart(lastCompleted) - 1;
    return Math.max(0, missed);
  }, [userData]);

  const isStepCompletedToday = useCallback((stepId: string) => {
    const step = userData.activeSteps.find((as) => as.step.id === stepId);
    return step?.completedDays.includes(getToday()) ?? false;
  }, [userData]);

  const getStepProgress = useCallback((step: ActiveStep) => {
    const day = daysSinceStart(step.startDate) + 1;
    return {
      day: Math.min(day, LOCK_PERIOD_DAYS),
      total: LOCK_PERIOD_DAYS,
      isLocked: day <= LOCK_PERIOD_DAYS,
    };
  }, []);

  return (
    <AppContext.Provider
      value={{
        userData,
        loading,
        setIkigai,
        addMicroStep,
        completeTodayStep,
        logEffort,
        logGambaru,
        canAddNewStep,
        getMissedDays,
        isStepCompletedToday,
        getStepProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
