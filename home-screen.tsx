import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StoriesRow } from '../components/feed/stories-row';
import { CreatePost } from '../components/post/create-post';
import { PostCard } from '../components/post/post-card';
import { Header } from '../components/layout/header';

const mockPosts = [
  {
    id: '1',
    author: { id: '1', name: 'Rahim Ahmed', username: 'rahim_ahmed', verified: true },
    content: 'Just launched our new AI-powered feature! The future of social media is here. 🚀🇧🇩 #Bongo #AI #Bangladesh',
    createdAt: '2026-07-10T10:00:00Z',
    likeCount: 245,
    commentCount: 32,
    isLiked: false,
    media: [],
    hashtags: ['Bongo', 'AI', 'Bangladesh'],
  },
  {
    id: '2',
    author: { id: '2', name: 'Fatima Khan', username: 'fatima.k', verified: false },
    content: 'Beautiful sunset in Cox's Bazar today! 🌅 #Bangladesh #Travel',
    createdAt: '2026-07-10T09:30:00Z',
    likeCount: 189,
    commentCount: 24,
    isLiked: true,
    media: ['https://images.bongo.app/sunset.jpg'],
    hashtags: ['Bangladesh', 'Travel'],
  },
];

export function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" />
      <Header />
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#006A4E" />}
        showsVerticalScrollIndicator={false}
      >
        <StoriesRow />
        <CreatePost />
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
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
});
