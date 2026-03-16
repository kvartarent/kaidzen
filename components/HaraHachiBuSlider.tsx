import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../data/colors';
import { WABI_SABI_EFFORT_HIGH, getRandomMessage } from '../data/wabi-sabi-messages';

interface Props {
  onLog: (percent: number) => void;
}

export default function HaraHachiBuSlider({ onLog }: Props) {
  const [value, setValue] = useState(50);
  const [logged, setLogged] = useState(false);
  const [message, setMessage] = useState('');

  const levels = [20, 40, 60, 80, 100];

  const handleSelect = (percent: number) => {
    setValue(percent);
  };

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
        <Text style={styles.messageText}>{message}</Text>
      </View>
    );
  }

  if (logged) {
    return null;
  }

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Харахачибу</Text>
      <Text style={styles.question}>На сколько процентов ты выложился сегодня?</Text>
      <View style={styles.levels}>
        {levels.map((level) => (
          <TouchableOpacity
            key={level}
            style={[styles.levelButton, value === level && styles.levelActive]}
            onPress={() => handleSelect(level)}
          >
            <Text style={[styles.levelText, value === level && styles.levelTextActive]}>
              {level}%
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.hint}>
        {value <= 80 ? 'Оставляешь запас для жизни' : 'Может, стоит оставить немного сил?'}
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
  label: {
    fontSize: 12,
    color: COLORS.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  question: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  levels: { flexDirection: 'row', gap: 8, justifyContent: 'center' },
  levelButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: COLORS.primaryLight,
  },
  levelActive: { backgroundColor: COLORS.primary },
  levelText: { fontSize: 15, color: COLORS.primary, fontWeight: '600' },
  levelTextActive: { color: '#fff' },
  hint: { fontSize: 13, color: COLORS.textLight, textAlign: 'center', fontStyle: 'italic' },
  button: {
    backgroundColor: COLORS.accent,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  messageText: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
