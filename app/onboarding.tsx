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
        {/* Progress dots */}
        <View style={styles.dots}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === step && styles.dotActive, i < step && styles.dotDone]}
            />
          ))}
        </View>

        {isIntro && (
          <View style={styles.content}>
            <Text style={styles.emoji}>🌱</Text>
            <Text style={styles.title}>Путь Кайдзен</Text>
            <Text style={styles.subtitle}>
              Здесь нет резких перемен.{'\n'}
              Нет штрафов и чувства вины.{'\n'}
              Только маленькие шаги и доверие к себе.
            </Text>
            <Text style={styles.hint}>
              Сейчас мы найдём твой Икигай —{'\n'}глубинную причину, ради которой стоит меняться.
            </Text>
          </View>
        )}

        {!isIntro && !isSummary && (
          <View style={styles.content}>
            <Text style={styles.questionNumber}>
              Вопрос {questionIndex + 1} из {IKIGAI_QUESTIONS.length}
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
            <Text style={styles.emoji}>🎋</Text>
            <Text style={styles.title}>Твой Икигай</Text>
            <View style={styles.ikigaiCard}>
              {answers.filter((a) => a.trim()).map((answer, i) => (
                <Text key={i} style={styles.ikigaiText}>
                  {answer}
                </Text>
              ))}
            </View>
            <Text style={styles.hint}>
              Эта карточка будет встречать тебя каждый день.{'\n'}
              Не мотивация — а напоминание о том, что по-настоящему важно.
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, !canGoNext && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!canGoNext}
        >
          <Text style={styles.buttonText}>
            {isIntro ? 'Начать' : isSummary ? 'Сохранить и продолжить' : 'Дальше'}
          </Text>
        </TouchableOpacity>

        {step > 0 && !isSummary && (
          <TouchableOpacity style={styles.backButton} onPress={() => setStep(step - 1)}>
            <Text style={styles.backText}>Назад</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { flexGrow: 1, padding: 24, paddingTop: 60, justifyContent: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: 32, gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.border },
  dotActive: { backgroundColor: COLORS.primary, width: 24 },
  dotDone: { backgroundColor: COLORS.primaryLight },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emoji: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', color: COLORS.text, textAlign: 'center', marginBottom: 16 },
  subtitle: { fontSize: 16, color: COLORS.textLight, textAlign: 'center', lineHeight: 24, marginBottom: 24 },
  hint: { fontSize: 14, color: COLORS.accent, textAlign: 'center', lineHeight: 22, fontStyle: 'italic', marginBottom: 24 },
  questionNumber: { fontSize: 13, color: COLORS.textLight, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
  question: { fontSize: 22, fontWeight: '600', color: COLORS.text, textAlign: 'center', marginBottom: 12, lineHeight: 30 },
  input: {
    width: '100%',
    minHeight: 100,
    backgroundColor: COLORS.card,
    borderRadius: 16,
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
    borderRadius: 16,
    padding: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
    marginBottom: 16,
    gap: 12,
  },
  ikigaiText: { fontSize: 16, color: COLORS.text, lineHeight: 24, textAlign: 'center' },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '600' },
  backButton: { alignItems: 'center', marginTop: 12, padding: 8 },
  backText: { color: COLORS.textLight, fontSize: 15 },
});
