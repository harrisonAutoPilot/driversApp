import { StyleSheet, Platform } from "react-native";

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';



const styles = StyleSheet.create({
  bottomsheet: {
    // position: "absolute",
    // bottom: 0,
    backgroundColor: "#fff",
    // left: 0,
    // right: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    justifyContent: "center",
    paddingTop: 10,
    paddingBottom: 24,
    // maxHeight: "70%",
    // flex: 1,
    height: "80%"
  },
  body5: {
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    width: wp('100%'),
    alignSelf: 'center',
  },
  addStoreBottomSheet: {
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    backgroundColor: "#fff",
    top: 90,
    borderBottomColor: "red",
    borderBottomWidth: 1,
  },
  innerSheet: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  topSheet: {
    width: wp('100%'),
  },
  bottomSheet: {
    width: wp('100%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: "#EEEEEE",
    padding: 10,
    paddingVertical: 5,
  },
  bottomShit: {
    width: wp('100%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: "red",
    padding: 10,
    paddingTop: Platform.OS === 'android' ? 10 : 10
  },
  scrollContentContainer: {
    paddingBottom: 1,
  },
  deliveryStateCover: {
    width: '100%',
    paddingVertical: 14,
    alignSelf: "center",
    backgroundColor: "rgba(56, 88, 207, 0.1)",
    paddingHorizontal: 16
  },
  deliveryStateText: {
    color: "rgba(56, 88, 207, 1)",
    fontSize: 18,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center",
    textTransform: "uppercase"
  },
  timeLineImg: {
    width: "100%",
    height: 20,
    resizeMode: 'contain'
  },
  addressCover: {
    width: wp('90%'),
    alignSelf: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginTop: 2,
    marginBottom: 5,
  },
  arrowCover: {
    flexDirection: 'row',
    paddingRight: 5,
  },
  storeTitleCover: {
    paddingHorizontal: 5,
  },
  storeCaption: {
    color: "#616161",
    fontSize: 12,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    marginLeft: 10,
  },
  storeAddress: {
    color: "#212121",
    fontSize: 14,
    fontFamily: "Urbanist-Regular",
    lineHeight: 20,
    letterSpacing: 0.1,
    textTransform: 'capitalize',
  },
  storeAddress1: {
    color: "#616161",
    fontSize: 12,
    fontFamily: "Urbanist-Medium",
    lineHeight: 28,
    letterSpacing: 0.1,
    textTransform: 'capitalize',
  },
  storeText: {
    width: wp("100%"),
    flexDirection: 'row',
  },
  storeDetailCover: {
    width: 260,
  },
  arrowUpImg: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  countCover: {
    width: 20,
    height: 20,
    borderRadius: 40,
    backgroundColor: '#D32F2F',
    marginLeft: 10,
    alignItems: 'center',
    marginTop: -10,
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
    paddingVertical: 12,
    marginTop: 10,
  },
  //  this is for the mid
  mdCover: {
    width: wp('90%'),
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: "space-between",
  },
  mdCover2: {
    marginBottom: 15,
    marginTop: 10
  },
  mdLeft: {
    width: wp('44%'),
    height: 60,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 6,
  },
  mdRight: {
    width: wp('44%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 60,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 6,
    paddingRight: 10,
  },
  idCaption: {
    color: "#616161",
    fontSize: 12,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    marginLeft: 10,
  },
  idText: {
    color: "#212121",
    fontSize: 14,
    fontFamily: "Urbanist-Medium",
    lineHeight: 28,
    letterSpacing: 0.1,
    marginLeft: 10,
  },
  imgCover: {
    width: 25,
    height: 25,
    borderWidth: 0,
    borderColor: '#bfbfbf',
    borderRadius: 50,
    marginRight: 30
  },
  smImg: {
    width: 18,
    height: 18,
    borderRadius: 50,

  },
  smPhoneImg: {
    width: 12,
    height: 12,
    marginTop: -10,
    marginLeft: 15,
  },
  midCover: {
    // width:wp('61%'),
    alignSelf: 'flex-start',
    flexDirection: 'row',
    justifyContent: "space-between",
    padding: 20,

  },
  callBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: "#f5f5f5",
    marginRight: 10,
  },
  midInnerCover: {
    flexDirection: "row",
    justifyContent: 'space-between',
    marginRight: 24,
  },
  callImg: {
    width: 22,
    height: 22,
    resizeMode: 'contain'
  },
  callImg1: {
    width: 20,
    height: 20,
    resizeMode: 'contain'
  },

  arrowConatiner: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: wp('80%'),
    borderRadius: 50,
    backgroundColor: '#3858CF',
    padding: 10,

  },
  callText: {
    color: "#212121",
    fontSize: 14,
    fontFamily: "Urbanist-Medium",
    lineHeight: 28,
    letterSpacing: 0.1,
  },
  deliveryStatusText: {
    color: '#616161',
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center",
    textTransform: "uppercase"
  },
  deliveryStatusTextZ: {
    color: '#616161',
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center",
    textTransform: "capitalize",
    marginTop: -10,
  },
  deliveryStatusCover: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginVertical: 5,
    borderColor: "#fff",
    borderRadius: 20,

  },
  deliveryStatusCoverZ: {
    flexDirection: 'row',
    paddingVertical: 5,
    paddingHorizontal: 2,
    marginVertical: 5,
    borderColor: "#fff",
    borderRadius: 20,

  },
  deliveryStatusCover1: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 25,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 20,
    backgroundColor: '#3858CF',
    opacity: 0.6
  },
  deliveryStatusText1: {
    color: '#fff',
    fontSize: 12,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center",

  },
  bottomSheet2: {
    width: wp('100%'),
    borderTopWidth: 1,
    borderColor: "#EEEEEE",
    alignItems: 'center',
    paddingVertical: 5,
    padding: 10,
    paddingBottom: 0,

  },
  smSpace: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'

  },
  under: {
    top: hp('50%'),
  },
  midInnerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 30,
  },
  downArrowCover: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    elevation: 0,
    // backgroundColor:"#f5f5f5",
    borderRadius: 6,
  },
  handleStyle: {
    backgroundColor: "#BDBDBD",
    width: 48,
  },
  arrowImg: {
    width: 14,
    height: 14,
    resizeMode: 'contain'
  },
  scrollStyle: {
    paddingBottom: 25,
  },
  StatContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  disCover: {
    width: wp("40%"),
    paddin: 10,
    backgroundColor: "#fff",
    borderWidth: 0,
    borderColor: "#fff",
    alignItems: 'center',
    borderRadius: 6,
  },
  contentCover: {
    marginVertical: 5,
  },
  listView: {
    borderRadius: 4,
    backgroundColor: '#F5F5F5',
    paddingVertical: 15,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  listText: {
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    color: "#00319D",
    letterSpacing: 0.1,
    opacity: 0.6,
    textTransform: "capitalize"
},

});

export default styles