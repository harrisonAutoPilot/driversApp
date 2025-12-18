import {StyleSheet, Dimensions, Platform} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 19,
    paddingHorizontal:16,
    width: wp('95%'),
    alignSelf: 'center',
     position:"absolute",
    top:Platform.OS === "android" ? hp("-4%") : hp("-5%")
  },
logoutCover:{
// width:50,
// height:50,
alignItems:"center",
justifyContent:"center",
// backgroundColor:"#DFE1F9",
// borderRadius:80,

},
logoImg:{
  width:50,
  height:50,
  resizeMode:"contain"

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
    marginVertical: 15,
  },
  captionText: {
    fontSize: 18,
    fontFamily: 'AnekLatin-SemiBold',
    lineHeight: 20,
    color: '#1B1B1F',
    letterSpacing: 0.1,
  },
  captionTextSm: {
    fontSize: 16,
    fontFamily: 'AnekLatin-Regular',
    lineHeight: 24,
    color: '#5A5D72',
    letterSpacing: 0.1,
    marginTop: 10,
  },
  optionCover:{
    width:"95%",
    flexDirection:"row",
    justifyContent:'space-between',
    alignSelf:"center",
    marginTop:10,
  },
  confirmCover:{
    paddingHorizontal:40,
    paddingVertical:10,
    borderRadius:30,
   backgroundColor:"#3353CB",
   marginVertical:5,
   flexDirection:'row',
   justifyContent:'flex-start',

  },
  confirmCoverGray:{
    paddingHorizontal:40,
    paddingVertical:10,
    borderRadius:30,
   backgroundColor:"#bfbfbf",
   marginVertical:7,
   flexDirection:'row',
   justifyContent:'flex-start'
  },
  cancelCover:{

  },
  cancelText:{
    fontSize: 14,
    fontFamily: 'AnekLatin-SemiBold',
    lineHeight: 20,
    color: '#000',
    letterSpacing: 0.1,
    marginLeft:10
  },
  cancelTextActive:{
    fontSize: 14,
    fontFamily: 'AnekLatin-SemiBold',
    lineHeight: 20,
    color: '#3353CB',
    letterSpacing: 0.1,
    marginLeft:10
  },
  confirmText:{
    fontSize: 14,
    fontFamily: 'AnekLatin-Medium',
    lineHeight: 20,
    color: '#fff',
    letterSpacing: 0.1,
  
  },
  cancelBtn:{
    paddingHorizontal:40,
    paddingVertical:10,
    borderRadius:30,
    borderWidth:1,
    borderColor:"#000",
    marginVertical:5,
    flexDirection:'row',
    justifyContent:'flex-start',
  },
  optionBtn:{
    paddingHorizontal:10,
    paddingVertical:10,
    borderRadius:4,
    borderWidth:1,
    backgroundColor:'#e6e6e6',
    borderColor:"#e6e6e6",
    marginVertical:5,
    flexDirection:'row',
    justifyContent:'flex-start'
  },
  optionBtnActive:{
    paddingHorizontal:10,
    paddingVertical:10,
    borderRadius:4,
    borderWidth:1,
    backgroundColor:'#fff',
    borderColor:"#3353CB",
    marginVertical:5,
    flexDirection:'row',
    justifyContent:'flex-start'
  },
 
 
});

export default styles;
