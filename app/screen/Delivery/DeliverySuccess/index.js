import React, { useEffect } from "react";
import { View, Text, Image, BackHandler, StatusBar, TouchableOpacity} from "react-native";

import styles from "./style";


const DeliverySuccess = (props) => {

   const details = props.route.params.details

   const goBack = () => {
      props.navigation.navigate("Root")
   }

   const handleBackButton = () => {
      if (props.navigation.isFocused()) {
         goBack()
         return true;
      }

   };

   useEffect(() => {
      BackHandler.addEventListener("hardwareBackPress", handleBackButton);
      return () => {
         BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
      }
   }, []);


   return (
      <View style={styles.main}>
         <StatusBar barStyle="light-content" backgroundColor='#469D00' hidden={false} />
         <View style={styles.top}>
            <Image source={require("Asset/image/Group2.png")} style={styles.groupImg} />
            <View style={styles.topCircle}>
               <Image source={require("Asset/image/tick.png")} style={styles.frameImg} />
            </View>
         </View>

         <View style={styles.afterTop}>
            <Text style={styles.topText}>Delivery Complete</Text>
            <Text style={styles.downText}>Item(s) successfully dispatched to customer.</Text>
         </View>

         <View style={styles.lineCover}>
            <Image source={require("Asset/image/ticline.png")} style={styles.lineImg} />
         </View>
         
         <View style={styles.midContainer}>
            <View style={styles.midCover}>
               <View style={styles.midItem}>
                  <Text style={styles.itemText}>ORDER ID</Text>
                  <Text style={styles.itemTextBg}>{details?.ref_no}</Text>
               </View>
               <View style={styles.midItem}>
                  <Text style={styles.itemTextMd}>CUSTOMER DETAILS</Text>
                  <View style={styles.benCover}>
                     <Text style={styles.itemTextMd2}>{details?.store?.address}</Text>

                  </View>
               </View>



            </View>
         </View>

         <TouchableOpacity onPress={goBack}>
            <View style={styles.btnStyle}>
               <Text style={styles.btnText}>
                  DONE
               </Text>
            </View>
         </TouchableOpacity>

        
      </View>
   )
};

export default DeliverySuccess;