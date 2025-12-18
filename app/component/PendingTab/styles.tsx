import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  bottomSheet2: {
    width: '100%',
    backgroundColor: "#EEEEEE",
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    position: "absolute",
    bottom: 0,
    paddingBottom: 5,
  },
  doubleArrowImg: {
    width: 40,
    height: 40,
  },
  deliveryStatusTextZ: {
    color: '#616161',
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center",
    textTransform: "capitalize",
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
  arrowCover: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  countCover: {
    borderRadius: 40,
    backgroundColor: '#D32F2F',
    marginLeft: 8,
    justifyContent: "flex-start",
    padding: 4
  },
  countText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  smSpace: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
});

export default styles;