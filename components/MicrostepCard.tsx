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
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{activeStep.step.icon}</Text>
        <View style={styles.headerText}>
          <Text style={styles.title}>{activeStep.step.title}</Text>
          <Text style={styles.day}>
            День {progress.day} из {progress.total}
            {progress.isLocked ? ' (закрепление)' : ' (можно усложнять)'}
          </Text>
        </View>
      </View>

      <Text style={styles.description}>{activeStep.step.description}</Text>

      {/* Progress bar */}
      <View style={styles.progressBg}>
        <View
          style={[styles.progressFill, { width: `${(progress.day / progress.total) * 100}%` }]}
        />
      </View>

      <TouchableOpacity
        style={[styles.button, isCompleted && styles.buttonDone]}
        onPress={onComplete}
        disabled={isCompleted}
      >
        <Text style={[styles.buttonText, isCompleted && styles.buttonTextDone]}>
          {isCompleted ? 'Сделано сегодня' : 'Выполнено'}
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
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { fontSize: 32 },
  headerText: { flex: 1 },
  title: { fontSize: 18, fontWeight: '600', color: COLORS.text },
  day: { fontSize: 13, color: COLORS.textLight, marginTop: 2 },
  description: { fontSize: 15, color: COLORS.textLight, lineHeight: 22 },
  progressBg: {
    height: 6,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDone: {
    backgroundColor: COLORS.primaryLight,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  buttonTextDone: { color: COLORS.primary },
});
