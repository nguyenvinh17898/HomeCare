import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { S, C } from '../../components/auth/theme';

export default function LoginScreen() {
  const router = useRouter();
  const { phone } = useLocalSearchParams<{phone?:string}>();
  const [password,setPassword] = useState('');
  const [visible,setVisible] = useState(false);
  const valid = password.trim().length > 0;
  const submit = () => {
    if (!phone || !valid) return;
    // UI demo only: replace with POST /api/auth/login before production.
    router.replace('/mobile/app/customer/home');
  };
  return <SafeAreaView style={S.screen} edges={['top']}>
    <View style={S.header}>
      <Pressable onPress={() => router.back()}><Text style={S.close}>×</Text></Pressable>
      <Text style={S.lang}>🇻🇳 VI</Text>
    </View>
    <View style={S.content}>
      <Text style={S.brand}>homecare</Text>
      <Text style={S.title}>Đăng nhập</Text>
      <View style={S.inputRow}>
        <Text style={S.country}>🇻🇳 +84 ▾</Text>
        <Text style={{fontSize:17,color:C.dark}}>{phone ?? ''}</Text>
      </View>
      <Pressable onPress={() => Alert.alert('Thông báo','Chức năng đặt lại mật khẩu sẽ được bổ sung sau.')}>
        <Text style={S.link}>Quên mật khẩu?</Text>
      </Pressable>
      <View style={S.inputRow}>
        <Text style={{fontSize:22,marginRight:14}}>♧</Text>
        <TextInput style={S.input} placeholder="Nhập mật khẩu" placeholderTextColor="#A5B4C2" secureTextEntry={!visible} autoCapitalize="none" value={password} onChangeText={setPassword}/>
        <Pressable onPress={() => setVisible(v=>!v)}><Text style={{color:C.muted,fontSize:15}}>{visible?'Ẩn':'Hiện'}</Text></Pressable>
      </View>
      <Pressable style={[S.button,!valid && S.buttonDisabled]} disabled={!valid} onPress={submit}>
        <Text style={[S.buttonText,!valid && S.buttonTextDisabled]}>Đăng nhập</Text>
      </Pressable>
    </View>
  </SafeAreaView>;
}
