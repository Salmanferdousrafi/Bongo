import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';

const conversations = [
  { id: '1', name: 'Fatima Khan', message: 'See you tomorrow!', time: '2m', unread: 2 },
  { id: '2', name: 'Tech Startup', message: 'Thanks for the update', time: '1h', unread: 0 },
  { id: '3', name: 'Nadia Islam', message: 'Meeting at 3 PM', time: '3h', unread: 1 },
];

export function MessagesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Messages</Text>
      <View style={styles.searchContainer}>
        <Search size={18} color="#6B7280" />
        <TextInput
          placeholder="Search messages..."
          placeholderTextColor="#6B7280"
          style={styles.searchInput}
        />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {conversations.map((conv) => (
          <TouchableOpacity key={conv.id} style={styles.conversationItem}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{conv.name[0]}</Text>
            </View>
            <View style={styles.conversationInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.conversationName}>{conv.name}</Text>
                <Text style={styles.time}>{conv.time}</Text>
              </View>
              <View style={styles.messageRow}>
                <Text style={styles.message} numberOfLines={1}>{conv.message}</Text>
                {conv.unread > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{conv.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

import { TextInput } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  title: {
    color: '#F5F5F5',
    fontSize: 28,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    marginHorizontal: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: '#F5F5F5',
    fontSize: 15,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#262626',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#006A4E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  conversationInfo: {
    flex: 1,
    marginLeft: 12,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  conversationName: {
    color: '#F5F5F5',
    fontWeight: '600',
    fontSize: 15,
  },
  time: {
    color: '#6B7280',
    fontSize: 12,
  },
  messageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  message: {
    color: '#6B7280',
    fontSize: 14,
    flex: 1,
  },
  badge: {
    backgroundColor: '#F42A41',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
