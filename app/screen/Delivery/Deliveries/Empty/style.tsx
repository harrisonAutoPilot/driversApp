import { StyleSheet } from "react-native";
import {
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    emptyCover: {
        alignItems: 'center',
        justifyContent: 'center',
        width: wp('100%'),
        textAlign: 'center',
        alignSelf:'center',
    },
    emptyImg: {
        width: 70,
        height: 70,
        marginTop:130,
        marginBottom:30,

    },
    emptyTextBg: {
        fontFamily: "Urbanist-Medium",
        fontSize: 26,
        lineHeight: 32,
        color: "#424242",
        letterSpacing: 0.1,
    },
    emptyTextSm: {
        fontFamily: "Urbanist-Medium",
        fontSize: 16,
        lineHeight: 24,
        color: "#757575",
        letterSpacing: 0.1,
        marginTop:10
    },

});

export default styles