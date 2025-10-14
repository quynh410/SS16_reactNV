import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
        Trang chủ 
        </ThemedText>
        
    
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    marginBottom: 30,
    textAlign: 'center',
  },
  infoContainer: {
    alignItems: 'center',
  },
  subtitle: {
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 16,
  },
  feature: {
    marginBottom: 8,
    fontSize: 16,
  },
});
