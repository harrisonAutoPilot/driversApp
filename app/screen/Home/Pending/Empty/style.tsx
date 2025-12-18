import { Dimensions, StyleSheet, Platform, StyleProp } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    container: {
        // backgroundColor :'#DCDCDC', 
    },

    emptyCover: {
      
        alignItems: 'center',
        justifyContent: 'center',
    height:"100%",
        width: wp('100%'),
        textAlign: 'center',
        alignSelf:'center',
    },
    emptyImg: {
        width: 70,
        height: 70,
        marginTop:-80,
        marginBottom:30,

    },
    emptyTextBg: {
        fontFamily: "Urbanist-Medium",
        fontSize: 22,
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