import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { C } from '../../components/auth/theme';

console.log('C:', C.blue);

export default function AccountScreen() {
  const router = useRouter();
  const options = [
    ['文', 'Ngôn ngữ', 'Tiếng Việt'],
    ['◎', 'Quốc gia', '🇻🇳 Việt Nam'],
    ['ⓘ', 'Điều khoản và chính sách', ''],
    ['ⓘ', 'Về chúng tôi', ''],
  ];
  return <SafeAreaView style={styles.screen} edges={['top']}>
    <View style={styles.body}>
      <Text style={styles.title}>Chào mừng đến với HomeCare</Text>
      <Text style={styles.subtitle}>Đăng nhập để dùng đầy đủ tính năng</Text>
      <Pressable style={styles.login} onPress={() => router.push('/mobile/app/auth/login')}>
        <Text style={styles.loginText}>Đăng nhập</Text>
      </Pressable>
      <View style={styles.panel}>
        {options.map(([icon,label,value]) => <View key={label} style={styles.option}>
          <Text style={styles.optionIcon}>{icon}</Text>
          <Text style={styles.optionLabel}>{label}</Text>
          <Text style={styles.optionValue}>{value}  ›</Text>
        </View>)}
      </View>
    </View>
    <View style={styles.tabs}>
      {[['⌂','Khám phá','/mobile/app/customer/home'],['◷','Hoạt động',null],['%','Ưu đãi',null],['♙','Tài khoản',null]].map(([icon,label,path]) =>
        <Pressable key={label} style={styles.tab} onPress={() => path && router.replace(path as '/mobile/app/customer/home')}>
          <Text style={[styles.tabIcon,label==='Tài khoản' && styles.selected]}>{icon}</Text>
          <Text style={[styles.tabLabel,label==='Tài khoản' && styles.selected]}>{label}</Text>
        </Pressable>)}
    </View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:C.bg},body:{flex:1,paddingHorizontal:22,paddingTop:48},
  title:{fontSize:25,fontWeight:'800',color:C.dark},subtitle:{fontSize:16,color:C.muted,marginTop:12},
  login:{backgroundColor:C.blue,borderRadius:32,height:58,alignItems:'center',justifyContent:'center',marginTop:24},
  loginText:{fontSize:20,fontWeight:'700',color:C.white},panel:{backgroundColor:C.white,borderRadius:20,marginTop:48,paddingVertical:10},
  option:{height:66,flexDirection:'row',alignItems:'center',paddingHorizontal:20},optionIcon:{width:40,fontSize:24,color:C.dark},
  optionLabel:{fontSize:16,color:C.dark,flex:1},optionValue:{fontSize:14,color:C.muted},
  tabs:{height:76,flexDirection:'row',backgroundColor:C.white,borderTopColor:C.border,borderTopWidth:1},
  tab:{flex:1,alignItems:'center',justifyContent:'center',gap:3},tabIcon:{fontSize:26,color:C.muted},tabLabel:{fontSize:11,color:C.muted},selected:{color:C.blue,fontWeight:'700'},
});
