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
        <View style={styles.sectionHeader}>
          <View style={styles.redLine} />
          <Text style={styles.sectionLabel}>КОД БУСИДО</Text>
        </View>
        {userData.ikigaiAnswers.map((answer, i) => (
          <View key={i} style={styles.answerCard}>
            <Text style={styles.answerNum}>0{i + 1}</Text>
            <Text style={styles.answerText}>{answer}</Text>
          </View>
        ))}
      </View>

      {/* Journal entries */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.goldLine} />
          <Text style={styles.sectionLabelGold}>ХРОНИКА ПУТИ</Text>
        </View>
        {entries.length === 0 ? (
          <View style={styles.emptyBlock}>
            <Text style={styles.emptyKanji}>記</Text>
            <Text style={styles.empty}>
              Записей пока нет.{'\n'}Они появятся по мере твоего пути.
            </Text>
          </View>
        ) : (
          entries.map((entry, i) => (
            <View key={i} style={styles.entryCard}>
              <Text style={styles.entryDate}>
                {new Date(entry.date).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                })}
              </Text>
              {entry.effortPercent !== undefined && (
                <Text style={styles.entryText}>
                  Усилие: <Text style={styles.entryValue}>{entry.effortPercent}%</Text>
                  {entry.effortPercent > 80 ? '  — выше нормы' : '  — баланс сохранён'}
                </Text>
              )}
              {entry.gambaruUsed && (
                <Text style={styles.entryText}>
                  ⚔ <Text style={styles.entryValue}>Дух самурая</Text> — тяжёлый день пройден
                </Text>
              )}
            </View>
          ))
        )}
      </View>

      <View style={{ height: 48 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, gap: 28 },
  section: { gap: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  redLine: { width: 16, height: 2, backgroundColor: COLORS.primary },
  goldLine: { width: 16, height: 2, backgroundColor: COLORS.gold },
  sectionLabel: { fontSize: 11, color: COLORS.primary, letterSpacing: 3, fontWeight: '700' },
  sectionLabelGold: { fontSize: 11, color: COLORS.gold, letterSpacing: 3, fontWeight: '700' },
  answerCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  answerNum: { fontSize: 13, color: COLORS.primary, fontWeight: '700', paddingTop: 2 },
  answerText: { flex: 1, fontSize: 15, color: COLORS.text, lineHeight: 22 },
  emptyBlock: { alignItems: 'center', padding: 32, gap: 10 },
  emptyKanji: { fontSize: 48, color: COLORS.gold, opacity: 0.3 },
  empty: { fontSize: 14, color: COLORS.textLight, fontStyle: 'italic', lineHeight: 22, textAlign: 'center' },
  entryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  entryDate: { fontSize: 12, color: COLORS.gold, fontWeight: '700', letterSpacing: 1 },
  entryText: { fontSize: 14, color: COLORS.textLight, lineHeight: 20 },
  entryValue: { color: COLORS.text, fontWeight: '600' },
});
