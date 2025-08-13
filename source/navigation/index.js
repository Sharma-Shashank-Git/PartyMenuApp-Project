import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DiskScreen from '../screens/disk.screen';
import IngredientScreen from '../screens/ingredient.screen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center', // Optional: centers the header title
      }}
    >
      <Stack.Screen
        name="Disk"
        component={DiskScreen}
        options={{ title: 'Dish Menu' }} // fixed typo from 'Disk' to 'Dish' if applicable
      />
      <Stack.Screen
        name="Ingredient"
        component={IngredientScreen}
        options={{ title: 'Ingredients' }}
      />
    </Stack.Navigator>
  );
}
