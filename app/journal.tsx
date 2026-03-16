import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS } from '../data/colors';

export default function JournalScreen() {
  const { userData } = useApp();

  const entries = [...userData.journal].reverse();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      {/* Ikigai section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Мой Икигай</Text>
        {userData.ikigaiAnswers.map((answer, i) => (
          <View key={i} style={styles.answerCard}>
            <Text style={styles.answerText}>{answer}</Text>
          </View>
        ))}
      </View>

      {/* Journal entries */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Записи</Text>
        {entries.length === 0 && (
          <Text style={styles.empty}>
            Записей пока нет. Они появятся по мере твоего пути.
          </Text>
        )}
        {entries.map((entry, i) => (
          <View key={i} style={styles.entryCard}>
            <Text style={styles.entryDate}>
              {new Date(entry.date).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
              })}
            </Text>
            {entry.effortPercent !== undefined && (
              <Text style={styles.entryText}>
                Усилие: {entry.effortPercent}%
                {entry.effortPercent > 80 ? ' (выше 80%)' : ''}
              </Text>
            )}
            {entry.gambaruUsed && (
              <Text style={styles.entryText}>Использован Гамбару (тяжёлый день)</Text>
            )}
          </View>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, gap: 24 },
  section: { gap: 12 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  answerCard: {
    backgroundColor: COLORS.accentLight,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  answerText: { fontSize: 15, color: COLORS.text, lineHeight: 22 },
  empty: { fontSize: 14, color: COLORS.textLight, fontStyle: 'italic', lineHeight: 22 },
  entryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 4,
  },
  entryDate: { fontSize: 13, color: COLORS.textLight, fontWeight: '500' },
  entryText: { fontSize: 14, color: COLORS.text, lineHeight: 20 },
});
