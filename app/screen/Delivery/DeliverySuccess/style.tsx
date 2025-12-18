import { Dimensions, StyleSheet, Platform, StyleProp } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    main: {
        width: wp('100%'),
        height: hp('100%'),
        backgroundColor: "#469D00"
    },
    top: {
        alignSelf: 'center',
        width: wp('80%'),
        alignItems: 'center',
    },
    topCircle: {
        marginTop: -120,
        borderWidth: 5,
        borderColor: '#50b300',
        width: 80,
        height: 80,
        backgroundColor: "#fff",
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center'
    },
    groupImg: {
        width: 170,
        height: 170,
        resizeMode: 'contain'
    },
    frameImg: {
        width: 25,
        height: 25,
        resizeMode: 'contain',

    },

    afterTop: {
        width: wp('80%'),
        padding: 10,
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    topText: {
        color: '#fff',
        fontSize: 30,
        fontFamily: "Urbanist-Regular",
        lineHeight: 40,
        letterSpacing: 0.1,
        textAlign: 'center',
    },
    downText: {
        color: '#fff',
        fontSize: 16,
        fontFamily: "Urbanist-Regular",
        lineHeight: 24,
        letterSpacing: 0.2,
        textAlign: 'center',

    },
    lineCover: {
        width: wp('90%'),
        paddingBottom: 10,
        alignSelf: 'center',
        alignItems: 'center'
    },
    lineImg: {
        width: wp('80%'),
        alignItems: 'center',
        resizeMode: 'contain'
    },
    midContainer: {
        width: wp('80%'),
        alignSelf: 'center',
        borderColor: '#fff',
        borderRadius: 10,
        padding: 20,
        borderWidth: 1,
        borderStyle: Platform.OS === "android" ? "dashed" : "solid",
        backgroundColor: "#398000"
    },

    itemText: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        letterSpacing: 0.1,

    },
    itemTextBg: {
        color: '#fff',
        fontSize: 16,
        fontFamily: "Urbanist-Regular",
        lineHeight: 24,
        letterSpacing: 0.1,

    },
    itemTextMd: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        letterSpacing: 0.1,
        marginTop: 10,
    },
    itemTextMd2: {
        color: '#fff',
        fontSize: 16,
        fontFamily: "Urbanist-Regular",
        lineHeight: 24,
        letterSpacing: 0.1,

    },
    btnText:{
        color: '#212121',
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 24,
        letterSpacing: 0.1,
    },
    btnStyle: {
        backgroundColor: '#fff',
        width: wp('85%'),
        paddingVertical: 15,
        borderRadius: 50,
        alignSelf: 'center',
        alignItems: 'center',
        marginTop:80,
    },
    reportCover:{
    flexDirection:'row',
    alignSelf:'center',
    alignItems:'center',
    padding:20,
    
    },
    reportImg:{
        width:20,
        height:20,
        resizeMode:'contain',
        marginRight:10,
    },
    reportText:{
        color: '#fff',
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 24,
        letterSpacing: 0.1,
    },


});

export default styles
