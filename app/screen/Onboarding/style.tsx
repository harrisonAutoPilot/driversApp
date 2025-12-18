import { Dimensions, StyleSheet, Platform, StyleProp } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    driverImg: {
        width: wp('100%'),
        height: hp('100%'),
        position: "absolute"
    },
    mainContainer: {
        height: "100%",
        flexGrow: 1,
    },
    logoCover: {
        position: 'absolute',
        width: 100,
        height: 100,
        margin: 40,
        marginLeft: 25,
        alignItems: 'center',
        textAlign: 'center'
    },
    logoImg: {
        width: 80,
        height: 70,
        resizeMode: 'contain'
    },
    driverText: {
        color: '#fff',
        fontSize: 22,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 28,
        fontWeight: "600",
        letterSpacing: 0.2,
        justifyContent: 'flex-start',
        textAlign: 'center',
        marginTop: -5,

    },
    bottomCard: {
        width: wp('100%'),
        height: 220,
        position: 'absolute',
        backgroundColor: '#fff',
        bottom: hp('0%'),
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        justifyContent: 'center',
        opacity: 0.8,
    },
    absolute: {

        left: 0,
        bottom: 0,
        right: 0,
    },
    btnContainer: {
        marginTop: 20,
        zIndex: 900,
    },


    //   THIS IS WHERE THE LOGIN FORM AND MODAL DESIGN STARTS
    keyboardActive: {
        marginTop: 20
    },

    topCationCover: {
        width: wp('100%'),
        paddingHorizontal: 30,
        paddingTop: 25,
        marginBottom: Dimensions.get("window").height / 50,
    },
    captionBg: {
        color: '#212121',
        fontSize: 28,
        fontFamily: "Urbanist-Medium",
        lineHeight: 40,
        fontWeight: "400",
        letterSpacing: 0.25,
        justifyContent: 'flex-start',


    },
    captionSm: {
        color: '#616161',
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        letterSpacing: 0.25,
        justifyContent: 'flex-start',

    },
    inputCover: {
        width: wp('100%'),
        padding: 30,
        paddingTop: 10,
        backgroundColor: '#fff',
        flex: 1
    },
    inputPinCover: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    changeCover: {
        width: 50,
        position: 'absolute',
        right: 2,
        marginTop: 5,
    },
    pinView: {
        justifyContent: "flex-end",

    },

    inputPinHolder: {
        marginTop: 2,
    },
    labelView: {
        position: "absolute",
        top: -7,
        left: 10,
        backgroundColor: "#fff",
        paddingHorizontal: 5,
        zIndex: 2
    },
    pinInputView: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        flexWrap: "wrap",
        alignItems:"center"
    },
    pinTextField:{
        width:"85%"
    },
    scrollStyle: {
        height: Dimensions.get("screen").height / 2.5,

    },
    forgotPswdView: {
        marginTop: Dimensions.get("window").height / 30,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center"
    },
    forgotPswTitle: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.1,
        textAlign: "center",
        textTransform: "uppercase",
        marginLeft: 10
    },
    btnView:{
        marginTop: 24
    }
});

export default styles
