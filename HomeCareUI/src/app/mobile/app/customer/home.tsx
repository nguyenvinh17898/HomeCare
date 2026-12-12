
import React from 'react';
import { router } from 'expo-router';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Pressable,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from '../../components/common/BottomNav';

const COLORS = {
  primary: '#75B9E8',
  primaryDark: '#286A9F',
  background: '#EAF6FF',
  white: '#FFFFFF',
  text: '#183B59',
  secondary: '#6E8BA5',
  border: '#E6F1F9',
};

const services = [
  {
    id: '1',
    title: 'Sức khỏe tại nhà',
    description: 'Massage chân, Massage cổ\nvai gáy, Lấy ráy tai',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1000',
  },
  {
    id: '2',
    title: 'Làm đẹp tại nhà',
    description: 'Nails, Wax, Tẩy tế bào chết',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1000',
  },
  {
    id: '3',
    title: 'Chuỗi spa tắm, gội siêu sạch 39k',
    description: 'Gội đầu, Chăm sóc da,\nTriệt lông laser',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1000',
  },
];

const navigation = [
  { label: 'Khám phá', icon: '⌂', active: true },
  { label: 'Hoạt động', icon: '◷', active: false },
  { label: 'Ưu đãi', icon: '％', active: false },
  { label: 'Tài khoản', icon: '♙', active: false },
];

export default function HomeScreen() {
  return (

    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>V</Text>
          </View>

          <View style={styles.locationInfo}>
            <Text style={styles.location}>Đà Nẵng</Text>
            <Text style={styles.chevron}>⌄</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable style={styles.headerButton}>
            <Text style={styles.headerIcon}>♧</Text>
            <View style={styles.notificationDot} />
          </Pressable>

          <Pressable style={styles.headerButton}>
            <Text style={styles.chatIcon}>◉</Text>
          </Pressable>
        </View>
      </View>

      {/* Main content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Service banners */}
        {services.map((service) => (
          <Pressable
            key={service.id}
            onPress={() => {
              if (service.id === '1') {
                router.push('/mobile/app/customer/therapists');
              }
            }}
            style={({ pressed }) => [
              styles.serviceCard,
              pressed && { opacity: 0.9 },
            ]}
          >
            <ImageBackground
              source={{ uri: service.image }}
              style={styles.bannerImage}
              imageStyle={styles.bannerImageRadius}
              resizeMode="cover"
            >
              <View style={styles.overlay} />

              <View style={styles.bannerContent}>
                <Text style={styles.bannerTitle}>
                  {service.title}
                </Text>

                <Text style={styles.bannerDescription}>
                  {service.description}
                </Text>

                <View style={styles.arrowButton}>
                  <Text style={styles.arrowText}>→</Text>
                </View>
              </View>
            </ImageBackground>
          </Pressable>
        ))}

        {/* Support button */}
        <Pressable style={styles.supportButton}>
          <Text style={styles.supportIcon}>◉</Text>
          <Text style={styles.supportText}>Hỗ trợ</Text>
        </Pressable>

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Bottom navigation */}
      {/* <View style={styles.bottomNavigation}>
        {navigation.map((item) => (
          <Pressable
            key={item.label}
            style={styles.navItem}
          >
            <Text
              style={[
                styles.navIcon,
                item.active && styles.navActive,
              ]}
            >
              {item.icon}
            </Text>

            <Text
              style={[
                styles.navLabel,
                item.active && styles.navActive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View> */}
      <BottomNav activeTab="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    height: 112,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#DCEFFA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.primaryDark,
  },

  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },

  location: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },

  chevron: {
    fontSize: 23,
    color: COLORS.secondary,
    marginLeft: 8,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  headerButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  headerIcon: {
    fontSize: 29,
    color: COLORS.text,
  },

  chatIcon: {
    fontSize: 27,
    color: COLORS.text,
  },

  notificationDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#F36F7B',
  },

  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 16,
  },

  serviceCard: {
    height: 205,
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#C5E5FA',
  },

  bannerImage: {
    flex: 1,
    justifyContent: 'center',
  },

  bannerImageRadius: {
    borderRadius: 26,
  },

  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(30, 103, 160, 0.20)',
  },

  bannerContent: {
    paddingHorizontal: 28,
    paddingVertical: 20,
    width: '78%',
    flex: 1,
    justifyContent: 'center',
  },

  bannerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.white,
    lineHeight: 31,
    marginBottom: 12,
  },

  bannerDescription: {
    fontSize: 19,
    lineHeight: 27,
    color: COLORS.white,
    fontWeight: '500',
  },

  arrowButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.30)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  arrowText: {
    fontSize: 31,
    color: COLORS.white,
    lineHeight: 35,
  },

  supportButton: {
    position: 'absolute',
    right: 20,
    bottom: 14,
    backgroundColor: '#5F9D79',
    borderRadius: 25,
    paddingHorizontal: 14,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  supportIcon: {
    color: COLORS.white,
    fontSize: 20,
  },

  supportText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },

  bottomNavigation: {
    height: 76,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  navIcon: {
    fontSize: 27,
    color: '#8799A9',
  },

  navLabel: {
    fontSize: 12,
    color: '#718398',
  },

  navActive: {
    color: COLORS.primaryDark,
    fontWeight: '700',
  },
});
