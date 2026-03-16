import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserData, INITIAL_USER_DATA } from '../types';

const STORAGE_KEY = 'kaidzen_user_data';

export async function loadUserData(): Promise<UserData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
    return { ...INITIAL_USER_DATA, createdAt: new Date().toISOString() };
  } catch {
    return { ...INITIAL_USER_DATA, createdAt: new Date().toISOString() };
  }
}

export async function saveUserData(data: UserData): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

export function daysBetween(dateA: string, dateB: string): number {
  const a = new Date(dateA);
  const b = new Date(dateB);
  const diff = Math.abs(b.getTime() - a.getTime());
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function daysSinceStart(startDate: string): number {
  return daysBetween(startDate, getToday());
}
