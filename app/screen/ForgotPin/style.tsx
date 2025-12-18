import { Dimensions, StyleSheet, Platform, StyleProp } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    mainBody: {
        backgroundColor: "#fff",
        height: "100%"
    },
    mainViewBackground: {
        backgroundColor: "#fff",
    },
    subBody: {
        marginTop: 20,
        paddingTop: 20,
        paddingHorizontal: 20,
    },
    logoImgView: {
        marginTop: -20,
        marginBottom: Dimensions.get("window").height / 60,
        alignItems: "center"
    },
    logoImg: {
        width: 70,
        height: 70
    },
    onboardTitle: {
        fontFamily: "Urbanist-SemiBold",
        fontSize: 22,
        lineHeight: 28,
        letterSpacing: 0.2,
        color: "#212121",
        textAlign: "center",
        top: hp('-2%'),

    },
    failedResponseText: {
        color: "#fff",
        fontSize: 12,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 16,
        letterSpacing: 0.2,
        textAlign: "center",
        paddingTop: 3,
    },
    loginImg: {
        height: 800,
        width: "100%"
    },
    btnContainer:{
        marginTop: 50
    }
});

export default styles
