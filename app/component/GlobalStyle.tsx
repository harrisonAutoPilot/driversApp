import { Dimensions, StyleSheet, Platform} from "react-native";

const globalStyles = StyleSheet.create({
    errMainView: {
        backgroundColor: "#FF0038",
        borderRadius: 8,
        paddingVertical: 15,
        paddingHorizontal: 10,
        width: "90%",
        alignSelf: "center",
        elevation: 4,
        zIndex: 1
    },
    failedResponseText: {
        color: "#fff",
        fontSize: 12,
        fontFamily: "Urbanist-Regular",
        lineHeight: 16,
        letterSpacing: 0.2,
        fontWeight: "700",
        textAlign: "center",
        paddingTop: 3,
    },
    successMainView:{
        backgroundColor: "rgba(67, 160, 71, 1)",
        borderRadius: 8,
        paddingVertical: 18,
        flexDirection: "row",
        paddingHorizontal: 15,
        alignItems: "center",
    },
    successMsgIcon:{
        width: 22,
        height: 22,
        borderRadius: 20,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 20
    },
    successInnerView:{
        width: 1,
        height: 18,
        backgroundColor: "#FAF9F6",
        marginRight: 20,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    successText:{
        color: "#fff",
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        letterSpacing: 0.2,
        fontWeight: "600",
        textAlign: "center"
    }

});

export default globalStyles
