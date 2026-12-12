import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const addressItems = [
  { name: 'Trung', phone: '0902338703', address: 'Hội An Khu nghỉ dưỡng Boutique Hội An, Hội An Tây, Hội An Khu nghỉ dưỡng Boutique Hội An Tây, Đà Nẵng' },
  { name: 'nathan nguyễn', phone: '0902338703', address: 'W776+QVR, Quảng làng A, Quảng làng A, Điện Bàn Đông, Đà Nẵng' },
  { name: 'Nguyễn Trung Toàn', phone: '0902338703', address: '36HR+537, An Hải, Chính Hữu, An Hải, Đà Nẵng', isDefault: true },
];

export default function AddressesScreen() {
  const router = useRouter();
  return <SafeAreaView style={styles.screen} edges={['top']}>
    <View style={styles.header}><Pressable onPress={() => router.back()}><Text style={styles.back}>‹</Text></Pressable><Text style={styles.title}>Địa chỉ của tôi</Text><View style={{ width: 28 }} /></View>
    <ScrollView contentContainerStyle={styles.list}>
      {addressItems.map((item) => <View key={item.name} style={styles.card}>
        <Text style={styles.pin}>●</Text>
        <View style={styles.details}>
          <View style={styles.line}><Text style={styles.name}>{item.name}</Text><Text style={styles.phone}>{item.phone}</Text><Pressable onPress={() => router.push('/mobile/app/customer/address-edit')}><Text style={styles.edit}>▱</Text></Pressable></View>
          <Text style={styles.address}>{item.address}</Text>
          {item.isDefault && <Text style={styles.default}>Mặc định</Text>}
        </View>
      </View>)}
    </ScrollView>
    <View style={styles.footer}><Pressable style={styles.button} onPress={() => router.push('/mobile/app/customer/address-edit')}><Text style={styles.buttonText}>Thêm địa chỉ</Text></Pressable></View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#EAF6FF' }, header: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18 }, back: { color: '#102B54', fontSize: 34 }, title: { color: '#102B54', fontSize: 18, fontWeight: '700' }, list: { padding: 14, gap: 10 }, card: { flexDirection: 'row', gap: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D7EAF7', borderRadius: 16, padding: 14 }, pin: { color: '#1595D4', fontSize: 19 }, details: { flex: 1 }, line: { flexDirection: 'row', alignItems: 'center', gap: 8 }, name: { color: '#14263D', fontSize: 14, fontWeight: '700', flex: 1 }, phone: { color: '#14263D', fontSize: 12, fontWeight: '600' }, edit: { color: '#168FD0', fontSize: 20, paddingHorizontal: 3 }, address: { color: '#56697B', fontSize: 12, lineHeight: 17, marginTop: 8 }, default: { alignSelf: 'flex-start', marginTop: 8, color: '#FFFFFF', backgroundColor: '#55B4E8', borderRadius: 16, overflow: 'hidden', paddingHorizontal: 10, paddingVertical: 4, fontSize: 11 }, footer: { padding: 14, paddingBottom: 18 }, button: { minHeight: 48, backgroundColor: '#55B4E8', borderRadius: 25, alignItems: 'center', justifyContent: 'center' }, buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' } });
