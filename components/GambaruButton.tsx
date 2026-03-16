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
        <Text style={styles.emoji}>{miniStep.icon}</Text>
        <Text style={styles.title}>Гамбару</Text>
        <Text style={styles.stepTitle}>{miniStep.title}</Text>
        <Text style={styles.stepDesc}>{miniStep.description}</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity style={styles.button} onPress={handlePress}>
      <Text style={styles.buttonEmoji}>🏔️</Text>
      <Text style={styles.buttonText}>Тяжёлый день</Text>
      <Text style={styles.buttonHint}>Нажми, если сегодня чертовски тяжело</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: 6,
    borderStyle: 'dashed',
  },
  buttonEmoji: { fontSize: 24 },
  buttonText: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  buttonHint: { fontSize: 13, color: COLORS.textLight, fontStyle: 'italic' },
  card: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    gap: 8,
  },
  emoji: { fontSize: 32 },
  title: {
    fontSize: 12,
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  stepTitle: { fontSize: 18, fontWeight: '600', color: COLORS.text },
  stepDesc: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 22,
  },
});
