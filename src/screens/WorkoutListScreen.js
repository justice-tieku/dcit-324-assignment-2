import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar } from 'react-native';
import { Header } from '../components/Header';
import { WorkoutCard } from '../components/WorkoutCard';
import { WORKOUTS_DATA } from '../constants/mockData';
import { COLORS } from '../constants/colors';

export const WorkoutListScreen = ({ navigation }) => {
  // State managing favourite items independently per workout card ID
  const [favoriteIds, setFavoriteIds] = useState(['1', '3']);

  const toggleFavorite = (workoutId) => {
    setFavoriteIds((prevFavorites) =>
      prevFavorites.includes(workoutId)
        ? prevFavorites.filter((id) => id !== workoutId)
        : [...prevFavorites, workoutId]
    );
  };

  const handleCardPress = (workout) => {
    // Navigate to WorkoutDetails, passing selected workout data through route params
    navigation.navigate('WorkoutDetails', { workout });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.darkBg} />
      <Header />

      <View style={styles.listSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Workouts</Text>
          <Text style={styles.countText}>{WORKOUTS_DATA.length} Available</Text>
        </View>

        {/* Map over workout data array rendering reusable WorkoutCard component */}
        <FlatList
          data={WORKOUTS_DATA}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => {
            const isFav = favoriteIds.includes(item.id);
            return (
              <WorkoutCard
                image={item.image}
                title={item.title}
                duration={item.duration}
                calories={item.calories}
                category={item.category}
                isFavorite={isFav}
                onToggleFavorite={() => toggleFavorite(item.id)}
                onPress={() => handleCardPress(item)}
              />
            );
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBg,
  },
  listSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  countText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  listContainer: {
    paddingBottom: 30,
  },
});
