import {  StyleSheet } from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
   main: {

      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      
     
   },
   innerCover: {
      justifyContent: 'center',
      alignItems: 'center',
       backgroundColor: '#fff',
       height:hp('100%'),
      width:wp('100%'),
      alignSelf:"center",

   },
   textCover: {
      width: wp('80%'),
      alignItems: 'center',
      justifyContent: 'center',
      padding: 10,
     
   },
   wifiImg: {
      width: 80,
      height: 80,
      resizeMode: 'contain',
   },

   bigText: {
      color: '#1C1B1F',
      fontSize: 22,
      lineHeight: 28,
      fontFamily: "Urbanist-SemiBold",
      letterSpacing: 0.1,
      padding: 10,
   },
   smText: {
      color: '#49454F',
      fontSize: 16,
      fontFamily: "Urbanist-Regular",
      lineHeight: 24,
      letterSpacing: 0.3,
      textAlign:'center'
   },


   inner:{
       marginTop:-100,
      alignItems:'center'
   },
   btnCover:{
      width: wp('80%'),
      paddingHorizontal: 10,
      paddingVertical: 10,
      borderRadius: 50,
      alignItems:'center',
      backgroundColor: '#3858CF',
      marginTop: 30,
   },
   btnText:{
      color: '#fff',
      fontSize: 14,
      fontFamily: "Urbanist-SemiBold",
      lineHeight: 20,
      letterSpacing: 0.3,
   }
});

export default styles