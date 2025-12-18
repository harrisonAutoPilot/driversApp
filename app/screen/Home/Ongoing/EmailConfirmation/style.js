import {StyleSheet, Dimensions, Platform} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingTop: 1,
    flexDirection:'column',
    justifyContent:'space-between',
    paddingVertical: 30,
    paddingHorizontal: 16,
    width: wp('100%'),
    // height:hp('55%'),
    alignSelf: 'center',
    position: 'absolute',
    top:Platform.OS === "android" ? hp("2%") : hp("-2%")
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('100%'),
    paddingHorizontal: 10,
    paddingVertical: 15,
    alignSelf: 'center',
    borderBottomColor: '#e6e6e6',
    borderBottomWidth: 0,
    marginTop:-15,
  },
  inner: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingVertical: 5,
  },
  storeCaption: {
    fontSize: 14,
    fontFamily: "Urbanist-Regular",
    lineHeight: 20,
    color: 'rgba(27, 27, 31, 1)',
    letterSpacing: 0.1,
  },
  leftCover: {
    marginLeft: 15,
    width: '80%',
  },
  storeCaptionText: {
    fontSize: 14,
    fontFamily: 'Urbanist-Regular',
    lineHeight: 20,
    color: 'rgba(69, 70, 79, 1)',
    letterSpacing: 0.1,
  },
  checkText: {
    fontSize: 18,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 24,
    color: 'rgba(27, 27, 31, 1)',
    letterSpacing: 0.1,
    marginLeft: 15,
    marginTop: -3,
  },
  logoutCover: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: '#DFE1F9',
    borderRadius: 80,
  },
  googleImg: {
    width: 120,
    height: 50,
    resizeMode: 'contain',
  },
  logoutImg:{
    width:50,
    height:50,
    resizeMode:"contain"
  
  },
  backImg:{
    width: 25,
    height: 25,
    marginTop:10,
    marginRight:10,
  
  },
  topInner: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  xCover: {
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
  },
  xImg: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  captionCover: {
    width: '95%',
    alignSelf: 'center',
    alignItems: 'flex-start',
    marginTop: 15,
  },
  captionText: {
    fontSize: 22,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 28,
    color: '#1B1B1F',
    letterSpacing: 0.1,
  },
  captionTextSm: {
    fontSize: 16,
    fontFamily: 'Urbanist-Regular',
    lineHeight: 24,
    color: '#5A5D72',
    letterSpacing: 0.1,
    marginTop: 10,
  },
  optionCover: {
    width: '95%',
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  confirmCover: {
    width: '95%',
    paddingHorizontal: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf:'center',
    paddingVertical: 16,
    borderRadius: 30,
    marginTop:28,
    marginBottom:2,
    backgroundColor: '#3858CF',
    alignItems: 'center',
  },

  cancelText: {
    fontSize: 14,
    fontFamily: 'Urbanist-Medium',
    lineHeight: 20,
    color: '#3353CB',
    letterSpacing: 0.1,
  },
  confirmText: {
    fontSize: 14,
    fontFamily: 'Urbanist-Medium',
    lineHeight: 20,
    color: '#fff',
    letterSpacing: 0.1,
    marginRight: 10,
  },
  cancelBtn: {
    paddingHorizontal: 50,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#3353CB',
  },
  headerText:{
    fontSize: 18,
    fontFamily: 'Urbanist-Medium',
    lineHeight: 20,
    color: '#1B1B1F',
    letterSpacing: 0.1,
  },
  smText:{
    fontSize: 14,
    fontFamily: 'Urbanist-Regular',
    lineHeight: 20,
    color: '#1B1B1F',
    letterSpacing: 0.5,
    marginTop:20,
  },
  smTextBold:{
    fontSize: 14,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 20,
    color: '#1B1B1F',
    letterSpacing: 0.5,
    textTransform:'lowercase',
    marginTop:20,
  },
  middleContainer:{
    flexDirection:'row',
    justifyContent:'flex-start',
    paddingVertical:20,
  },
  iconImg:{
    width:50,
    height:50,
    borderRadius:8,
    resizeMode:'contain',
    marginRight:10,
  },
  appName:{
    fontSize: 16,
    fontFamily: 'Urbanist-Medium',
    lineHeight: 16,
    color: '#1B1B1F',
    letterSpacing: 0.5,
  },
  levelOneFlex:{
    flexDirection:'row',
    justifyContent:'flex-start',
    alignItems:'flex-start'
  },
  levelTwoFlex:{
    flexDirection:'row',
    justifyContent:'center',
   
  },
  rateText:{
    fontSize: 12,
    fontFamily: 'Urbanist-Regular',
    lineHeight: 18,
    color: '#1B1B1F',
    letterSpacing: 0.5,
  },
  starText:{
    marginTop:3.5
  },
  flexContainer:{
    paddingVertical:5,
  },
  // this is where i have the verification style
  // this is where i start the socialHandle styles
socialInputContent:{
  paddingVertical: Platform.OS === "ios" ? 14 : 5,
  paddingHorizontal: 10,
  marginTop: 15,
  borderRadius: 5,
  width: "100%",
  alignSelf: 'center',
  borderWidth:1.2,
  borderColor:'#5A5D72',
},
labelView: {
  position: "absolute",
  top: -10,
  left: 10,
  backgroundColor: "#fff",
  paddingHorizontal: 5,
  zIndex: 2
},
label: {
  fontSize: 12,
  fontFamily: "Urbanist-Regular",
  lineHeight: 16,
  color: "#45464F",
  letterSpacing: 0.2,
},
socialImg:{
  width:30,
  height:30,
  resizeMode:'contain'
},
timerStyle:{

position:'absolute',
right:1,
},
socialInputContentInner:{
  flexDirection:'row',
  justifyContent:'flex-start',
  alignItems:'center'
},
inputStyle:{
  width:'80%',
  fontSize: 16,
  fontFamily: "Urbanist-SemiBold",
  color: "#45464F",
  marginLeft:5,
},
codeContainer:{
flexDirection:'row',
alignSelf:'center',
justifyContent:'center',
alignItems:'center'
},
codeNarration:{
  fontSize: 14,
  fontFamily: "Urbanist-Regular",
  lineHeight: 16,
  color: "#45464F",
  letterSpacing: 0.2,
  textAlign:'center'
},
codePin:{
  fontSize: 16,
  fontFamily: "Urbanist-SemiBold",
  lineHeight: 20,
  color: "#45464F",
  letterSpacing: 0.2,
},
nameContainer:{
  flexDirection:'row',
  justifyContent:"flex-start",
  alignItems:'flex-start',
  paddingLeft:5,
},
logoutCover:{
width:50,
height:50,
alignItems:"center",
justifyContent:"center",
backgroundColor:"#DFE1F9",
borderRadius:80,

},
appName:{
fontSize: 22,
fontFamily: 'Urbanist-SemiBold',
lineHeight: 28,
color: '#1B1B1F',
letterSpacing: 0.1,
paddingTop:15,
marginLeft:10
},
appNameColor:{
fontSize: 22,
fontFamily: 'Urbanist-Regular',
lineHeight: 28,
color: '#9999ff',
letterSpacing: 0.1,
paddingTop:15,

},
errView:{
  paddingVertical: 20,
  paddingHorizontal: 16,
  width:'90%',
  // backgroundColor: "#BA1A1A",
  backgroundColor:'#f5f5f5',
  position:'absolute',
  zIndex:900,
  marginHorizontal: 16,
  borderLeftWidth:8,
  borderLeftColor:'#BA1A1A',
  borderRadius: 4,
  shadowColor: 'rgba(0, 0, 0, 0.1)',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.9,
  shadowRadius: 2,
  alignSelf:'center',
  elevation: 2,
  flexDirection: "row",
  alignItems: "center",
  marginTop: 20
},
errText:{
  fontSize: 14,
  fontFamily: "Urbanist-Regular",
  letterSpacing: 0.25,
  marginLeft: 13,
  color: "#BA1A1A"
},

});

export default styles;
