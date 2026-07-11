import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, TrendingUp } from 'lucide-react-native';

export function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.searchContainer}>
        <Search size={18} color="#6B7280" />
        <TextInput
          placeholder="Search Bongo"
          placeholderTextColor="#6B7280"
          style={styles.searchInput}
        />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Trending in Bangladesh</Text>
        {[1, 2, 3, 4, 5].map((i) => (
          <View key={i} style={styles.trendingItem}>
            <View>
              <Text style={styles.trendingCategory}>Technology · Trending</Text>
              <Text style={styles.trendingTitle}>#AIRevolution</Text>
              <Text style={styles.trendingCount}>24.5K posts</Text>
            </View>
            <TrendingUp size={20} color="#006A4E" />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    marginHorizontal: 12,
    marginVertical: 8,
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
  sectionTitle: {
    color: '#F5F5F5',
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  trendingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#262626',
  },
  trendingCategory: {
    color: '#6B7280',
    fontSize: 12,
  },
  trendingTitle: {
    color: '#F5F5F5',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  trendingCount: {
    color: '#6B7280',
    fontSize: 12,
    marginTop: 2,
  },
});
