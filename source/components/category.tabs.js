// source/components/category.tabs.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const MEAL_TYPES = ['Starter', 'Main Course', 'Dessert', 'Sides'];

export default function CategoryTabs({ selectedCategory, onSelectCategory, selectedCounts }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {MEAL_TYPES.map((category, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.tab,
            selectedCategory === category && styles.activeTab
          ]}
          onPress={() => onSelectCategory(category)}
        >
          <Text
            style={[
              styles.tabText,
              selectedCategory === category && styles.activeTabText
            ]}
          >
            {category} {selectedCounts[category] > 0 ? `(${selectedCounts[category]})` : ''}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 10
  },
  tab: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ddd',
    marginHorizontal: 5
  },
  activeTab: {
    backgroundColor: '#6200ee'
  },
  tabText: {
    fontSize: 16,
    color: '#333'
  },
  activeTabText: {
    color: '#fff'
  }
});
