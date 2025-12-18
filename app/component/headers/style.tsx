import { StyleSheet, Dimensions, Platform } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({

    mainBody: {
      
        backgroundColor: "#7485FF",
        width:wp('100%'),

    },
    headerCover:{
  marginBottom:0
    },
    headerTitle: {
        color: "#fff",
        textAlign: "center",
        fontFamily: "Urbanist-SemiBold",
        fontSize: 18,
        lineHeight: 24
    },
    headerIconView: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: Platform.OS === "ios" ? 10 : 15,
        borderTopWidth: 0,
        borderTopColor: "rgba(0,0,0,0.1)",
        paddingRight:15,
        paddingBottom:10,
    },
    headerSubIconView: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingRight: 16,
        paddingBottom: 16
    },
    profileImgCover:{
        width:40,
        height:40, 
       marginRight:10,
       marginTop:-10,
       alignSelf:'center',
       alignItems:'center',
    },
    logoImg:{
    width:40,
    height:40,
    borderRadius:100,
    alignItems:'center',
    alignSelf:'center',
    marginTop:2,
    },
    onlineIcon:{
width:8,
height:8,
backgroundColor:'#00b300',
borderWidth:0.5,
borderColor:'#fff',
borderRadius:20,
right:-15,
marginTop:-10,
    },
    headerSubIconMenuView: {
        paddingLeft: 16,
        paddingVertical:3,
    },
    headerSubLastIconView: {
        paddingLeft: 20
    },
    navCover: {
        flexDirection: 'row',
        backgroundColor: '#00319D',
    },
    mainHeader: {
        flexDirection: "row",
        alignItems: "center",
        height:  40,
        paddingHorizontal: 19,
        marginTop: Platform.OS == "android" ? 10: 0,
        justifyContent: "space-between",
        width: "90%"
    },
    mainHeaderWhite: {
        flexDirection: "row",
        alignItems: "center",
        height: 25,
        paddingHorizontal: 19,
        marginTop: 7,
        justifyContent: "space-between",
        width: "90%"
    },
    titleCover: {
        width: wp('70%'),
        alignItems: "center",
        alignSelf: "center",
        paddingHorizontal: 20
        // justifyContent: "space-between"
    },
    titleCover1: {
        width: wp('60%'),
        alignItems: "flex-start",
        alignSelf: "center",
        paddingHorizontal: 20
        // justifyContent: "space-between"
    },
    btnText: {
        color: '#fff',
        fontSize: 18,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        fontWeight: Platform.OS === "ios" ? "600" : "600",
        letterSpacing: 0.1,
        textAlign: "center",
        textTransform: "capitalize"
    },
    badge: {
        backgroundColor: "#D32F2F",
        borderRadius: 10,
        position: "absolute",
        top: -6,
        left: 33,
        width: 14,
        height: 14,
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center"
    },
    badgeN: {
        backgroundColor: "#43A047",
        borderRadius: 10,
        position: "absolute",
        top: -5,
        left: 12,
        width: 14,
        height: 14,
        justifyContent: "center",
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontFamily: "Urbanist-Medium",
        lineHeight: 12,
        letterSpacing: 0.1,
        textAlign: "center",
        justifyContent: "center",
        alignSelf: "center"

    },
    navCoverWhite: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderStyle: 'solid',
        borderBottomWidth: 0.5,
        borderBottomColor: '#f5f5f5',

    },
    btnTextWhite: {
        color: '#212121',
        fontSize: 18,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        letterSpacing: 0.1,
        textAlign: "center"
      },
      browseView: {
        alignItems: "center",
        marginLeft: 20
    },
    lineImg:{
        width:40,
        height:25,
        resizeMode:"contain"
    }
});

export default styles