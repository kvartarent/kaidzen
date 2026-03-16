import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../data/colors';

interface Props {
  ikigai: string;
}

export default function IkigaiCard({ ikigai }: Props) {
  const parts = ikigai.split(' | ').filter(Boolean);

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Мой Икигай</Text>
      {parts.map((part, i) => (
        <Text key={i} style={styles.text}>
          {part}
        </Text>
      ))}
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
    gap: 8,
  },
  label: {
    fontSize: 12,
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  text: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
});
