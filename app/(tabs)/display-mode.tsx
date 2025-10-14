import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { RootState } from '@/store';
import { setGridMode, setListMode } from '@/store/displayModeSlice';
import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

// Dữ liệu mẫu - danh sách các item
const sampleData = [
  { id: 1, title: 'Item 1' },
  { id: 2, title: 'Item 2' },
  { id: 3, title: 'Item 3' },
  { id: 4, title: 'Item 4' },
  { id: 5, title: 'Item 5' },
  { id: 6, title: 'Item 6' },
];

export default function DisplayModeScreen() {
  const dispatch = useDispatch();
  const displayMode = useSelector((state: RootState) => state.displayMode.mode);

  // Render item cho danh sách
  const renderListItem = ({ item }: { item: { id: number; title: string } }) => (
    <View style={styles.listItem}>
      <ThemedText style={styles.itemText}>{item.title}</ThemedText>
    </View>
  );

  // Render item cho lưới
  const renderGridItem = ({ item }: { item: { id: number; title: string } }) => (
    <View style={styles.gridItem}>
      <ThemedText style={styles.gridItemText}>{item.id}</ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Chế độ hiển thị
      </ThemedText>
      
      {/* Nút chuyển đổi chế độ */}
      <View style={styles.modeSelector}>
        <TouchableOpacity 
          style={[
            styles.modeButton, 
            displayMode === 'list' && styles.activeButton
          ]} 
          onPress={() => dispatch(setListMode())}
        >
          <ThemedText style={[
            styles.modeButtonText,
            displayMode === 'list' && styles.activeButtonText
          ]}>
            List mode
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[
            styles.modeButton, 
            displayMode === 'grid' && styles.activeButton
          ]} 
          onPress={() => dispatch(setGridMode())}
        >
          <ThemedText style={[
            styles.modeButtonText,
            displayMode === 'grid' && styles.activeButtonText
          ]}>
            Grid mode
          </ThemedText>
        </TouchableOpacity>
      </View>

      {/* Hiển thị dữ liệu theo chế độ */}
      <View style={styles.dataContainer}>
        {displayMode === 'list' ? (
          <FlatList
            key="list"
            data={sampleData}
            renderItem={renderListItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.list}
          />
        ) : (
          <FlatList
            key="grid"
            data={sampleData}
            renderItem={renderGridItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            style={styles.grid}
            columnWrapperStyle={styles.row}
          />
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginBottom: 30,
    textAlign: 'center',
  },
  modeSelector: {
    flexDirection: 'row',
    marginBottom: 30,
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    padding: 4,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: '#007AFF',
  },
  modeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeButtonText: {
    color: 'white',
  },
  dataContainer: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  grid: {
    flex: 1,
  },
  row: {
    justifyContent: 'space-around',
  },
  listItem: {
    backgroundColor: '#FF3B30',
    padding: 20,
    marginVertical: 5,
    borderRadius: 10,
    alignItems: 'center',
  },
  itemText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  gridItem: {
    backgroundColor: '#FF3B30',
    width: '48%',
    aspectRatio: 1,
    margin: '1%',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridItemText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
