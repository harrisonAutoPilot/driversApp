import { Dimensions, StyleSheet, Platform, StyleProp } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({

    headerBody: {
        width: wp('100%'),
        padding: 5,
        backgroundColor: "#ffffff",
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        borderColor: "#EEEEEE",
        height: 50,
        paddingLeft: 19,
        marginTop: -1,
    },

    headerText: {
        fontSize: 18,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#212121",
        letterSpacing: 0.2,
        textAlign: "left"
    },
    miniSubHeaderText: {

    },
    mainBody: {
        paddingHorizontal: 20,
        // flex: 1,
    },
    deliveryBody: {
        width: wp('100%'),
        alignSelf: 'center',
        alignItems: 'center',
    },
    view: {
        height: "100%",
        backgroundColor: "#ffffff",
    },
    subHeader: {
        borderRadius: 0,
        borderColor: "#3858CF",
        borderWidth: 0,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: '#E9EBF9',
        paddingVertical: 10,

    },
    activeSubHeader: {
        backgroundColor: "#3858CF",
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 20,
        width: "30%",
        margin: 5,

    },
    iconSpace: {
        marginRight: 5,
        paddingTop: 2,
    },
    inActiveSubHeader: {
        backgroundColor: "transparent",
        borderRadius: 20,
        width: "30%",
        margin: 5,
    },
    activeSubHeaderText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#fff",
        letterSpacing: 0.1,
        textAlign: "center",

    },
    inActiveSubHeaderText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#616161",
        letterSpacing: 0.1,
        textAlign: "center",

    },
    miniSubHeader: {
        paddingVertical: 6,
    },

    container: {
        width: wp('100%'),
        flex: 1,
        alignItems: 'center',
        textAlign: 'center',

    },
    detailContainer: {
        width: wp('100%'),
        alignSelf: 'center',
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: 'space-between',
        padding: 20,
        paddingTop: 25,
        paddingBottom: 25,
        backgroundColor: "#FAFAFA",
        borderBottomWidth: 1,
        borderColor: '#eeeeee'
    },
    statusText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#469D00",
        letterSpacing: 0.1,
        textAlign: "center",
        textTransform: 'capitalize'
    },
    statusText1: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#D32F2F",
        letterSpacing: 0.1,
        textAlign: "center",
        textTransform: 'capitalize'
    },
    leftCover: {

    },
    rightCover: {
        paddingHorizontal: 15,
        width: 100,
        height: 35,
        borderRadius: 30,
        backgroundColor: '#E3F6CF',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    rightCover1: {
        paddingHorizontal: 15,
        // width: 100,
        height: 35,
        borderRadius: 30,
        backgroundColor: 'rgba(211, 47, 47, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    rightCoverCompleted:{
        paddingHorizontal: 15,
        // width: 100,
        height: 35,
        borderRadius: 30,
        backgroundColor: 'green',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
rightCoverCollected:{
        paddingHorizontal: 15,
        height: 35,
        borderRadius: 30,
        backgroundColor: '#FFB536',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
rightCoverWarehouse:{
 paddingHorizontal: 15,
        height: 35,
        borderRadius: 30,
        backgroundColor: '#96ACFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
},
 statusTextCollected: {
        fontSize: 12,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#000",
        letterSpacing: 0.1,
        textAlign: "center",
        textTransform: 'capitalize'
    },
 statusTextCompleted: {
        fontSize: 12,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#000",
        letterSpacing: 0.1,
        textAlign: "center",
        textTransform: 'capitalize'
    },
    rightCover2: {
        paddingHorizontal: 15,
        width: 100,
        height: 35,
        borderRadius: 30,
        backgroundColor: '#E3F6CF',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    orderTitle: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#3858CF",
        letterSpacing: 0.1,
        marginBottom: 10,
    },
    orderTitleText: {
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        color: "#616161",
        letterSpacing: 0.1,
    },
    upCover: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },

    deliveryTitle: {
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    dateText: {
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        color: "#9E9E9E",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    deliveryTextDetails: {
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#3858CF",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    itemContainer: {
        width: wp('95%'),
        alignSelf: 'center',
        justifyContent: 'space-between',
        borderRadius: 10,
        marginTop: 5,
        padding: 10,
        paddingLeft: 5,
        flexDirection: 'row',

    },
    numberCover: {
        paddingTop:2,
        marginRight:10,
    },
    midCover: {
        width:wp('65%'),
    },
    midCoverNew: {
        width:wp('40%'),
        paddingLeft:11,
    },
    qtyCover: {
        width:wp('30%'),
        alignItems:"flex-end",
        paddingTop:5,
        paddingRight:30,
        // backgroundColor:'red'
    },
    qtyCoverNew: {
        width:wp('55%'),
        alignItems:"flex-end",
        paddingTop:5,
        paddingRight:20,
        // backgroundColor:'red'
    },
    numberText: {
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        color: "#424242",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    midText: {
        fontSize: 16,
        fontFamily: "Urbanist-Regular",
        lineHeight: 24,
        color: "#424242",
        letterSpacing: 0.3,
        textAlign: "left",
        marginBottom: 7,
        textTransform:'capitalize'
    },
    midText1: {
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#424242",
        letterSpacing: 0.3,
        textAlign: "left",
        marginBottom: 7,
    },
    priceText: {
        fontSize: 16,
        fontFamily: "Urbanist-Medium",
        lineHeight: 24,
        color: "#469D00",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    priceText1: {
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#469D00",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    priceText2: {
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#9E9E9E",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    qtText: {
        fontSize: 12,
        fontFamily: "Urbanist-Medium",
        lineHeight: 16,
        color: "#757575",
        letterSpacing: 0.1,
        textAlign: "left",
    },
btnContainer:{
    width:wp('100%'),
    paddingVertical:20,
    paddingTop:30,
    borderTopWidth:1,
    borderColor: '#f5f6f7',
},
  submit: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderWidth:1,
    borderColor: "#3858CF",
    borderRadius: 100,
    width: "90%",
    alignSelf:'center',
},
  btnViewText: {
    color: '#3858CF',
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center"
},
});

export default styles