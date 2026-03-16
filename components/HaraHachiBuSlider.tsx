import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../data/colors';
import { WABI_SABI_EFFORT_HIGH, getRandomMessage } from '../data/wabi-sabi-messages';

interface Props {
  onLog: (percent: number) => void;
}

export default function HaraHachiBuSlider({ onLog }: Props) {
  const [value, setValue] = useState(60);
  const [logged, setLogged] = useState(false);
  const [message, setMessage] = useState('');

  const levels = [20, 40, 60, 80, 100];

  const handleLog = () => {
    onLog(value);
    setLogged(true);
    if (value > 80) {
      setMessage(getRandomMessage(WABI_SABI_EFFORT_HIGH));
    }
  };

  if (logged && message) {
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.redLine} />
          <Text style={styles.label}>ХАРАХАЧИБУ</Text>
        </View>
        <Text style={styles.messageText}>{message}</Text>
      </View>
    );
  }

  if (logged) return null;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.redLine} />
        <Text style={styles.label}>ХАРАХАЧИБУ</Text>
      </View>
      <Text style={styles.question}>На сколько процентов ты выложился?</Text>

      <View style={styles.levels}>
        {levels.map((level) => (
          <TouchableOpacity
            key={level}
            style={[styles.levelButton, value === level && styles.levelActive]}
            onPress={() => setValue(level)}
          >
            <Text style={[styles.levelText, value === level && styles.levelTextActive]}>
              {level}%
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.hint}>
        {value <= 80 ? '— Мудрый воин хранит силы' : '— Не сожги себя дотла'}
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleLog}>
        <Text style={styles.buttonText}>Записать</Text>
      </TouchableOpacity>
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
    gap: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  redLine: { width: 16, height: 2, backgroundColor: COLORS.gold },
  label: { fontSize: 11, color: COLORS.gold, letterSpacing: 3, fontWeight: '700' },
  question: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  levels: { flexDirection: 'row', gap: 8, justifyContent: 'center' },
  levelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: COLORS.cardAlt,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  levelActive: {
    backgroundColor: COLORS.goldLight,
    borderColor: COLORS.gold,
  },
  levelText: { fontSize: 14, color: COLORS.textLight, fontWeight: '600' },
  levelTextActive: { color: COLORS.gold },
  hint: { fontSize: 13, color: COLORS.textLight, fontStyle: 'italic', textAlign: 'center' },
  button: {
    backgroundColor: COLORS.cardAlt,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.gold,
  },
  buttonText: { color: COLORS.gold, fontSize: 15, fontWeight: '700', letterSpacing: 1 },
  messageText: { fontSize: 15, color: COLORS.text, lineHeight: 24, fontStyle: 'italic' },
});
