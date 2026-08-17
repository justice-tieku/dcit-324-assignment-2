import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export const WorkoutDetailsScreen = ({ route, navigation }) => {
  // Extract workout data passed via route params from WorkoutListScreen
  const { workout } = route.params || {};

  // State toggling between "Start Workout" and "Completed"
  const [isCompleted, setIsCompleted] = useState(false);

  const toggleWorkoutStatus = () => {
    setIsCompleted((prevState) => !prevState);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.navHeader}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.navTitle} numberOfLines={1}>Workout Details</Text>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Workout Image */}
        <View style={styles.heroContainer}>
          <Image
            source={typeof workout?.image === 'string' ? { uri: workout.image } : workout?.image}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{workout?.category || 'Fitness'}</Text>
          </View>
        </View>

        {/* Title and Level */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>{workout?.title}</Text>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>{workout?.level || 'Intermediate'}</Text>
          </View>
        </View>

        {/* Workout Description */}
        <Text style={styles.description}>
          {workout?.description ||
            'Perform this structured workout routine to build endurance, burn fat, and maximize physical fitness.'}
        </Text>

        {/* Key Metrics Row */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricItem}>
            <Ionicons name="time-outline" size={22} color={COLORS.primary} />
            <Text style={styles.metricValue}>{workout?.duration}</Text>
            <Text style={styles.metricLabel}>Duration</Text>
          </View>

          <View style={styles.metricDivider} />

          <View style={styles.metricItem}>
            <Ionicons name="flame-outline" size={22} color={COLORS.primary} />
            <Text style={styles.metricValue}>{workout?.calories}</Text>
            <Text style={styles.metricLabel}>Burn</Text>
          </View>

          <View style={styles.metricDivider} />

          <View style={styles.metricItem}>
            <Ionicons name="speedometer-outline" size={22} color={COLORS.primary} />
            <Text style={styles.metricValue}>{workout?.intensity || 'High'}</Text>
            <Text style={styles.metricLabel}>Intensity</Text>
          </View>
        </View>

        {/* Exercise List Breakdown */}
        <View style={styles.exercisesSection}>
          <Text style={styles.sectionHeaderTitle}>Exercises ({workout?.exercises?.length ?? 0})</Text>

          {workout?.exercises?.map((ex, index) => (
            <View key={index} style={styles.exerciseItem}>
              <View style={styles.exerciseIndexBox}>
                <Text style={styles.exerciseIndex}>{index + 1}</Text>
              </View>
              <View style={styles.exerciseDetails}>
                <Text style={styles.exerciseName}>{ex.name}</Text>
                <Text style={styles.exerciseMeta}>{ex.reps} • {ex.duration}</Text>
              </View>
              <Ionicons name="checkmark-circle-outline" size={20} color={COLORS.textSecondary} />
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Action Button: Toggles state between "Start Workout" and "Completed" */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.actionButton,
            isCompleted ? styles.completedButton : styles.startButton,
          ]}
          onPress={toggleWorkoutStatus}
        >
          <Ionicons
            name={isCompleted ? 'checkmark-circle' : 'play'}
            size={22}
            color="#FFFFFF"
            style={styles.buttonIcon}
          />
          <Text style={styles.actionButtonText}>
            {isCompleted ? 'Completed ✓' : 'Start Workout'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  navHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.screenBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  moreButton: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100,
  },
  heroContainer: {
    position: 'relative',
    height: 210,
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  categoryBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 10,
  },
  levelBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  levelText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 20,
  },
  metricsGrid: {
    flexDirection: 'row',
    backgroundColor: COLORS.screenBg,
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 12,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  metricLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  metricDivider: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.border,
  },
  exercisesSection: {
    marginTop: 4,
  },
  sectionHeaderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.screenBg,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  exerciseIndexBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  exerciseIndex: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  exerciseDetails: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  exerciseMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionButton: {
    height: 54,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  startButton: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
  },
  completedButton: {
    backgroundColor: COLORS.completedGreen,
    shadowColor: COLORS.completedGreen,
  },
  buttonIcon: {
    marginRight: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
