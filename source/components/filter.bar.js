import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function FilterBar({
  searchQuery,
  onSearchChange,
  vegFilter,
  nonVegFilter,
  onVegToggle,
  onNonVegToggle,
}) {
  return (
    <View style={styles.container}>
      <Icon name="search" size={20} color="#888" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="Search dishes..."
        value={searchQuery}
        onChangeText={onSearchChange}
      />
      <TouchableOpacity
        style={[styles.filterButton, vegFilter ? styles.activeFilter : null]}
        onPress={onVegToggle}
      >
        <Text style={[styles.filterText, vegFilter ? styles.activeFilterText : null]}>Veg</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.filterButton, nonVegFilter ? styles.activeFilter : null]}
        onPress={onNonVegToggle}
      >
        <Text style={[styles.filterText, nonVegFilter ? styles.activeFilterText : null]}>Non-Veg</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  icon: {
    marginRight: 5,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 8,
    borderRadius: 20,
    backgroundColor: '#ddd',
  },
  activeFilter: {
    backgroundColor: '#6200ee',
  },
  filterText: {
    fontSize: 14,
    color: '#333',
  },
  activeFilterText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
