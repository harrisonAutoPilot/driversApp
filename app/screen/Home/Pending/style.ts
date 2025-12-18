import { StyleSheet } from "react-native";

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  body5: {
    backgroundColor: '#fff',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 20,
    padding: 20,
    paddingBottom: 1,
    paddingTop: 0,
    width: wp('100%'),
    alignSelf: 'center',
    flex: 1,
  },
  padImg: {
    width: 40,
    height: 40,
    marginTop: 5,
    marginBottom: 20,

  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Urbanist-Regular",
    lineHeight: 28,
    color: "#212121",
    letterSpacing: 0.2,
    textAlign: "center",
  },

  imageHolder: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    marginTop: -12,
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  addStoreBottomSheet: {
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    overflow: "hidden",
    backgroundColor: 'red'
  },
  titleText: {
    fontSize: 16,
    color: '#212121',
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,
    marginBottom: 5,
    lineHeight: 24,
    marginRight: 10,
  },
  countCover: {
    width: 20,
    height: 20,
    borderRadius: 60,
    backgroundColor: '#D32F2F',
    alignItems: 'center',
    alignSelf: "center",
    justifyContent: "center",
    zIndex: 50

  },
  countText: {
    fontSize: 10,
    color: '#fff',
    lineHeight: 16,
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,
    alignItems: 'center',
  },
  listCover: {
    width: wp('100%'),
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F5F5F5',
    alignSelf: 'center',
    marginBottom: 10,
  },
  loadImg: {
    width: 45,
    height: 45,
    resizeMode: 'contain'
  },
  listContainer: {
    paddingTop: 20,
    width: wp('100%'),
    alignSelf: 'center',

  },
  viewText: {
    fontSize: 14,
    color: '#3858CF',
    lineHeight: 20,
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,
    paddingTop: 20,
  },
  orderNumber: {
    fontSize: 16,
    color: '#616161',
    lineHeight: 24,
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,

  },
  orderAddress: {
    fontSize: 14,
    color: '#212121',
    lineHeight: 20,
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,
  },
  orderCover: {
    width: 240,
  },
  barStyle: {
    width: 50,
    height: 5,
    backgroundColor: '#bfbfbf',
    alignSelf: 'center',
    marginTop: -25,
    marginBottom: 20,
    borderRadius: 20,
  },
  scrollStyle: {
    // paddingBottom: 20,
  },

  // this is for the loader
  imgLine: {
    width: 40,
    height: 40,
    borderRadius: 6,
    backgroundColor: "#bfbfbf"
  },

  tnLine: {
    width: 40,
    height: 10,
    borderRadius: 10,
    backgroundColor: "#e6e6e6"
  },
  smLine: {
    width: 80,
    height: 10,
    borderRadius: 10,
    backgroundColor: "#e6e6e6",
    marginBottom: 10,
  },
  mdLine: {
    width: 160,
    height: 15,
    borderRadius: 10,
    backgroundColor: "#e6e6e6"
  },
  orderCoverP: {
    paddingVertical: 1,
    width: 180,
    marginLeft: -50
  },
  bottomSheet: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center"
  },
  header: {
    fontSize: 20,
    color: '#212121',
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,
    marginBottom: 5,
    lineHeight: 24,
    marginRight: 10,
  },
  subheader: {
    fontSize: 16,
    color: '#8F8F8F',
    fontFamily: "Urbanist-SemiBold",
    letterSpacing: 0.1,
    lineHeight: 24,
    marginRight: 10,
  },
  carIcon: {
    backgroundColor: "#F5F5F5",
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15
  },
  carIconImg: {
    width: 32,
    height: 32
  },
  btnOutline: {
    width: '90%',
    paddingVertical: 10,
    paddingHorizontal: 24,
    backgroundColor: "#fff",
    borderRadius: 100,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: "#3858CF"
  },
  btnText: {
    fontFamily: "Urbanist-SemiBold",
    fontSize: 14,
    lineHeight: 20,
    color: "#3858CF",
    letterSpacing: 0.1,
    textAlign: "center"
  },
  deliveryTextView: {
    marginTop: 16
  },

});

export default styles