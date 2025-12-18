import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  bottomsheet: {
    paddingTop: 10,
    paddingBottom: 34,
    flex: 1
  },
  noDelivery:{
    flex: 1,
    justifyContent: "center",
  },
  iconHolder: {
    width: 86,
    height: 86,
    borderRadius: 48,
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#EEEEEE",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10
  },
  deliveryTextContainer:{
    paddingLeft: 20,
    marginTop: 5,
    flexDirection: "row",
  },
  deliveryText: {
    color: "#616161",
    fontSize: 16,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  deliveryTextView: {
    marginTop: 16
  },
  doubleArrowImg: {
    width: 40,
    height: 40,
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
  deliveryStatusCoverZ: {
    flexDirection: 'row',
    paddingVertical: 5,
    paddingHorizontal: 2,
    marginVertical: 5,
    borderColor: "#fff",
    borderRadius: 20,
  },
  arrowUpImg: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  countCover: {
    borderRadius: 40,
    backgroundColor: '#D32F2F',
    marginLeft: 3,
    alignItems: 'center',
    paddingVertical:2,
    paddingHorizontal: 7
  },
  countText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  bottomSheet2: {
    width: wp('100%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: "#EEEEEE",
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 10 : 10,
  },
  smSpace: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  btnOutline:{
    width:'90%',
    paddingVertical: 10,
    paddingHorizontal: 24,
    backgroundColor: "#fff",
    borderRadius: 100,
    alignItems:'center',
    alignSelf:'center',
    borderWidth: 1,
    borderColor: "#3858CF"
  },
  btnText:{
    fontFamily:"Urbanist-SemiBold",
    fontSize: 14,
    lineHeight: 20,
    color: "#3858CF",
    letterSpacing: 0.1,
    textAlign: "center"
},

});

export default styles;