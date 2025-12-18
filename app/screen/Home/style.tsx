import { Dimensions, StyleSheet, Platform } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    height: Dimensions.get("window").height,
    //  marginTop:25
  },
  map: {
    flex: 1,

  },
   safeArea: {
    flex: 1,
    paddingTop:10,

    // backgroundColor: "#3858CF", // matches StatusBar for smooth look
  },
  body5: {
    backgroundColor: 'rgba(233, 235, 249, 0.8)',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    paddingTop: 30,
    padding: 20,
    width: wp('100%'),
    position: 'absolute',
    alignSelf: 'center',
    bottom: hp('-5%'),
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
  pinImg: {
    width: 40,
    height: 40,
    resizeMode: "contain"
  },
  callout: {
    color: "#212121",
    fontSize: 10,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  actionBtn: {
    width: 70,
    height: 70,
    borderRadius: 100,
    backgroundColor: "#fff",
    elevation: 2,
    position: 'absolute',
    right: wp('3%'),
    top: hp('30%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLogo: {
    width: 70,
    height: 70,
    alignItems: 'center',
  },
  underCover: {

    justifyContent: 'center',
    marginTop: -90,

  },
  inputOuterView: {
    marginHorizontal: 20,
  },
  toastCover: {
    zIndex: 9000,
    width: "100%",
    position: 'absolute',
    top: hp('-10%'),

  },
  calloutStyle: {
    width: 100,
    height: 90,
    borderRadius: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
    marginTop: 30

  },
  underConatiner: {

    bottom: hp('50%')
  },
  responseCover: {
    top: 50,
    position: 'absolute',
    width: "90%",
    alignSelf: 'center',
    zIndex: 900
  },

});

export default styles;