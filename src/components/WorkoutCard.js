import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

/**
 * Reusable WorkoutCard Component
 * Receives: image, title, duration, calories, category, isFavorite, onToggleFavorite, onPress via props.
 */
export const WorkoutCard = ({
  image,
  title,
  duration,
  calories,
  category,
  isFavorite,
  onToggleFavorite,
  onPress,
}) => {
  return (
    <TouchableOpacity 
      style={styles.cardContainer} 
      activeOpacity={0.88}
      onPress={onPress}
    >
      {/* Workout Image */}
      <View style={styles.imageContainer}>
        <Image 
          source={typeof image === 'string' ? { uri: image } : image} 
          style={styles.image}
          resizeMode="cover"
        />
        {category ? (
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
        ) : null}
      </View>

      {/* Card Details Content */}
      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          
          {/* Favourite Icon Button (Toggles state independently per card) */}
          <TouchableOpacity 
            style={styles.favoriteButton} 
            onPress={() => {
              onToggleFavorite();
            }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons 
              name={isFavorite ? 'heart' : 'heart-outline'} 
              size={22} 
              color={isFavorite ? COLORS.favoriteActive : COLORS.favoriteInactive} 
            />
          </TouchableOpacity>
        </View>

        {/* Metadata Pills: Duration and Calories */}
        <View style={styles.metaRow}>
          <View style={styles.metaBadge}>
            <Ionicons name="time-outline" size={14} color={COLORS.primary} style={styles.metaIcon} />
            <Text style={styles.metaText}>{duration}</Text>
          </View>

          <View style={[styles.metaBadge, styles.calorieBadge]}>
            <Ionicons name="flame" size={14} color={COLORS.primary} style={styles.metaIcon} />
            <Text style={styles.metaText}>{calories}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 14,
    overflow: 'hidden',
  },
  image: {
    width: 84,
    height: 84,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
  },
  categoryBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(43, 27, 34, 0.85)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 6,
  },
  favoriteButton: {
    padding: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  calorieBadge: {
    backgroundColor: '#FFF4E5',
  },
  metaIcon: {
    marginRight: 4,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});
