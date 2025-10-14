import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { RootState } from '@/store';
import { generateNumbers } from '@/store/randomNumbersSlice';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export default function RandomNumbersScreen() {
  const dispatch = useDispatch();
  const numbers = useSelector((state: RootState) => state.randomNumbers.numbers);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Danh sách số ngẫu nhiên
      </ThemedText>
      
      <View style={styles.displayContainer}>
        <ThemedText style={styles.numbersText}>
          {numbers.length > 0 ? `[${numbers.join(', ')}]` : '[]'}
        </ThemedText>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => dispatch(generateNumbers())}
      >
        <ThemedText style={styles.buttonText}>Tạo số</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    marginBottom: 50,
    textAlign: 'center',
  },
  displayContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 50,
    minHeight: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  numbersText: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
