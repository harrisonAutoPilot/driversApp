import { Dimensions, StyleSheet, Platform, StyleProp } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
 
    headerBody: {
        width:wp('90%'),
        padding: 5,
        backgroundColor:"#ffffff",
        flexDirection: "row",
        alignItems: "center",
       borderBottomWidth:0,
       borderColor:"#EEEEEE",
        height: 50,
        paddingLeft: 19,
        marginTop:-1,
    },
   
    headerText: {
        fontSize: 18,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#212121",
        letterSpacing: 0.2,
        textAlign: "left"
    },
    view: {
      height:"100%",
        backgroundColor: "#ffffff",
    },
    returnStatusCover: {
      justifyContent:'center',
      alignItems:'center',
      // flexDirection:'row',
      marginTop:10,
      padding:15,
      backgroundColor:'#000',
      borderRadius:6,
      borderBottomLeftRadius:0,
      borderBottomRightRadius:0,
      borderTopLeftRadius:6,
      borderTopRightRadius:6,
      width:wp('95%'),
      alignSelf:'center',
    },
    pendingStatusCover: {
        justifyContent:'space-between',
        flexDirection:'row',
        marginTop:-1,
        padding:15,
        backgroundColor:'#96ACFF',
        borderRadius:6,
        borderBottomLeftRadius:6,
        borderBottomRightRadius:6,
        borderTopLeftRadius:0,
        borderTopRightRadius:0,
        width:wp('95%'),
        alignSelf:'center',
      },
    
      penCover:{
        flexDirection:'row'
      },
      returnCover:{
      backgroundColor:'blue'
      },
      rotateStyle: {
        alignSelf: 'center',
      },
      spinCover: {
        width: 20,
        height: 20,
        alignItems: 'center',
        marginRight: 5,
        marginTop: 3,
    
      },
      titleText: {
        fontSize: 12,
        color: '#fff',
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
        lineHeight: 24,
      },
      orderText: {
        fontSize: 12,
        color: '#fff',
        lineHeight: 16,
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
        alignItems: 'center',
        paddingTop: 4,
      },
      
      listContainer: {
        paddingTop: 20,
        width: wp('100%'),
        alignSelf: 'center',
        flex:0.98
     
      },
      viewText: {
        fontSize: 14,
        color: '#3858CF',
        lineHeight: 20,
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
        paddingTop: 10,
      },
      orderNumber: {
        fontSize: 16,
        color: '#616161',
        lineHeight: 24,
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
    
      },
      orderAddress: {
        fontSize: 14,
        color: '#212121',
        lineHeight: 20,
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
      },
      orderCover: {
        maxWidth: 240,
      },
      listCover: {
        width: wp('95%'),
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#F5F5F5',
        alignSelf: 'center',
        marginBottom: 10,
        borderRadius: 7,
      },
      tapCover: {
        width: 40,
        height: 40,
        borderRadius: 8,
        // elevation: 5,
        backgroundColor: 'transparent',
        shadowRadius: 5,
        alignItems: 'center',
        justifyContent: 'center'
      },
      tapCoverCircle: {
        width: 40,
        height: 40,
        borderRadius: 80,
        elevation: 5,
        backgroundColor: '#fff',
        shadowRadius: 5,
        alignItems: 'center',
        justifyContent: 'center'
      },
      tapContainer: {
        flexDirection: "row",
        width: 100,
        justifyContent: 'space-between',
      },
      tapContainer1: {
        flexDirection: "row",
        width: 100,
        justifyContent: 'flex-end',
      },
      callImg: {
        width: 32,
        height: 32,
        resizeMode: 'contain',
        alignSelf: 'center',
      },
      textImg: {
        width: 25,
        height: 25,
        resizeMode: 'contain',
        alignSelf: 'center',
      },
      agentImg: {
        width: 45,
        height: 45,
        // resizeMode:'contain',
        alignSelf: 'center',
        borderRadius: 100,
      },
      phoneImg: {
        width: 12,
        height: 12,
        resizeMode: 'contain',
        marginTop: 29,
        right: 8,
      },
      storeTitle: {
        fontSize: 14,
        color: '#212121',
        lineHeight: 20,
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
        paddingBottom: 10,
      },
    
      storeName: {
        fontSize: 14,
        color: '#212121',
        lineHeight: 20,
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
        maxWidth: 200,
        flexWrap: 'wrap'
    
      },
      storeAddress: {
        fontSize: 14,
        color: '#212121',
        lineHeight: 20,
        fontFamily: "Urbanist-SemiBold",
        letterSpacing: 0.1,
        flexWrap: 'wrap'
    
      },
      btnCover: {
        width: wp('100%'),
        borderTopWidth: 0,
        borderColor: '#f5f6f7',
        padding: 10,
        alignSelf: 'center',
        marginTop:-10
      },
      addStoreBottomSheet: {
        borderRadius: 30,
        overflow: "hidden"
    },
      btnStyle: {
        width: wp('90%'),
        padding: 15,
        backgroundColor: '#3858CF',
        borderRadius: 50,
        alignSelf: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
      },
      btnStyleRed: {
        width: wp('90%'),
        padding: 15,
        // backgroundColor: '#3858CF',
        borderRadius: 50,
        alignSelf: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
      },
      btnStyleGray: {
        width: wp('90%'),
        padding: 15,
        backgroundColor: '#e6e6e6',
        borderRadius: 50,
        alignSelf: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
      },
      disabledBtnStyle: {
        width: wp('90%'),
        padding: 15,
        backgroundColor: '#CCC',
        borderRadius: 50,
        alignSelf: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
      },
      btnText: {
        color: "#fff"
      },
      btnTextRed: {
        color: "#BD4444",
        fontFamily: "Urbanist-SemiBold",
      },
       scrollStyle: {
    paddingBottom: 20,
},
inputOuterView: {
  marginHorizontal: 20,
},
toastCover:{
  zIndex:9000,
  width:"100%",
  alignSelf:'center',
  position:'absolute',
  paddingVertical:10,
   top:hp('7%')
  }, 
  submit: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderWidth:1,
    borderColor: "#3858CF",
    borderRadius: 100,
    width: "90%",
    alignSelf:'center',
},
  btnViewText: {
    color: '#3858CF',
    fontSize: 14,
    fontFamily: "Urbanist-SemiBold",
    lineHeight: 20,
    letterSpacing: 0.1,
    textAlign: "center"
},
btnContainer:{
    width:wp('100%'),
    paddingVertical:20,
    paddingTop:30,
    borderTopWidth:1,
    borderColor: '#f5f6f7',
},
vanImg:{
  width:20,
  height:20,
  marginTop:-3
},
titleTextBlack:{
  color: '#121212',
  fontSize: 14,
  fontFamily: "Urbanist-Regular",
  lineHeight: 20,
  letterSpacing: 0.1,
  textAlign: "center" 
},
toastContainer:{
  width:'95%',
  alignSelf:'center',
  alignItems:'center',
  zIndex:9000,
}

});

export default styles