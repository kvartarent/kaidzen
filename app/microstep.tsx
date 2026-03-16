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
        Выбери что-то абсурдно малое.{'\n'}
        Настолько простое, что невозможно не сделать.
      </Text>

      {available.map((step) => (
        <TouchableOpacity key={step.id} style={styles.card} onPress={() => handleSelect(step)}>
          <Text style={styles.icon}>{step.icon}</Text>
          <View style={styles.cardText}>
            <Text style={styles.title}>{step.title}</Text>
            <Text style={styles.description}>{step.description}</Text>
          </View>
        </TouchableOpacity>
      ))}

      {available.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Все микрошаги уже активны. Продолжай закреплять текущие.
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
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  icon: { fontSize: 32 },
  cardText: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  description: { fontSize: 14, color: COLORS.textLight, marginTop: 4, lineHeight: 20 },
  empty: { padding: 32, alignItems: 'center' },
  emptyText: { fontSize: 15, color: COLORS.textLight, textAlign: 'center', lineHeight: 24 },
});
