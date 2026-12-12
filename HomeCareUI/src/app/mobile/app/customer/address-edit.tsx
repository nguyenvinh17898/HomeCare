import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function EditAddressScreen() {
  const router = useRouter();
  const [name, setName] = useState('nathan nguyễn');
  const [phone, setPhone] = useState('0902338703');
  const [address, setAddress] = useState('W776+QVR, Quảng làng A, Quảng làng A, Điện Bàn Đông, Đà Nẵng');
  const [note, setNote] = useState('');
  const [isDefault, setIsDefault] = useState(false);
  const save = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên, số điện thoại và địa chỉ.');
      return;
    }
    router.back();
  };

  return <SafeAreaView style={styles.screen} edges={['top']}>
    <View style={styles.header}><Pressable onPress={() => router.back()}><Text style={styles.back}>‹</Text></Pressable><Text style={styles.title}>Sửa địa chỉ</Text><View style={{ width: 28 }} /></View>
    <View style={styles.form}>
      <Text style={styles.label}>Tên khách hàng <Text style={styles.required}>*</Text></Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nhập tên khách hàng" />
      <Text style={styles.label}>Số điện thoại <Text style={styles.required}>*</Text></Text>
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="Nhập số điện thoại" />
      <Text style={styles.label}>Địa chỉ</Text>
      <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Nhập địa chỉ" />
      <Text style={styles.label}>Ghi chú</Text>
      <TextInput style={[styles.input, styles.note]} value={note} onChangeText={setNote} multiline placeholder="Ghi chú số nhà, số tầng, yêu cầu cho kỹ thuật viên" />
      <Pressable style={styles.defaultRow} onPress={() => setIsDefault(!isDefault)}><Text style={styles.defaultLabel}>Đặt làm địa chỉ mặc định</Text><View style={[styles.switch, isDefault && styles.switchOn]}><View style={[styles.switchKnob, isDefault && styles.knobOn]} /></View></Pressable>
    </View>
    <View style={styles.footer}><Pressable style={styles.delete} onPress={() => router.back()}><Text style={styles.deleteText}>Xóa</Text></Pressable><Pressable style={styles.save} onPress={save}><Text style={styles.saveText}>Lưu</Text></Pressable></View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#EAF6FF' }, header: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18 }, back: { color: '#102B54', fontSize: 34 }, title: { color: '#102B54', fontSize: 18, fontWeight: '700' }, form: { padding: 16, gap: 8 }, label: { color: '#16283E', fontSize: 14, fontWeight: '600', marginTop: 8 }, required: { color: '#E95A58' }, input: { minHeight: 48, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D7EAF7', paddingHorizontal: 13, color: '#182A40', fontSize: 14 }, note: { minHeight: 72, paddingTop: 12, textAlignVertical: 'top' }, defaultRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }, defaultLabel: { color: '#16283E', fontSize: 14, fontWeight: '600' }, switch: { width: 48, height: 28, borderRadius: 14, backgroundColor: '#AAB4BA', padding: 3, justifyContent: 'center' }, switchOn: { backgroundColor: '#55B4E8', alignItems: 'flex-end' }, switchKnob: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#FFFFFF' }, knobOn: { alignSelf: 'flex-end' }, footer: { marginTop: 'auto', padding: 14, paddingBottom: 18, flexDirection: 'row', gap: 10 }, delete: { flex: 1, minHeight: 48, borderRadius: 25, borderWidth: 1, borderColor: '#D7EAF7', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }, deleteText: { color: '#167FBD', fontSize: 15, fontWeight: '700' }, save: { flex: 1, minHeight: 48, borderRadius: 25, backgroundColor: '#55B4E8', alignItems: 'center', justifyContent: 'center' }, saveText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' } });
