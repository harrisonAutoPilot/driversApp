import {  StyleSheet, Platform} from "react-native";

const styles = StyleSheet.create({

    inputPinHolder: {
        marginTop: 2,
    },
    inputErrHolder: {
        borderColor: "red"
    },
    inputErrView:{
        marginVertical: 5
    },
    inputErrText:{
        color: "red",
        fontSize: 12,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 16,
        letterSpacing: 0.2,
    },
    labelView: {
        position: "absolute",
        top: -7,
        left: 10,
        backgroundColor: "#fff",
        paddingHorizontal: 5,
        zIndex: 2
    },
    label: {
        fontSize: 12,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 16,
        color: "#424242",
        letterSpacing: 0.2,
        textTransform: "uppercase"
    },
    label2: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#424242",
        letterSpacing: 0.2,
    },
    pinLabel: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#424242",
        letterSpacing: 0.2,
        width: "70%"
    },
    inputHolder: {
        borderWidth: 1,
        borderColor: "#424242",
        paddingVertical: Platform.OS === "ios" ? 20 : 5,
        paddingHorizontal: 10,
        marginTop: 15,
        borderRadius: 5,
        width: "100%"
    },
    showTextPin: {
        color: "#616161",
        fontSize: 11,
        marginTop: Platform.OS === "android" ? 16 : 5,
        fontFamily: "Urbanist-Regular",
        lineHeight: 16,
        letterSpacing: 0.2,
    },  
    pinInputView: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        flexWrap: "wrap"
    },
   

});

export default styles
