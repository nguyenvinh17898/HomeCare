import { StyleSheet } from 'react-native';
export const C = {
  bg: '#E7F5FF',
  white: '#FFFFFF',
  blue: '#75B9E8',
  dark: '#102B54',
  muted: '#8193AA',
  border: '#D8EBFA',
  disabled: '#E5EAF0',
};
export const S = StyleSheet.create({
  screen:{flex:1,backgroundColor:C.bg},
  header:{height:64,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:24},
  close:{fontSize:34,color:C.dark,fontWeight:'300'},
  lang:{fontSize:16,fontWeight:'700',color:C.dark},
  content:{paddingHorizontal:24,flex:1,justifyContent:'center'},
  brand:{fontSize:42,fontWeight:'400',letterSpacing:-2,color:'#1689CE',marginTop:34,marginBottom:14},
  title:{fontSize:35,fontWeight:'800',color:C.dark,marginBottom:28},
  inputRow:{height:52,borderRadius:14,backgroundColor:'#FFFFFFCC',borderWidth:1,borderColor:C.border,flexDirection:'row',alignItems:'center',paddingHorizontal:16,marginBottom:18},
  country:{fontSize:17,fontWeight:'700',color:C.dark,paddingRight:14,borderRightWidth:1,borderRightColor:C.border,marginRight:14},
  input:{flex:1,fontSize:17,color:C.dark},
  button:{height:52,borderRadius:28,backgroundColor:'#58B5E7',alignItems:'center',justifyContent:'center',marginTop:12},
  buttonDisabled:{backgroundColor:C.disabled},
  buttonText:{fontSize:19,fontWeight:'700',color:C.white},
  buttonTextDisabled:{color:'#A5B4C2'},
  link:{fontSize:15,color:C.blue,fontWeight:'600',textAlign:'right',marginBottom:8},
});
