import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Plus } from 'lucide-react-native';

const stories = [
  { id: '1', name: 'Your Story', isUser: true },
  { id: '2', name: 'Rahim', hasStory: true },
  { id: '3', name: 'Fatima', hasStory: true },
  { id: '4', name: 'Tech BD', hasStory: true },
  { id: '5', name: 'Nadia', hasStory: true },
  { id: '6', name: 'Cricket', hasStory: true },
  { id: '7', name: 'AI Daily', hasStory: true },
];

export function StoriesRow() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {stories.map((story) => (
        <TouchableOpacity key={story.id} style={styles.storyItem}>
          <View style={[styles.storyRing, story.hasStory && styles.storyRingActive]}>
            <View style={styles.storyInner}>
              {story.isUser ? (
                <View style={styles.addButton}>
                  <Plus size={20} color="#006A4E" />
                </View>
              ) : (
                <Text style={styles.storyInitial}>{story.name[0]}</Text>
              )}
            </View>
          </View>
          <Text style={styles.storyName} numberOfLines={1}>
            {story.isUser ? 'Your Story' : story.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 16,
  },
  storyItem: {
    alignItems: 'center',
    gap: 6,
    width: 72,
  },
  storyRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    padding: 2,
    backgroundColor: '#262626',
  },
  storyRingActive: {
    backgroundColor: '#006A4E',
  },
  storyInner: {
    flex: 1,
    borderRadius: 32,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  addButton: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 106, 78, 0.15)',
  },
  storyInitial: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  storyName: {
    color: '#F5F5F5',
    fontSize: 11,
    textAlign: 'center',
  },
});
