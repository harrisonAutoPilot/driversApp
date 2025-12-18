import {StyleSheet, Platform} from "react-native";

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  rideImg: {
    width: 60,
    height: 60,
    marginTop: 0,
    marginBottom:5,
   
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Urbanist-Regular",
    lineHeight: 28,
    color: "#212121",
    letterSpacing: 0.2,
    fontWeight:"400",
    textAlign: "center",
    
  },
  body5: {
    backgroundColor: '#e6e8ff',
    borderRadius: 25,
    paddingVertical: 25,
    width: wp('92%'),
    alignSelf: 'center',
  },
  imageHolder: {
  
    justifyContent:'flex-start',
    alignItems: "flex-start",
    paddingHorizontal:20
  },

  titleText: {
    fontSize: 24,
    color: '#616161',
    marginTop: 10,
    fontFamily: "Urbanist-Regular",
    letterSpacing: 0.1,
    marginBottom: 5,
    textAlign:'left',
    lineHeight: 24,
    textTransform:'capitalize'
  },
  reasonCover: {
    alignItems: 'center',
    alignSelf:'center',
    paddingHorizontal: 13,
  },
  reasonText: {
    textAlign: 'left',
    fontSize: 16,
    color: '#424242',
    lineHeight:24,
    marginTop: 10,
    fontFamily: "Urbanist-Regular",
    letterSpacing: 0.25,
    fontStyle:'normal',
    marginBottom: 5
  },
  cancelContainer:{
    flexDirection:'row',
    width:"70%",
    justifyContent:'space-between',
    alignSelf:'center',
    alignItems:'center',
    marginTop:20,
  },
  optionCover:{
    width:"70%",
    flexDirection:"row",
    justifyContent:'flex-end',
    alignSelf:"flex-end",
    paddingHorizontal:30,
    marginVertical:10,
  },
  confirmCover:{
    marginLeft:30,
  },
  cancelCover:{

  },
  cancelText:{
    fontSize: 14,
    fontFamily: 'AnekLatin-Medium',
    lineHeight: 20,
    color: '#3353CB',
    letterSpacing: 0.1,
  },
  confirmText:{
    fontSize: 14,
    fontFamily: 'AnekLatin-Medium',
    lineHeight: 20,
    color: '#3353CB',
    letterSpacing: 0.1,
  
  }
});

export default styles