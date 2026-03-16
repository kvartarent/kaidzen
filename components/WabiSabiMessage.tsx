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
      <View style={styles.header}>
        <Text style={styles.kanji}>刀</Text>
        <View style={styles.headerText}>
          <Text style={styles.label}>ЧЕСТЬ В ПОРАЖЕНИИ</Text>
          <Text style={styles.subtitle}>Воин, который упал и встал — непобеждён</Text>
        </View>
      </View>
      <Text style={styles.message}>{message}</Text>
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
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
    gap: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  kanji: {
    fontSize: 36,
    color: COLORS.gold,
    fontWeight: '700',
    lineHeight: 40,
  },
  headerText: { flex: 1, gap: 2 },
  label: {
    fontSize: 11,
    color: COLORS.gold,
    letterSpacing: 3,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.textLight,
    fontStyle: 'italic',
  },
  message: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 24,
    fontStyle: 'italic',
  },
});
