import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { router, Redirect } from 'expo-router';
import { useApp } from '../context/AppContext';
import { COLORS } from '../data/colors';
import IkigaiCard from '../components/IkigaiCard';
import MicrostepCard from '../components/MicrostepCard';
import WabiSabiMessage from '../components/WabiSabiMessage';
import GambaruButton from '../components/GambaruButton';
import HaraHachiBuSlider from '../components/HaraHachiBuSlider';
import { COMPLETION_MESSAGES, getRandomMessage } from '../data/wabi-sabi-messages';

export default function HomeScreen() {
  const {
    userData,
    loading,
    completeTodayStep,
    logEffort,
    logGambaru,
    getMissedDays,
    isStepCompletedToday,
    getStepProgress,
    canAddNewStep,
  } = useApp();

  const [completionMessage, setCompletionMessage] = useState('');

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!userData.onboardingComplete) {
    return <Redirect href="/onboarding" />;
  }

  const handleComplete = async (stepId: string) => {
    await completeTodayStep(stepId);
    setCompletionMessage(getRandomMessage(COMPLETION_MESSAGES));
    setTimeout(() => setCompletionMessage(''), 5000);
  };

  const hasSteps = userData.activeSteps.length > 0;
  const firstStepMissed = hasSteps ? getMissedDays(userData.activeSteps[0].step.id) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Путь Кайдзен</Text>
        <Text style={styles.date}>
          {new Date().toLocaleDateString('ru-RU', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </Text>
      </View>

      {/* Ikigai card */}
      <IkigaiCard ikigai={userData.ikigai} />

      {/* Wabi-sabi for missed days */}
      {firstStepMissed > 0 && <WabiSabiMessage missedDays={firstStepMissed} />}

      {/* Completion message */}
      {completionMessage !== '' && (
        <View style={styles.completionCard}>
          <Text style={styles.completionText}>{completionMessage}</Text>
        </View>
      )}

      {/* Microsteps */}
      {hasSteps ? (
        userData.activeSteps.map((as) => (
          <MicrostepCard
            key={as.step.id}
            activeStep={as}
            isCompleted={isStepCompletedToday(as.step.id)}
            progress={getStepProgress(as)}
            onComplete={() => handleComplete(as.step.id)}
          />
        ))
      ) : (
        <TouchableOpacity style={styles.addCard} onPress={() => router.push('/microstep')}>
          <Text style={styles.addEmoji}>🌱</Text>
          <Text style={styles.addTitle}>Выбери свой первый микрошаг</Text>
          <Text style={styles.addHint}>Начни с чего-то абсурдно малого</Text>
        </TouchableOpacity>
      )}

      {/* Add new step button (if unlocked) */}
      {hasSteps && canAddNewStep() && (
        <TouchableOpacity style={styles.addSmall} onPress={() => router.push('/microstep')}>
          <Text style={styles.addSmallText}>+ Добавить новый микрошаг</Text>
        </TouchableOpacity>
      )}

      {/* Hara Hachi Bu */}
      <HaraHachiBuSlider onLog={logEffort} />

      {/* Gambaru */}
      <GambaruButton onActivate={logGambaru} />

      {/* Journal link */}
      <TouchableOpacity style={styles.journalLink} onPress={() => router.push('/journal')}>
        <Text style={styles.journalText}>Дневник смыслов</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, paddingTop: 60, gap: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.bg },
  header: { marginBottom: 4 },
  greeting: { fontSize: 28, fontWeight: '700', color: COLORS.text },
  date: { fontSize: 14, color: COLORS.textLight, marginTop: 4, textTransform: 'capitalize' },
  completionCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  completionText: {
    fontSize: 14,
    color: COLORS.primary,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 22,
  },
  addCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
  },
  addEmoji: { fontSize: 40 },
  addTitle: { fontSize: 18, fontWeight: '600', color: COLORS.text },
  addHint: { fontSize: 14, color: COLORS.textLight, fontStyle: 'italic' },
  addSmall: {
    alignItems: 'center',
    padding: 12,
  },
  addSmallText: { fontSize: 15, color: COLORS.primary, fontWeight: '500' },
  journalLink: {
    alignItems: 'center',
    padding: 14,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  journalText: { fontSize: 15, color: COLORS.textLight },
});
