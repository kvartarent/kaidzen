import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../data/colors';
import { WABI_SABI_RETURN_MESSAGES, getRandomMessage } from '../data/wabi-sabi-messages';

interface Props {
  missedDays: number;
}

export default function WabiSabiMessage({ missedDays }: Props) {
  const message = useMemo(() => getRandomMessage(WABI_SABI_RETURN_MESSAGES), []);

  if (missedDays <= 0) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>🌸</Text>
      <Text style={styles.title}>Ваби-саби</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.accentLight,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.accent,
    alignItems: 'center',
    gap: 8,
  },
  emoji: { fontSize: 32 },
  title: {
    fontSize: 12,
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  message: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
