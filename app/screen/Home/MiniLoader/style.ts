import {StyleSheet, Platform} from "react-native";

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  body5: {
    backgroundColor: 'rgba(233, 235, 249, 0.8)',
    borderTopRightRadius: 30,
    borderTopLeftRadius:30,
    paddingTop: 30,
    padding:20,
    // height:390,
    width:wp('100%'),
    position:'absolute',
    alignSelf:'center',
    bottom:hp('-5%'),
    //  flexGrow:1,
  },
  fixedSheet: {
    backgroundColor: '#fff',
    height: 305,
    width: wp('100%'),
    position: 'absolute',
    bottom: Platform.OS === 'android' ? hp('-2%') : hp('-1%'),
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    flexDirection: 'column',
    justifyContent: 'space-between',
    zIndex: 9000,
  },
  innerSheet: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: 280
  },
  topSheet: {
    width: wp('100%'),
  },
  bottomSheet: {
    width: wp('100%'),
    backgroundColor: "#EEEEEE",
    flexDirection: 'row',
    height: 80,
    justifyContent: 'space-between',

    padding: 20,
    zIndex: 9000,
    paddingTop: Platform.OS === 'android' ? 10 : 10

  },
  scrollContentContainer: {
    //  height: 300,

    paddingBottom: 1,

  },
  deliveryStateCover: {
    width: wp('90%'),
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  deliveryStateText: {
    color: "#212121",
    fontSize: 16,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 24,
    letterSpacing: 0.1,
    marginBottom: 5,
  },
  timeLineImg: {
    width: wp('90%'),
    height: 20,
    resizeMode: 'contain'
  },
  addressCover: {
    width: wp('90%'),
    height: 80,
    alignSelf: 'center',
    padding: 20,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    marginTop: 5,
    marginBottom: 10,
  },
  storeTitleCover: {
    flexDirection: 'row',
    backgroundColor:"#bfbfbf",
  },
  smLIneCover:{
flexDirection:'row',
marginTop:10
// justifyContent:'space-between',

  },

  smLine1:{
    width:110,
    height:10,
    backgroundColor:"#e6e6e6",
    borderRadius:5,
    alignSelf:'flex-start',
marginLeft:20,
marginTop:20,
  },
  mdLine:{
    width:wp('80%'),
    height:25,
    backgroundColor:"#e6e6e6",
    borderRadius:8,
    alignSelf:'center',
    marginVertical:10,
  },
  storeCaption: {
    color: "#212121",
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 18,
    letterSpacing: 0.1,
    marginLeft: 10,
  },
  storeAddress: {
    color: "#212121",
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 24,
    letterSpacing: 0.1,
    marginLeft: 10,
  },
  storeText: {

  },
  deliveryStatusText: {
    color: '#616161',
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center",
    textTransform: "capitalize"
  },
  deliveryStatusCover: {
    flexDirection: 'row',
  },
  arrowUpImg: {
    width: 18,
    height: 18,
    resizeMode: 'contain'
  },
  countCover: {
    width: 20,
    height: 20,
    borderRadius: 40,
    backgroundColor: '#D32F2F',
    marginLeft: 10,

    alignItems: 'center',
  },
  countText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  btnStyle: {
    width: wp('88%'),
    padding: 15,
    backgroundColor: '#3858CF',
    borderRadius: 50,
    alignSelf: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical:12,
  },


});

export default styles