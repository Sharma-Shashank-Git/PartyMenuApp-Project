// source/components/disk.card.js
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function DiskCard({ dish, onAddRemove, isSelected, onPressIngredient }) {
  return (
    <View style={[styles.card, isSelected && styles.selectedCard]}>
      {dish.image ? (
        <Image source={{ uri: dish.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={{color:'#aaa'}}>No Image</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{dish.description}</Text>

        <View style={styles.buttonsRow}>
          <TouchableOpacity
            style={[styles.button, isSelected ? styles.removeButton : styles.addButton]}
            onPress={onAddRemove}
          >
            <Text style={styles.buttonText}>{isSelected ? 'Remove' : 'Add'}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onPressIngredient}>
            <Text style={styles.ingredientLink}>Ingredient</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#6200ee',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  description: {
    color: '#555',
    marginVertical: 4,
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  addButton: {
    backgroundColor: '#4caf50',
  },
  removeButton: {
    backgroundColor: '#f44336',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  ingredientLink: {
    color: '#6200ee',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
  },
});
