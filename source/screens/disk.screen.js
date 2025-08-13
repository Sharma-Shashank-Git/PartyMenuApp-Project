import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import DiskCard from '../components/disk.card';
import CategoryTabs from '../components/category.tabs';
import FilterBar from '../components/filter.bar';
import data from '../data/tss.json';

const MEAL_TYPES = ['Starter', 'Main Course', 'Dessert', 'Sides']; // Fixed tabs from requirements

export default function DiskScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('Starter');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);

  // Filter data based on category, search, veg/non-veg
  const filteredDishes = data.filter(dish => {
    // Meal Type match
    if (dish.mealType.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }
    // Search filter
    if (!dish.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Veg/NonVeg filter
    if (!vegFilter && dish.type === 'VEG') {
      return false;
    }
    if (!nonVegFilter && dish.type === 'NON_VEG') {
      return false;
    }
    return true;
  });

  // Helper to check if dish is selected
  const isSelected = (dish) => selectedDishes.some(d => d.id === dish.id);

  // Add or Remove dish from selected
  const toggleDishSelection = (dish) => {
    if (isSelected(dish)) {
      setSelectedDishes(selectedDishes.filter(d => d.id !== dish.id));
    } else {
      setSelectedDishes([...selectedDishes, dish]);
    }
  };

  // Calculate counts for tabs (selected dishes in each meal type)
  const countsByCategory = MEAL_TYPES.reduce((acc, category) => {
    acc[category] = selectedDishes.filter(d => d.mealType.toLowerCase() === category.toLowerCase()).length;
    return acc;
  }, {});

  const totalSelected = selectedDishes.length;

  return (
    <View style={styles.container}>
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        vegFilter={vegFilter}
        nonVegFilter={nonVegFilter}
        onVegToggle={() => setVegFilter(prev => !prev)}
        onNonVegToggle={() => setNonVegFilter(prev => !prev)}
      />

      <CategoryTabs
        categories={MEAL_TYPES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        counts={countsByCategory}
      />

      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DiskCard
            dish={item}
            isSelected={isSelected(item)}
            onAddRemove={() => toggleDishSelection(item)}
            onPressIngredient={() => navigation.navigate('Ingredient', { dish: item })}
          />
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.selectedCount}>Total Selected: {totalSelected}</Text>
        <TouchableOpacity style={styles.continueButton} onPress={() => alert('Continue pressed')}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  footer: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedCount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  continueButton: {
    backgroundColor: '#6200ee',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  continueButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
