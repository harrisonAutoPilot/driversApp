import { Dimensions, StyleSheet, Platform } from "react-native";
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
    ongoingText: {
        color: "#212121",
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        letterSpacing: 0.1,
        marginBottom: 5,
        textTransform: "uppercase"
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
    iconSpace: {
        marginRight: 5,
        paddingTop: 2,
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
        width: wp('92%'),
        alignSelf: 'center',
        borderRadius: 10,
        marginTop: 10,
        padding: 16,
        backgroundColor: "#FAFAFA"
    },
    upCover: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    downCover: {
        width: "80%",
    },
    addressCover: {
        // width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        
    },
    downCoverAddress: {
        width: 290,
    },
    deliveryTitle: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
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
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.1,
        textAlign: "left",
        textTransform: 'capitalize',
        marginTop: 4
    },
    addressTextDetails: {
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.1,
        textAlign: "left",
        textTransform: 'capitalize',
        marginTop: 4,
        width: "80%"
    },
    deliveryTextDetailsAddress: {
        fontSize: 12,
        fontFamily: "Urbanist-Medium",
        lineHeight: 18,
        color: "#3858CF",
        letterSpacing: 0.1,
        textAlign: "left",
        textTransform: 'capitalize'
    },
    timeLineContainer: {
        width: wp('92%'),
        alignSelf: 'center',
        alignItems: 'flex-start',
        borderRadius: 10,
        marginTop: 5,
        padding: 20,
        paddingLeft: 10,

    },
    startedCover: {
        flexDirection: 'row',
        justifyContent: 'center',

    },
    startImg: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
        marginRight: 20,
    },
    lineImg: {
        width: 20,
        height: 60,
        resizeMode: 'contain',
        marginRight: 20,
    },
    startedText: {
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        color: "#424242",
        letterSpacing: 0.1,
    },
    middleCover: {
        justifyContent: 'center',
    },
    mapContainer: {
        width: wp('92%'),
        alignSelf: 'center',
        alignItems: 'flex-start',
        borderRadius: 10,
        marginTop: -65,
        padding: 10,
    },
    mapImg: {
        width: wp('92%'),
        height: 200,
        resizeMode: 'contain',
        alignSelf: 'center'
    },
    agentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        width: wp('92%'),
        backgroundColor: '#FAFAFA',
        borderRadius: 10,
        alignSelf: 'center',
        marginTop: 10
    },
    agentImg: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        borderRadius: 100,
    },
    phoneImg: {
        width: 10,
        height: 10,
        marginTop: -10,
        marginLeft: 27,
        resizeMode: 'contain',
    },
    submit: {
        paddingVertical: 13,
        paddingHorizontal: 24,
        borderWidth: 1,
        borderColor: "#3858CF",
        borderRadius: 100,
        width: "90%",
        alignSelf: 'center',
    },
    btnText: {
        color: '#3858CF',
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        letterSpacing: 0.1,
        textAlign: "center"
    },
    btnContainer: {
        width: wp('100%'),
        paddingVertical: 20,
        paddingTop: 30,
        borderTopWidth: 1,
        borderColor: '#EEEEEE',
        marginTop: 20
    },
    ongoingView: {
        backgroundColor: "rgba(253, 216, 53, 0.6)",
        padding: 12,
        marginHorizontal: 16,
        marginTop: 20,
        borderRadius: 8,
        flexDirection: "row",
        justifyContent: "space-between"
    },
    callBtn: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
        backgroundColor: "#fafafa",
        borderWidth: 1,
        borderColor: "#EEEEEE",

    },
    callImg: {
        width: 22,
        height: 22,
        resizeMode: 'contain'
    },
    callView:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%"
    },
    callImgView:{
        flexDirection: "row",
        alignItems: "center",
    },
toastCover:{
  zIndex:9000,
  width:"100%",
  alignSelf:'center',
  position:'absolute',
  paddingVertical:10,
   top:hp('7%')
  }, 
  
toastContainer:{
  width:'95%',
  alignSelf:'center',
  alignItems:'center'
}

});

export default styles