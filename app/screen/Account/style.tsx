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
        //backgroundColor: "#00319D",
        marginBottom: 10,
        padding: 5,
        
    },
    bodyA: {
        // backgroundColor: "#00319D",
        marginBottom: 16,
        paddingBottom: 5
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
        marginTop:20,
        // flex: 1,
    },
    view: {
        flex: 1,
        backgroundColor: "#f2f3f4",
        height: "100%"
    },
    subHeader: {
        borderRadius: 30,
        borderColor: "#3858CF",
        borderWidth: 0,
        flexDirection: "row",
        justifyContent: "space-around",
        backgroundColor: '#E9EBF9',
        alignItems:'center',
        paddingVertical:5,
        paddingHorizontal:5,
        alignSelf:'center',
        width:wp('83%'),
    },
    activeSubHeader: {
        backgroundColor: "#fff",
        borderRadius: 20,
        width:wp('40%'),
        height:40,
        // margin: 5,

    },
    inActiveSubHeader: {
        backgroundColor: "transparent",
        borderRadius: 20,
        height:40,
        width:wp('40%'),
        // margin: 5,
    },
    activeSubHeaderText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#00319D",
        letterSpacing: 0.1,
        textAlign: "center",

    },
    inActiveSubHeaderText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#00319D",
        letterSpacing: 0.1,
        textAlign: "center",
        opacity: 0.6,
    },
    miniSubHeader: {
        paddingVertical: 10,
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
    // labelView: {
    //     position: "absolute",
    //     top: -10,
    //     left: 10,
    //     backgroundColor: "#f3f4f5",
    //     paddingHorizontal: 5
    // },
    labelView: {
        position: "absolute",
        top: -7,
        left: 10,
        backgroundColor: "#f5f5f5",
        paddingHorizontal: 5,
        zIndex: 2
    },
    label: {
        fontSize: 12,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 16,
        color: "rgba(97, 97, 97, 1)",
        letterSpacing: 0.2,
    },
    innerLabel: {
        fontSize: 16,
        fontFamily: "Urbanist-Regular",
        // lineHeight: 24,
        color: "rgba(33, 33, 33, 1)",
        letterSpacing: 0.3,
        marginTop: 5,
        width: "70%",
        backgroundColor:'transparent',
    },
    errText: {
        color: "red",
        fontSize: 12,
        fontFamily: "Urbanist-Regular",
        lineHeight: 16,
        letterSpacing: 0.2,
    },
    btnCover: {
        position: "absolute",
        borderTopColor: "rgba(238, 238, 238, 1)",
        borderTopWidth: 1,
        // height: "100%",
        width: "100%",
        paddingVertical: 30,
        alignItems: "center",
        top: hp("62%"),
        paddingHorizontal: 20
    },
   
    btnCover2: {
        top: hp("50"),
  
      
    },
    responseCover:{
        marginTop:-50,
        position:'absolute', 
        width:"80%",
         alignSelf:'center',
          zIndex:900
    },
    submit: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        backgroundColor: "#3858CF",
        borderRadius: 100,
        width: "100%",
    },
    btnText: {
        color: '#fff',
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        letterSpacing: 0.1,
        textAlign: "center"
    },
    pinInputView: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        alignItems: Platform.OS === "android" ? "center" : "center",
    },
    showTextPin: {
        color: "#9E9E9E",
        fontSize: 11,
        // marginTop: Platform.OS === "android" ? 16 : 5,
        fontFamily: "Urbanist-Regular",
        // lineHeight: 16,
        letterSpacing: 0.2,
    },
    showCover: {
        paddingTop: 19,
        marginRight: 10,

    },
    inputOuterView: {
        marginHorizontal: 20,
    },
    sucToastCover: {
        marginTop: hp('-7%'),
        zIndex: 9000,

    },
    toastCover:{
        zIndex:9000,
        width:"80%",
        position:'absolute',
         top:hp('-8%')
        },
    changeCover: {
        width: 50,
        position: 'absolute',
        right: 2,
        marginTop: 22,
    },


    // For the new profile page
    container: {
        backgroundColor: '#f2f3f4',
        width: wp('100%'),
        // height: hp('100%'),

    },
    topCover: {
        flexDirection: 'column',
        width: wp('100%'),
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,

    },
    img: {
        width: 64,
        height: 64,
        borderRadius: 100,
        resizeMode: 'cover',
    },
    imgCover: {
        width: 67,
        height: 67,
        borderWidth: 10,
        borderColor: '#fff',
        borderStyle: 'solid',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex:9
        // marginRight:10,
    },
    cameraCover: {
        position: 'absolute',
        left: wp('10%'),
        top: 35,

    },
    camImg: {
        width: 20,
        height: 20,
        resizeMode: 'contain'
    },

    topTextCover: {
        alignItems: 'center',
        paddingTop: 10
    },
    agentNameText: {
        color: "#424242",
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        letterSpacing: 0.2,
        textTransform: "uppercase"
    },
    agentCodeText: {
        color: "#00319D",
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        letterSpacing: 0.3,
        fontStyle: 'normal',
        paddingTop: 3
    },
    bottomCover: {
        alignItems: 'center',
        height: "100%"
        // backgroundColor:'#DCDCDC'
    },
    cardCover: {
        flexDirection: "row",
        width: wp('90%'),
        elevation: 0.2,
        backgroundColor: '#fff',
        borderRadius: 5,
        justifyContent: 'space-between',
        padding: 20,
        paddingLeft:12,
        marginBottom: 7,
    },
    locImgCover: {
        width: 25,
        height: 25,
    },
    locImg: {
        width: 18,
        height: 18,
        resizeMode: 'contain',
    },
    locCover: {
        flexDirection: 'row',
        width: 100,
    },
    locTextTitle: {
        color: "#616161",
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        letterSpacing: 0.3,
        marginLeft: 5,
        textTransform:'capitalize'
    },
    locText: {
        color: "#424242",
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        letterSpacing: 0.25,
    },
    bankCaption: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        width: wp('80%'),
        marginTop: 10
    },
    captionText: {
        color: "#424242",
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        letterSpacing: 0.2,
    },
    downCover: {
        marginTop: 20,
    },
    valueCover:{
        flexWrap:'wrap',
        flexDirection:'row',
        width:wp('55%'),
       textAlign:'flex-end',
       alignItems:"center",
       justifyContent:'flex-end'
    },
    scrollContentContainer:{
        height: "115%",
        // paddingBottom: 300,
    },
    inputPinHolder:{

    },
    errView:{

    },
    inputErrHolder:{
        
    },
    starCover:{
        width:"100%",
        flexDirection:"row",
        justifyContent:"space-between",
        padding:20,
        paddingHorizontal:15,
        alignSelf:'center',
        alignItems:'center'
      
      },
      starStyle:{
        margin:3,
        width:"60%",
        alignItems:'flex-start'
    
      },

});

export default styles