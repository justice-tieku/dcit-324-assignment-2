import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.topRow}>
        <View style={styles.brandContainer}>
          <View style={styles.logoIcon}>
            <Ionicons name="barbell" size={20} color="#FFFFFF" />
          </View>
          <View>
            <Text style={styles.appName}>Pump House</Text>
            <Text style={styles.subTitle}>Fitness UI Kit</Text>
          </View>
        </View>
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>Today, 16 Aug</Text>
        </View>
      </View>

      {/* Main Burn Goal Banner Card styled matching reference UI */}
      <View style={styles.statsCard}>
        <View style={styles.statsLeft}>
          <Text style={styles.statsLabel}>Daily Burn Goal</Text>
          <Text style={styles.statsKcal}>1 883 <Text style={styles.kcalUnit}>Kcal</Text></Text>
          <Text style={styles.statsSub}>7580 m • 9632 steps</Text>
        </View>
        <View style={styles.progressRing}>
          <Ionicons name="flame" size={26} color="#FFFFFF" />
          <Text style={styles.ringText}>2,100 Goal</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.darkBg,
    paddingTop: 54,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  subTitle: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '400',
    opacity: 0.8,
  },
  dateBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  dateText: {
    color: COLORS.primaryLight,
    fontSize: 12,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
  },
  statsLeft: {
    flex: 1,
  },
  statsLabel: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  statsKcal: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
  },
  kcalUnit: {
    fontSize: 16,
    fontWeight: '600',
  },
  statsSub: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  progressRing: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    marginTop: 2,
  },
});
