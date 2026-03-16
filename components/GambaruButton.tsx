import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../data/colors';
import { GAMBARU_STEPS } from '../data/microsteps';

interface Props {
  onActivate: () => void;
}

export default function GambaruButton({ onActivate }: Props) {
  const [activated, setActivated] = useState(false);
  const miniStep = useMemo(
    () => GAMBARU_STEPS[Math.floor(Math.random() * GAMBARU_STEPS.length)],
    []
  );

  const handlePress = () => {
    setActivated(true);
    onActivate();
  };

  if (activated) {
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.kanji}>気</Text>
          <View>
            <Text style={styles.label}>ДУХ САМУРАЯ</Text>
            <Text style={styles.subtitle}>Один шаг — это всё что нужно</Text>
          </View>
        </View>
        <Text style={styles.stepTitle}>{miniStep.title}</Text>
        <Text style={styles.stepDesc}>{miniStep.description}</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity style={styles.button} onPress={handlePress} activeOpacity={0.7}>
      <Text style={styles.buttonKanji}>剣</Text>
      <View style={styles.buttonTextBlock}>
        <Text style={styles.buttonTitle}>Тяжёлый день</Text>
        <Text style={styles.buttonHint}>Нажми — самурай не сдаётся</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  buttonKanji: {
    fontSize: 32,
    color: COLORS.primary,
    lineHeight: 38,
  },
  buttonTextBlock: { flex: 1 },
  buttonTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  buttonHint: { fontSize: 13, color: COLORS.textLight, marginTop: 2 },
  arrow: { fontSize: 24, color: COLORS.primary, fontWeight: '300' },
  card: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.primaryDim,
    gap: 10,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  kanji: {
    fontSize: 36,
    color: COLORS.primary,
    lineHeight: 40,
    fontWeight: '700',
  },
  label: { fontSize: 11, color: COLORS.primary, letterSpacing: 3, fontWeight: '700' },
  subtitle: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  stepTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  stepDesc: { fontSize: 14, color: COLORS.textLight, lineHeight: 22 },
});
