import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WorkoutListScreen } from '../screens/WorkoutListScreen';
import { WorkoutDetailsScreen } from '../screens/WorkoutDetailsScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="WorkoutList"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="WorkoutList" component={WorkoutListScreen} />
      <Stack.Screen name="WorkoutDetails" component={WorkoutDetailsScreen} />
    </Stack.Navigator>
  );
};
