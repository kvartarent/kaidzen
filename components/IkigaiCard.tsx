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
      <View style={styles.header}>
        <View style={styles.redLine} />
        <Text style={styles.label}>КОД БУСИДО</Text>
      </View>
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
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  redLine: {
    width: 16,
    height: 2,
    backgroundColor: COLORS.primary,
  },
  label: {
    fontSize: 11,
    color: COLORS.primary,
    letterSpacing: 3,
    fontWeight: '700',
  },
  text: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 24,
  },
});
