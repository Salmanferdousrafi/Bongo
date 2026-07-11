import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, MapPin, Link as LinkIcon, Calendar, Verified } from 'lucide-react-native';

export function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover */}
        <View style={styles.cover}>
          <View style={styles.coverOverlay} />
        </View>

        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>R</Text>
            </View>
          </View>

          <View style={styles.nameRow}>
            <Text style={styles.name}>Rahim Ahmed</Text>
            <Verified size={18} color="#006A4E" />
          </View>
          <Text style={styles.handle}>@rahim_ahmed</Text>

          <Text style={styles.bio}>
            Building the future of Bangladesh 🇧🇩 | Tech entrepreneur | AI enthusiast
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <MapPin size={14} color="#6B7280" />
              <Text style={styles.metaText}>Dhaka, Bangladesh</Text>
            </View>
            <View style={styles.metaItem}>
              <LinkIcon size={14} color="#6B7280" />
              <Text style={styles.metaLink}>rahim.dev</Text>
            </View>
            <View style={styles.metaItem}>
              <Calendar size={14} color="#6B7280" />
              <Text style={styles.metaText}>Joined March 2024</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>342</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>12.5K</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>890</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  cover: {
    height: 120,
    backgroundColor: '#006A4E',
  },
  coverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  profileInfo: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  avatarContainer: {
    marginTop: -40,
    marginBottom: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F42A41',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#0F0F0F',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 32,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    color: '#F5F5F5',
    fontSize: 20,
    fontWeight: 'bold',
  },
  handle: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 2,
  },
  bio: {
    color: '#F5F5F5',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#6B7280',
    fontSize: 12,
  },
  metaLink: {
    color: '#006A4E',
    fontSize: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 16,
  },
  stat: {
    flexDirection: 'row',
    gap: 4,
  },
  statValue: {
    color: '#F5F5F5',
    fontWeight: 'bold',
    fontSize: 14,
  },
  statLabel: {
    color: '#6B7280',
    fontSize: 14,
  },
  editButton: {
    marginTop: 16,
    backgroundColor: '#1A1A1A',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#262626',
  },
  editButtonText: {
    color: '#F5F5F5',
    fontWeight: '600',
    fontSize: 14,
  },
});
