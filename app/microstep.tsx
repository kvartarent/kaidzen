import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { MICROSTEPS } from '../data/microsteps';
import { COLORS } from '../data/colors';
import { MicroStep } from '../types';

export default function MicrostepScreen() {
  const { addMicroStep, userData } = useApp();

  const activeIds = userData.activeSteps.map((s) => s.step.id);
  const available = MICROSTEPS.filter((s) => !activeIds.includes(s.id));

  const handleSelect = async (step: MicroStep) => {
    await addMicroStep(step);
    router.back();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.intro}>
        Выбери что-то абсурдно малое.{'\n'}Настолько простое, что невозможно не сделать.
      </Text>

      {available.map((step) => (
        <TouchableOpacity key={step.id} style={styles.card} onPress={() => handleSelect(step)} activeOpacity={0.7}>
          <Text style={styles.icon}>{step.icon}</Text>
          <View style={styles.cardText}>
            <Text style={styles.title}>{step.title}</Text>
            <Text style={styles.description}>{step.description}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      {available.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyKanji}>剣</Text>
          <Text style={styles.emptyText}>
            Все шаги активны.{'\n'}Продолжай закреплять текущие.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, gap: 12 },
  intro: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 22,
    fontStyle: 'italic',
    marginBottom: 8,
    textAlign: 'center',
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  icon: { fontSize: 30 },
  cardText: { flex: 1 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  description: { fontSize: 13, color: COLORS.textLight, marginTop: 3, lineHeight: 20 },
  arrow: { fontSize: 22, color: COLORS.primary },
  empty: { padding: 40, alignItems: 'center', gap: 12 },
  emptyKanji: { fontSize: 48, color: COLORS.primary, opacity: 0.4 },
  emptyText: { fontSize: 15, color: COLORS.textLight, textAlign: 'center', lineHeight: 24 },
});
