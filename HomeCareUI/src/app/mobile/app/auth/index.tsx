import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { C, S } from '../../components/auth/theme';

export default function AuthChoiceScreen() {
  const router = useRouter();
  const [agreed,setAgreed] = useState(false);
  return <SafeAreaView style={S.screen} edges={['top']}>
    <View style={S.header}>
      <Pressable onPress={() => router.replace('/mobile/app/customer/account')}><Text style={S.close}>×</Text></Pressable>
      <Text style={S.lang}>🇻🇳 VI</Text>
    </View>
    <View style={styles.body}>
      <Text style={styles.logo}>homecare</Text>
      <Pressable style={[styles.provider,styles.google]} onPress={() => Alert.alert('Thông báo','Đăng nhập Google sẽ được tích hợp sau.')}>
        <Text style={styles.googleMark}>G</Text><Text style={styles.providerText}>Tiếp tục với Google</Text>
      </Pressable>
      <Pressable style={[styles.provider,styles.apple]} onPress={() => Alert.alert('Thông báo','Đăng nhập Apple sẽ được tích hợp sau.')}>
        <Text style={styles.appleMark}>●</Text><Text style={[styles.providerText,{color:C.white}]}>Tiếp tục với Apple</Text>
      </Pressable>
      <Pressable style={[styles.provider,styles.phone,!agreed && styles.inactive]} onPress={() => agreed ? router.push('/mobile/app/auth/phone') : Alert.alert('Điều khoản','Vui lòng đồng ý với điều khoản trước.')}>
        <Text style={styles.phoneMark}>▣</Text><Text style={[styles.providerText,{color:C.white}]}>Tiếp tục với số điện thoại</Text>
      </Pressable>
      <Pressable style={styles.consent} onPress={() => setAgreed(v=>!v)} accessibilityRole="checkbox" accessibilityState={{checked:agreed}}>
        <View style={[styles.checkbox,agreed && styles.checked]}><Text style={styles.checkText}>{agreed?'✓':''}</Text></View>
        <Text style={styles.consentText}>Tôi đã đọc và đồng ý với <Text style={styles.link}>Điều khoản và chính sách</Text> của HomeCare</Text>
      </Pressable>
    </View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  body:{flex:1,paddingHorizontal:24,justifyContent:'center',paddingBottom:110},logo:{fontSize:58,fontWeight:'800',letterSpacing:-3,color:C.blue,textAlign:'center',marginBottom:65},
  provider:{height:60,borderRadius:32,flexDirection:'row',alignItems:'center',justifyContent:'center',marginBottom:14,position:'relative'},
  google:{backgroundColor:C.white,borderColor:C.border,borderWidth:1},apple:{backgroundColor:'#172B3C'},phone:{backgroundColor:C.blue},inactive:{opacity:0.65},
  providerText:{fontSize:17,fontWeight:'700',color:C.dark},googleMark:{position:'absolute',left:26,fontSize:25,fontWeight:'800',color:'#4285F4'},
  appleMark:{position:'absolute',left:27,fontSize:25,color:C.white},phoneMark:{position:'absolute',left:27,fontSize:25,color:C.white},
  consent:{flexDirection:'row',alignItems:'flex-start',marginTop:20,gap:12,paddingHorizontal:8},checkbox:{width:24,height:24,borderRadius:6,borderWidth:2,borderColor:C.border,backgroundColor:C.white,alignItems:'center',justifyContent:'center'},checked:{backgroundColor:C.blue,borderColor:C.blue},checkText:{color:C.white,fontWeight:'800'},consentText:{flex:1,color:C.muted,fontSize:14,lineHeight:22},link:{color:C.blue,fontWeight:'700'},
});
