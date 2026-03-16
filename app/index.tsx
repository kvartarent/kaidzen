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

  const today = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appLabel}>ПУТЬ САМУРАЯ</Text>
          <Text style={styles.greeting}>Сегодня{'\n'}твой день</Text>
        </View>
        <Text style={styles.kanjiHeader}>侍</Text>
      </View>

      <Text style={styles.date}>{today}</Text>

      {/* Red divider */}
      <View style={styles.redDivider} />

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

      {/* Section label */}
      <Text style={styles.sectionLabel}>⚔  ТРЕНИРОВКА ВОИНА</Text>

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
          <Text style={styles.addKanji}>剣</Text>
          <Text style={styles.addTitle}>Начать тренировку</Text>
          <Text style={styles.addHint}>Выбери свой первый шаг воина</Text>
          <Text style={styles.addArrow}>›</Text>
        </TouchableOpacity>
      )}

      {hasSteps && canAddNewStep() && (
        <TouchableOpacity style={styles.addSmall} onPress={() => router.push('/microstep')}>
          <Text style={styles.addSmallText}>+ Добавить новый шаг</Text>
        </TouchableOpacity>
      )}

      {/* Hara Hachi Bu */}
      <HaraHachiBuSlider onLog={logEffort} />

      {/* Gambaru */}
      <GambaruButton onActivate={logGambaru} />

      {/* Journal link */}
      <TouchableOpacity style={styles.journalLink} onPress={() => router.push('/journal')}>
        <Text style={styles.journalKanji}>記</Text>
        <Text style={styles.journalText}>Путевой дневник</Text>
        <Text style={styles.journalArrow}>›</Text>
      </TouchableOpacity>

      <View style={{ height: 48 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, paddingTop: 64, gap: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.bg },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  appLabel: {
    fontSize: 11,
    color: COLORS.primary,
    letterSpacing: 3,
    fontWeight: '700',
    marginBottom: 6,
  },
  greeting: {
    fontSize: 34,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 40,
  },
  kanjiHeader: {
    fontSize: 56,
    color: COLORS.primary,
    opacity: 0.3,
    lineHeight: 60,
  },
  date: {
    fontSize: 13,
    color: COLORS.textLight,
    textTransform: 'capitalize',
    marginTop: -4,
  },
  redDivider: {
    height: 1,
    backgroundColor: COLORS.primary,
    opacity: 0.4,
    marginVertical: 4,
  },
  sectionLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: 4,
  },
  completionCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.primaryDim,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  completionText: {
    fontSize: 14,
    color: COLORS.text,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  addCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  addKanji: { fontSize: 40, color: COLORS.primary, opacity: 0.7 },
  addTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  addHint: { fontSize: 14, color: COLORS.textLight },
  addArrow: { fontSize: 20, color: COLORS.primary, marginTop: 4 },
  addSmall: { alignItems: 'center', padding: 8 },
  addSmallText: { fontSize: 14, color: COLORS.primary, fontWeight: '600', letterSpacing: 0.5 },

  journalLink: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  journalKanji: { fontSize: 24, color: COLORS.gold },
  journalText: { flex: 1, fontSize: 15, color: COLORS.textLight },
  journalArrow: { fontSize: 20, color: COLORS.textLight },
});
