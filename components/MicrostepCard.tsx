import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ActiveStep } from '../types';
import { COLORS } from '../data/colors';

interface Props {
  activeStep: ActiveStep;
  isCompleted: boolean;
  progress: { day: number; total: number; isLocked: boolean };
  onComplete: () => void;
}

export default function MicrostepCard({ activeStep, isCompleted, progress, onComplete }: Props) {
  const percent = Math.round((progress.day / progress.total) * 100);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.icon}>{activeStep.step.icon}</Text>
        <View style={styles.dayBadge}>
          <Text style={styles.dayNum}>{progress.day}</Text>
          <Text style={styles.dayLabel}>/ {progress.total}</Text>
        </View>
      </View>

      <Text style={styles.title}>{activeStep.step.title}</Text>
      <Text style={styles.description}>{activeStep.step.description}</Text>

      {/* Progress bar */}
      <View style={styles.progressRow}>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${percent}%` }]} />
        </View>
        <Text style={styles.progressText}>{percent}%</Text>
      </View>

      <Text style={styles.statusText}>
        {progress.isLocked ? '⚔ Закрепление — 14 дней' : '✦ Путь открыт — можно идти дальше'}
      </Text>

      <TouchableOpacity
        style={[styles.button, isCompleted && styles.buttonDone]}
        onPress={onComplete}
        disabled={isCompleted}
      >
        <Text style={[styles.buttonText, isCompleted && styles.buttonTextDone]}>
          {isCompleted ? '✓  Выполнено сегодня' : 'Отметить выполнение'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  icon: { fontSize: 36 },
  dayBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  dayNum: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.primary,
    lineHeight: 36,
  },
  dayLabel: {
    fontSize: 16,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  title: { fontSize: 20, fontWeight: '700', color: COLORS.text },
  description: { fontSize: 14, color: COLORS.textLight, lineHeight: 22 },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressBg: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    color: COLORS.textLight,
    width: 32,
    textAlign: 'right',
  },
  statusText: {
    fontSize: 12,
    color: COLORS.textLight,
    letterSpacing: 0.5,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDone: {
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primaryDim,
  },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
  buttonTextDone: { color: COLORS.primary },
});
