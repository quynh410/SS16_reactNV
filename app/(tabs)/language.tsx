import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { RootState } from '@/store';
import { setEnglish, setVietnamese, toggleLanguage } from '@/store/languageSlice';
import { getTranslations } from '@/store/translations';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

export default function LanguageScreen() {
  const dispatch = useDispatch();
  const currentLanguage = useSelector((state: RootState) => state.language.currentLanguage);
  const translations = getTranslations(currentLanguage);

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          {translations.languageTitle}
        </ThemedText>
        
        <View style={styles.languageInfo}>
          <ThemedText type="subtitle" style={styles.currentLanguageLabel}>
            {translations.currentLanguage}:
          </ThemedText>
          <ThemedText style={styles.currentLanguageValue}>
            {currentLanguage === 'en' ? translations.english : translations.vietnamese}
          </ThemedText>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.languageButton, currentLanguage === 'en' && styles.activeButton]} 
            onPress={() => dispatch(setEnglish())}
          >
            <ThemedText style={[styles.buttonText, currentLanguage === 'en' && styles.activeButtonText]}>
              {translations.english}
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.languageButton, currentLanguage === 'vi' && styles.activeButton]} 
            onPress={() => dispatch(setVietnamese())}
          >
            <ThemedText style={[styles.buttonText, currentLanguage === 'vi' && styles.activeButtonText]}>
              {translations.vietnamese}
            </ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.descriptionContainer}>
          <ThemedText style={styles.description}>
            {currentLanguage === 'en' 
              ? 'This is a simple example of language management in React Native, using Redux Toolkit to switch text. Rikkei Student'
              : 'Đây là một ví dụ đơn giản về việc quản lý ngôn ngữ trong React Native, sử dụng Redux Toolkit để chuyển đổi văn bản. Học viên Rikkei'
            }
          </ThemedText>
        </View>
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
    marginBottom: 40,
    textAlign: 'center',
  },
  languageInfo: {
    alignItems: 'center',
    marginBottom: 40,
  },
  currentLanguageLabel: {
    marginBottom: 10,
  },
  currentLanguageValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  languageButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#007AFF',
    backgroundColor: 'transparent',
  },
  activeButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  activeButtonText: {
    color: 'white',
  },


  descriptionContainer: {
    padding: 20,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    borderRadius: 10,
    alignItems: 'center',
  },
  description: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
  },
});
