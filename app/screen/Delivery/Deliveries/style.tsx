import { Dimensions, StyleSheet, Platform, StyleProp } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    mainHeader: {
        flexDirection: "row",
        alignItems: "center",
        height: 50,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(238, 238, 238, 1)",
        paddingLeft: 19

    },
    headerBody: {
        marginBottom: 10,
        padding: 5,
    },
    headerText: {
        fontSize: 18,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#fff",
        letterSpacing: 0.2,
        textAlign: "center"
    },
    mainBody: {
        paddingHorizontal: 20,
    },
    deliveryBody: {
        width: wp('100%'),
        alignSelf: 'center',
        alignItems: 'center',
    },
    view: {
        flex: 1,
        backgroundColor: "#f2f3f4",
        height: "100%"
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
        paddingLeft: 3,
        alignSelf: 'center',

    },
    activeSubHeader: {
        backgroundColor: "#3858CF",
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 20,
        width: wp('30%'),
        margin: 5,

    },
    iconSpace: {
        marginRight: 5,
        paddingTop: 2,
    },
    inActiveSubHeader: {
        backgroundColor: "transparent",
        borderRadius: 20,
        width: wp('30%'),
        margin: 5,
    },
    activeSubHeaderText: {
        fontSize: 10,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 16,
        color: "#fff",
        letterSpacing: 0.1,
        textAlign: "center",

    },
    inActiveSubHeaderText: {
        fontSize: 10,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 16,
        color: "#616161",
        letterSpacing: 0.1,
        textAlign: "center",

    },
    miniSubHeader: {
        paddingVertical: 6,
    },
    inputHolder: {
        borderWidth: 0,
        borderColor: "#BDBDBD",
        paddingVertical: Platform.OS === "ios" ? 20 : 4,
        paddingHorizontal: 10,
        marginTop: 10,
        borderRadius: 5
    },
    inputMainHolder: {
        marginTop: Dimensions.get("window").height / 40,
    },
    container: {
        width: wp('100%'),
        flex: 1,
        alignItems: 'center',
        textAlign: 'center',
        backgroundColor: "#fff"

    },
    cardCover: {
        width: wp('100%'),
        padding: 20,
        alignSelf: 'center',
        alignItems: 'center',
        paddingTop: 25,
        paddingBottom: 25,
        flexDirection: 'row',
        justifyContent: "space-between",
        marginBottom: 3,
        borderBottomWidth: 1,
        borderBottomColor: "#EEE"
    },

    imgCover: {
        width: 40,
        height: 40,
        borderRadius: 100,
        borderColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',
    },
    truckImg: {
        width: 35,
        height: 35,
        resizeMode: 'contain',
        borderRadius: 100,
    },
    contentCover: {
        width: 230,
        paddingLeft: 10,


    },
    priceCover: {
        width: 60,

    },
    routeName: {
        fontSize: 16,
        fontFamily: "Urbanist-Regular",
        lineHeight: 24,
        color: "#212121",
        letterSpacing: 0.1,
        textAlign: "left",
    },
    routeStatus: {
        fontSize: 12,
        fontFamily: "Urbanist-Medium",
        lineHeight: 16,
        color: "#757575",
        letterSpacing: 0.1,
        textAlign: "left",
        paddingTop: 6,
        textTransform: "uppercase"

    },
    rateText: {
        fontSize: 16,
        fontFamily: "Urbanist-Regular",
        lineHeight: 24,
        color: "#424242",
        letterSpacing: 0.1,
        textAlign: "center",
    },
    // THIS IS WHERE I START THE STYLING FOR THE PLACEHOLDER
    imgCoverP: {
        width: 40,
        height: 40,
        borderRadius: 100,
        borderWidth: 0,
        borderColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#bfbfbf'
    },
    lineLg: {
        width: 200,
        height: 15,
        backgroundColor: '#bfbfbf',
        borderRadius: 20,
        marginBottom: 15,

    },
    lineSm: {
        width: 60,
        height: 10,
        backgroundColor: '#bfbfbf',
        borderRadius: 20,

    },
    priceCoverP: {
        width: 35,
        height: 10,
        backgroundColor: '#bfbfbf',
        borderRadius: 20,
        marginRight: 10,
    },
    inputOuterView: {
        marginHorizontal: 20,
    },
    toastCover: {
        zIndex: 9000,
        width: "100%",
        position: 'absolute',
        top: hp('-10%')
    },
    toastContainer: {
        width: wp('100%'),
        alignItems: 'center'
    },
    textInput: {
        width: "73%",
        marginLeft: 10,
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        color: "#9E9E9E",
        letterSpacing: 0.25,
    },
    textInputView: {
        flexDirection: "row",
        width: "93%",
        marginTop: 10,
        backgroundColor: "rgba(158, 158, 158, 0.08)",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: Platform.OS == "ios" ? 15 : 0,
        alignItems: "center"
    },
    checkbox: {
        borderColor: "#45464F",
        borderWidth: 2,
        width: 18,
        height: 18,
        borderRadius: 2,
        alignItems: "center",
        justifyContent: "center"   
    },
    checkboxActive: {
        borderColor: "#3858CF",
        backgroundColor: "#3858CF"
    },
    startBtn: {
        backgroundColor: "#3858CF",
        paddingVertical: 10,
        paddingHorizontal: 16,
        alignSelf: "flex-end",
        marginRight: 20,
        marginBottom: 30,
        borderRadius: 20,
        flexDirection: "row"
    },
    startText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#fff",
        letterSpacing: 0.1,
        textAlign: "center",
    },
    startIcon:{
        backgroundColor: "#fff",
        width: 20,
        height: 20,
        borderRadius: 20,
        marginLeft: 7,
        alignItems: "center",
        justifyContent: "center" 
    },
middleFlex:{
    flexDirection:'row',
    justifyContent:'center'
},
countCover:{
    borderRadius:100,
    width:20,
    height:20,
    // padding:5,
    backgroundColor:'red',
    marginLeft:5,
    alignItems:'center',
    justifyContent:'center'
},
countText:{
    fontSize: 8,
    fontFamily: "Urbanist-Regular",
    lineHeight: 16,
    color: "#fff",
    letterSpacing: 0.1,
    textAlign: "center",  
}

})

export default styles