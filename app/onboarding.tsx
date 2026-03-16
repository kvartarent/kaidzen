import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { IKIGAI_QUESTIONS } from '../data/ikigai-questions';
import { COLORS } from '../data/colors';

export default function OnboardingScreen() {
  const { setIkigai } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(IKIGAI_QUESTIONS.map(() => ''));

  const isIntro = step === 0;
  const questionIndex = step - 1;
  const isSummary = step === IKIGAI_QUESTIONS.length + 1;
  const totalSteps = IKIGAI_QUESTIONS.length + 2;

  const canGoNext = isIntro || isSummary || answers[questionIndex]?.trim().length > 0;

  const handleNext = async () => {
    if (isSummary) {
      const ikigai = answers.filter((a) => a.trim()).join(' | ');
      await setIkigai(ikigai, answers);
      router.replace('/');
      return;
    }
    setStep(step + 1);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Progress line */}
        <View style={styles.progressLine}>
          <View style={[styles.progressFill, { width: `${((step) / (totalSteps - 1)) * 100}%` }]} />
        </View>

        {isIntro && (
          <View style={styles.content}>
            <Text style={styles.kanjiLarge}>道</Text>
            <Text style={styles.titleSmall}>ПУТЬ САМУРАЯ</Text>
            <Text style={styles.title}>Начало пути</Text>
            <Text style={styles.subtitle}>
              У самурая нет цели.{'\n'}
              Есть только путь.{'\n'}
              Один шаг. Каждый день.
            </Text>
            <View style={styles.divider} />
            <Text style={styles.hint}>
              Мы определим твой кодекс —{'\n'}глубинную причину, ради которой ты идёшь.
            </Text>
          </View>
        )}

        {!isIntro && !isSummary && (
          <View style={styles.content}>
            <Text style={styles.stepCounter}>
              {questionIndex + 1} / {IKIGAI_QUESTIONS.length}
            </Text>
            <Text style={styles.question}>{IKIGAI_QUESTIONS[questionIndex].question}</Text>
            <Text style={styles.hint}>{IKIGAI_QUESTIONS[questionIndex].hint}</Text>
            <TextInput
              style={styles.input}
              multiline
              placeholder={IKIGAI_QUESTIONS[questionIndex].placeholder}
              placeholderTextColor={COLORS.textLight}
              value={answers[questionIndex]}
              onChangeText={(text) => {
                const newAnswers = [...answers];
                newAnswers[questionIndex] = text;
                setAnswers(newAnswers);
              }}
              autoFocus
            />
          </View>
        )}

        {isSummary && (
          <View style={styles.content}>
            <Text style={styles.kanjiLarge}>義</Text>
            <Text style={styles.titleSmall}>КОД БУСИДО</Text>
            <Text style={styles.title}>Твой кодекс</Text>
            <View style={styles.ikigaiCard}>
              <View style={styles.ikigaiRedLine} />
              {answers.filter((a) => a.trim()).map((answer, i) => (
                <Text key={i} style={styles.ikigaiText}>
                  {answer}
                </Text>
              ))}
            </View>
            <Text style={styles.hint}>
              Этот кодекс будет встречать тебя каждый день.{'\n'}
              Не мотивация — а твоя истинная причина.
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, !canGoNext && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!canGoNext}
        >
          <Text style={styles.buttonText}>
            {isIntro ? 'НАЧАТЬ ПУТЬ' : isSummary ? 'ПРИНЯТЬ КОДЕКС' : 'ДАЛЕЕ  ›'}
          </Text>
        </TouchableOpacity>

        {step > 0 && !isSummary && (
          <TouchableOpacity style={styles.backButton} onPress={() => setStep(step - 1)}>
            <Text style={styles.backText}>‹ назад</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { flexGrow: 1, padding: 24, paddingTop: 60 },
  progressLine: {
    height: 2,
    backgroundColor: COLORS.border,
    borderRadius: 1,
    marginBottom: 48,
    overflow: 'hidden',
  },
  progressFill: {
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 1,
  },
  content: { flex: 1, alignItems: 'center', gap: 16, paddingBottom: 32 },
  kanjiLarge: {
    fontSize: 72,
    color: COLORS.primary,
    lineHeight: 80,
    fontWeight: '700',
    opacity: 0.9,
  },
  titleSmall: {
    fontSize: 11,
    color: COLORS.primary,
    letterSpacing: 4,
    fontWeight: '700',
    marginTop: -8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 30,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: COLORS.primary,
  },
  hint: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  stepCounter: {
    fontSize: 13,
    color: COLORS.primary,
    letterSpacing: 3,
    fontWeight: '700',
    alignSelf: 'flex-start',
  },
  question: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 32,
    alignSelf: 'flex-start',
  },
  input: {
    width: '100%',
    minHeight: 120,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: COLORS.text,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: COLORS.border,
    lineHeight: 24,
  },
  ikigaiCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    gap: 12,
  },
  ikigaiRedLine: {
    width: 24,
    height: 2,
    backgroundColor: COLORS.primary,
    marginBottom: 4,
  },
  ikigaiText: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 24,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: { opacity: 0.3 },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '700', letterSpacing: 2 },
  backButton: { alignItems: 'center', marginTop: 16, padding: 8 },
  backText: { color: COLORS.textLight, fontSize: 14 },
});
