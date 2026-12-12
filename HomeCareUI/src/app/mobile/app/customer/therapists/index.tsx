
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  getTherapists,
  Therapist,
} from "../../../../../../src/service/therapists.api";

const COLORS = {
  primary: '#75B9E8',
  primaryDark: '#347FAF',
  lightBlue: '#EAF6FF',
  background: '#EAF6FF',
  white: '#FFFFFF',
  text: '#183B59',
  secondary: '#8294A5',
  border: '#DFEDF7',
  green: '#75A9CA',
  orange: '#F4A33A',
};

const filters = [
  { label: '☷', icon: true },
  { label: 'Đặt nhiều' },
  { label: 'Loại dịch vụ  ⌄' },
];

const navItems = [
  { icon: '⌂', label: 'Khám phá', active: false },
  { icon: '◷', label: 'Hoạt động', active: false },
  { icon: '％', label: 'Ưu đãi', active: false },
  { icon: '♙', label: 'Tài khoản', active: false },
];

export default function TherapistsScreen() {
  const router = useRouter();

  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTherapists = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getTherapists();
      setTherapists(data);
    } catch (err) {
      console.error('Fetch therapists error:', err);

      setError(
        err instanceof Error
          ? err.message
          : 'Không thể tải danh sách kỹ thuật viên'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTherapists();
  }, [fetchTherapists]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => {
            router.replace('/mobile/app/customer/home');
          }}
        >
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>

        <Pressable style={styles.location}>
          <Text style={styles.locationText}>Đà Nẵng</Text>
          <Text style={styles.chevron}>⌄</Text>
        </Pressable>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            placeholder="Tìm kiếm kỹ thuật..."
            placeholderTextColor="#A8B8C6"
            style={styles.searchInput}
          />
        </View>

        <Pressable style={styles.favoriteButton}>
          <Text style={styles.heartIcon}>♡</Text>
        </Pressable>
      </View>

      {/* Filters */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContent}
        >
          {filters.map((filter, index) => (
            <Pressable key={index} style={styles.filterButton}>
              <Text
                style={[
                  styles.filterText,
                  filter.icon && styles.filterIcon,
                ]}
              >
                {filter.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Therapist list */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Loading */}
        {loading && (
          <View style={styles.stateContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.stateText}>
              Đang tải danh sách kỹ thuật viên...
            </Text>
          </View>
        )}

        {/* Error */}
        {!loading && error && (
          <View style={styles.stateContainer}>
            <Text style={styles.errorText}>
              Không thể tải danh sách kỹ thuật viên.
            </Text>

            <Text style={styles.stateText}>
              {error}
            </Text>

            <Pressable
              style={styles.retryButton}
              onPress={fetchTherapists}
            >
              <Text style={styles.retryText}>Thử lại</Text>
            </Pressable>
          </View>
        )}

        {/* Empty */}
        {!loading && !error && therapists.length === 0 && (
          <View style={styles.stateContainer}>
            <Text style={styles.stateText}>
              Chưa có kỹ thuật viên nào.
            </Text>
          </View>
        )}

        {/* Data from API */}
        {!loading && !error && therapists.map((therapist) => (
          <Pressable
            key={therapist.id}
            onPress={() => {
              router.push({
                pathname: '/mobile/app/customer/therapists/detail',
                params: {
                  id: String(therapist.id),
                },
              });
            }}
            style={({ pressed }) => [
              styles.therapistCard,
              pressed && { opacity: 0.9 },
            ]}
          >
            {/* Portrait */}
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: therapist.avatar }}
                style={styles.therapistImage}
                resizeMode="cover"
              />

              {!therapist.isAvailable && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    Tạm nghỉ
                  </Text>
                </View>
              )}
            </View>

            {/* Information */}
            <View style={styles.infoContainer}>
              <View style={styles.nameRow}>
                <Text
                  style={styles.therapistName}
                  numberOfLines={1}
                >
                  {therapist.name}
                </Text>
              </View>

              <Text style={styles.availableTime}>
                Sớm nhất 09:00
              </Text>

              <View style={styles.ratingRow}>
                <Text style={styles.star}>★</Text>

                <Text style={styles.rating}>
                  {Number(therapist.rating).toFixed(1)}
                </Text>

                <Text style={styles.reviews}>
                  ({therapist.reviewCount} đánh giá)
                </Text>
              </View>

              <View style={styles.bottomInfo}>
                <View style={styles.distanceRow}>
                  <Text style={styles.locationPin}>◎</Text>
                  <Text style={styles.distance}>
                    {therapist.experience} năm kinh nghiệm
                  </Text>
                </View>

                <Pressable
                  style={[
                    styles.bookButton,
                    !therapist.isAvailable && styles.disabledBookButton,
                  ]}
                  disabled={!therapist.isAvailable}
                  onPress={() => {
                    router.push({
                      pathname: '/mobile/app/customer/therapists/detail',
                      params: {
                        id: String(therapist.id),
                      },
                    });
                  }}
                >
                  <Text style={styles.bookText}>
                    {therapist.isAvailable ? 'Đặt' : 'Bận'}
                  </Text>
                </Pressable>
              </View>
            </View>
          </Pressable>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>     
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },

  backButton: {
    width: 30,
    alignItems: 'center',
  },

  backIcon: {
    fontSize: 37,
    color: COLORS.text,
  },

  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  locationText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },

  chevron: {
    fontSize: 20,
    color: COLORS.secondary,
  },

  searchBox: {
    flex: 1,
    height: 43,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#C8E7FB',
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },

  searchIcon: {
    fontSize: 26,
    color: '#9DB4C7',
  },

  searchInput: {
    flex: 1,
    fontSize: 12,
    paddingHorizontal: 5,
    color: COLORS.text,
  },

  favoriteButton: {
    width: 32,
    alignItems: 'center',
  },

  heartIcon: {
    fontSize: 34,
    color: COLORS.primaryDark,
  },

  filterContainer: {
    height: 66,
    justifyContent: 'center',
  },

  filterContent: {
    paddingHorizontal: 18,
    alignItems: 'center',
    gap: 12,
  },

  filterButton: {
    height: 43,
    paddingHorizontal: 19,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },

  filterText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },

  filterIcon: {
    fontSize: 22,
    color: COLORS.primaryDark,
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 5,
    flexGrow: 1,
  },

  therapistCard: {
    height: 128,
    backgroundColor: COLORS.white,
    borderRadius: 25,
    marginBottom: 16,
    padding: 6,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#9CB8CC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  imageContainer: {
    width: 116,
    height: '100%',
    borderRadius: 19,
    overflow: 'hidden',
    backgroundColor: COLORS.lightBlue,
  },

  therapistImage: {
    width: '100%',
    height: '100%',
  },

  badge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: '#83C6ED',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderTopLeftRadius: 16,
    borderBottomRightRadius: 12,
  },

  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
  },

  infoContainer: {
    flex: 1,
    height: '100%',
    paddingLeft: 14,
    paddingRight: 8,
    justifyContent: 'space-between',
    paddingVertical: 10,
  },

  nameRow: {
    paddingRight: 85,
  },

  therapistName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },

  availableTime: {
    position: 'absolute',
    top: 13,
    right: 8,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primaryDark,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  star: {
    color: COLORS.orange,
    fontSize: 21,
  },

  rating: {
    color: COLORS.orange,
    fontSize: 15,
    fontWeight: '700',
  },

  reviews: {
    color: '#7D8995',
    fontSize: 14,
  },

  bottomInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  locationPin: {
    color: COLORS.primary,
    fontSize: 22,
  },

  distance: {
    color: '#75899A',
    fontSize: 15,
  },

  bookButton: {
    backgroundColor: COLORS.primary,
    minWidth: 72,
    height: 37,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabledBookButton: {
    backgroundColor: '#B9C9D5',
  },

  bookText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },

  stateContainer: {
    flex: 1,
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },

  stateText: {
    color: COLORS.secondary,
    fontSize: 14,
    textAlign: 'center',
  },

  errorText: {
    color: '#D9534F',
    fontSize: 16,
    fontWeight: '700',
  },

  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
  },

  retryText: {
    color: COLORS.white,
    fontWeight: '700',
  },

  bottomNavigation: {
    height: 68,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },

  navIcon: {
    fontSize: 25,
    color: '#8EA5B8',
  },

  navLabel: {
    fontSize: 11,
    color: '#8295A7',
  },
});
