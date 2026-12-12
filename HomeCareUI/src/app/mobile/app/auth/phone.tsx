import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { S } from '../../components/auth/theme';

export default function PhoneScreen() {
  const router = useRouter();
  const [phone,setPhone] = useState('');
  const normalized = phone.replace(/\s/g,'');
  const valid = /^(0[35789]\d{8}|[35789]\d{8})$/.test(normalized);
  return <SafeAreaView style={S.screen} edges={['top']}>
    <View style={S.header}>
      <Pressable onPress={() => router.back()}><Text style={S.close}>×</Text></Pressable>
      <Text style={S.lang}>🇻🇳 VI</Text>
    </View>
    <View style={S.content}>
      <Text style={S.brand}>homecare</Text>
      <Text style={S.title}>Số điện thoại</Text>
      <View style={S.inputRow}>
        <Text style={S.country}>🇻🇳 +84 ▾</Text>
        <TextInput style={S.input} placeholder="Nhập số điện thoại" placeholderTextColor="#A5B4C2" keyboardType="phone-pad" autoComplete="tel" value={phone} onChangeText={setPhone} maxLength={11}/>
      </View>
      <Pressable style={[S.button,!valid && S.buttonDisabled]} disabled={!valid} onPress={() => router.push({pathname:'/mobile/app/auth/login',params:{phone:normalized}})}>
        <Text style={[S.buttonText,!valid && S.buttonTextDisabled]}>Tiếp tục</Text>
      </Pressable>
    </View>
  </SafeAreaView>;
}
