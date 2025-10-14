import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { RootState } from '@/store';
import { addUser, removeUser, toggleFavorite, User } from '@/store/favoritesSlice';
import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

export default function FavoritesScreen() {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.favorites.users);
  const [newUserName, setNewUserName] = useState('');

  // Render item cho danh sách user
  const renderUserItem = ({ item }: { item: User }) => (
    <View style={styles.userItem}>
      <View style={styles.userInfo}>
        <ThemedText style={styles.userName}>UserName: <ThemedText style={styles.boldText}>{item.name}</ThemedText></ThemedText>
        <ThemedText style={styles.favoriteText}>
          Favorites: {item.isFavorite ? '❤️' : '❓'}
        </ThemedText>
      </View>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, item.isFavorite ? styles.unfavoriteButton : styles.favoriteButton]} 
          onPress={() => dispatch(toggleFavorite(item.id))}
        >
          <ThemedText style={styles.actionButtonText}>
            {item.isFavorite ? 'Bỏ thích' : 'Thích'}
          </ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.removeButton]} 
          onPress={() => {
            Alert.alert(
              'Xóa tài khoản',
              `Bạn có chắc chắn muốn xóa ${item.name}?`,
              [
                { text: 'Hủy', style: 'cancel' },
                { text: 'Xóa', style: 'destructive', onPress: () => dispatch(removeUser(item.id)) }
              ]
            );
          }}
        >
          <ThemedText style={styles.actionButtonText}>Xóa</ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleAddUser = () => {
    if (newUserName.trim()) {
      dispatch(addUser(newUserName.trim()));
      setNewUserName('');
    } else {
      Alert.alert('Lỗi', 'Vui lòng nhập tên tài khoản');
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          List Favorites User
        </ThemedText>
        
        {/* Thêm user mới */}
        <View style={styles.addUserContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Nhập tên tài khoản mới"
            value={newUserName}
            onChangeText={setNewUserName}
            onSubmitEditing={handleAddUser}
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAddUser}>
            <ThemedText style={styles.addButtonText}>Thêm</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Danh sách users */}
        <FlatList
          data={users}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id.toString()}
          style={styles.userList}
          showsVerticalScrollIndicator={false}
        />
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
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  addUserContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: 'white',
  },
  addButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  userList: {
    flex: 1,
  },
  userItem: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  userInfo: {
    marginBottom: 10,
  },
  userName: {
    fontSize: 16,
    marginBottom: 5,
  },
  boldText: {
    fontWeight: 'bold',
  },
  favoriteText: {
    fontSize: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  favoriteButton: {
    backgroundColor: '#FF3B30',
  },
  unfavoriteButton: {
    backgroundColor: '#8E8E93',
  },
  removeButton: {
    backgroundColor: '#FF3B30',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
