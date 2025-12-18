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
    backgroundColor: 'rgba(233, 235, 249, 1)',
    borderRadius: 10,
    // paddingTop: 20,
    width:wp('100%'),
    alignSelf:'center',
    height:hp('95%'),
    padding:5,
    paddingBottom:20,
  },
  imageHolder: {
    alignSelf:'center',
    alignItems: "center",
    justifyContent:'center',
  },

  titleText: {
    fontSize: 16,
    color: '#3858CF',
    marginTop: 10,
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,
    marginBottom: 5,
    lineHeight: 24,
    textTransform:'uppercase'
  },
  reasonCover: {
    alignItems: 'center',
    alignSelf:'center',
    paddingHorizontal: 13,
  },
  reasonText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#424242',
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
    position:'absolute',
    bottom:20,
  },
  cancelBtn:{
    padding:15,
    borderWidth:1,
    borderColor:"#3858CF",
    borderRadius:50,
    paddingHorizontal:35,
    width:wp('88%'),
    alignSelf:'center',
    position:'absolute',
    bottom:20,
  

  },
  cancelText:{
      color: '#3858CF',
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center"
  }
});

export default styles