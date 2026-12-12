import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

const blue = '#55B4E8';
const ink = '#102B54';
const border = '#D7EAF7';

export default function OrderScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ service?: string; duration?: string; price?: string; therapist?: string; avatar?: string; rating?: string }>();
  const price = Number(params.price || 0);
  const money = (value: number) => `${value.toLocaleString('vi-VN')} ₫`;

  return <SafeAreaView style={styles.screen} edges={['top']}>
    <View style={styles.header}>
      <Pressable onPress={() => router.back()}><Text style={styles.back}>‹</Text></Pressable>
      <Text style={styles.title}>Thông tin đặt lịch</Text>
      <View style={{ width: 30 }} />
    </View>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Pressable style={styles.addressCard} onPress={() => router.push('/mobile/app/customer/addresses')}>
        <View style={styles.rowBetween}><Text style={styles.sectionLabel}>Địa chỉ của tôi</Text><Text style={styles.chevron}>›</Text></View>
        <View style={[styles.rowBetween, { marginTop: 8 }]}><Text style={styles.bold}>Nguyễn Trung Toàn</Text><Text style={styles.bold}>0902338703</Text></View>
        <Text style={styles.addressText}>36HR+537, An Hải, Chính Hữu, An Hải, Đà Nẵng</Text>
      </Pressable>

      <View style={styles.card}>
        <View style={styles.rowBetween}><Text style={styles.bold}>{params.service || 'Dịch vụ massage'}</Text><Pressable onPress={() => router.back()}><Text style={styles.remove}>×</Text></Pressable></View>
        <Text style={styles.muted}>◷  {params.duration || 60} phút  ·  {money(price)}</Text>
        <View style={[styles.therapistRow, { marginTop: 12 }]}>
          {params.avatar ? <Image source={{ uri: params.avatar }} style={styles.avatar} /> : <View style={styles.avatarPlaceholder}><Text>●</Text></View>}
          <View><Text style={styles.bold}>{params.therapist || 'Kỹ thuật viên'}</Text><Text style={styles.rating}>★ {params.rating || '5.0'}</Text></View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.rowBetween}><Text style={styles.sectionLabel}>Phương thức thanh toán</Text><Pressable onPress={() => {}}><Text style={styles.green}>Xem tất cả</Text></Pressable></View>
        <View style={styles.divider} /><Text style={styles.bold}>ⓢ  Tiền mặt</Text>
      </View>
      <View style={styles.card}>
        <View style={styles.rowBetween}><Text style={styles.sectionLabel}>Mã giảm giá</Text><Pressable onPress={() => {}}><Text style={styles.green}>Chọn ưu đãi</Text></Pressable></View>
        <View style={styles.coupon}><Text style={styles.bold}>Mã ưu đãi</Text><Pressable onPress={() => {}}><Text style={styles.link}>Áp dụng</Text></Pressable></View>
      </View>
      <View style={styles.card}>
        <Text style={styles.sectionLabel}>Chi tiết thanh toán</Text>
        <View style={[styles.rowBetween, { marginTop: 12 }]}><Text>Tạm tính</Text><Text style={styles.bold}>{money(price)}</Text></View>
        <View style={[styles.rowBetween, { marginTop: 10 }]}><Text>Phụ phí ⓘ</Text><Text style={styles.bold}>100.000 ₫</Text></View>
      </View>
      <Text style={styles.terms}>Ấn “Đặt ngay” đồng nghĩa với việc bạn đồng ý tuân theo <Text style={styles.link}>Điều khoản sử dụng</Text></Text>
    </ScrollView>
    <View style={styles.footer}>
      <View style={styles.rowBetween}><Text style={styles.bold}>Tổng: 1 dịch vụ</Text><Text style={styles.total}>{money(price)}</Text></View>
      <Text style={styles.saving}>🎉 Bạn đã tiết kiệm được 100.000 ₫</Text>
      <Pressable style={styles.primaryButton} onPress={() => {}}><Text style={styles.primaryText}>Đặt ngay</Text></Pressable>
    </View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#EAF6FF' }, header: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18 }, back: { color: ink, fontSize: 34 }, title: { color: ink, fontSize: 18, fontWeight: '700' }, content: { padding: 14, gap: 10, paddingBottom: 20 }, card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: border }, addressCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: border }, rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, sectionLabel: { color: '#35485E', fontSize: 14 }, bold: { color: '#15263D', fontSize: 14, fontWeight: '700' }, chevron: { color: ink, fontSize: 25 }, addressText: { color: '#526477', fontSize: 12, marginTop: 5, lineHeight: 18 }, muted: { color: '#75889B', fontSize: 13, marginTop: 8 }, remove: { color: '#7C8B98', fontSize: 23 }, therapistRow: { flexDirection: 'row', alignItems: 'center', gap: 12 }, avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E1F2FC' }, avatarPlaceholder: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E1F2FC', alignItems: 'center', justifyContent: 'center' }, rating: { color: '#F39B00', marginTop: 4, fontWeight: '700' }, green: { color: '#4C7E18', fontSize: 13, fontWeight: '600' }, divider: { height: 1, backgroundColor: '#E8F1F7', marginVertical: 10 }, coupon: { marginTop: 10, backgroundColor: '#EEF8FE', borderRadius: 12, padding: 12, flexDirection: 'row', justifyContent: 'space-between' }, link: { color: '#087BC1', fontWeight: '700' }, terms: { color: '#4D5E70', fontSize: 12, lineHeight: 18, marginTop: 2 }, footer: { padding: 14, paddingBottom: 18, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: border, gap: 8 }, total: { color: '#111D2D', fontSize: 18, fontWeight: '800' }, saving: { color: '#56697B', fontSize: 11 }, primaryButton: { backgroundColor: blue, borderRadius: 25, minHeight: 48, alignItems: 'center', justifyContent: 'center' }, primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' } });
