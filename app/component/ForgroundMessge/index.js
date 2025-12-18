import React, { useState} from "react";
import { View, Text, Image,Pressable } from "react-native";
import Zcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Modal from "react-native-modal";
import styles from "./style";
import SwipeButton from 'rn-swipe-button';
import LottieView from 'lottie-react-native';

import {
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';



const ForgroundModal = (props) => {
  const [selected, setSelected] = useState(null);

  const closeModal = () => {
    setSelected(null)
    props.returnBack();
  }

  // const swipeSuccess = () => {
   
  // }

const CheckoutButton = () => {
  return(
      <View style={{width:50, height:50, borderRadius: 100, justifyContent: 'center',alignItems:'center', borderWidth:0}}>
        <Zcon name="chevron-right" color="#000" size={40} />
      </View>
  );
} 

  return (

    <Modal
      isVisible={props.logoutModal}
      onBackdropPress={closeModal}
      propagateSwipe={true} 
      useNativeDriver={false} // Important to allow gestures
      swipeDirection="left"
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      animationOutTiming={300}
      hasBackdrop={true}
      backdropColor="transparent"
      backdropOpacity={0.8}
      coverScreen={true}>
      <Pressable style={styles.outsideModal}
        onPress={(event) => {
          if (event.target == event.currentTarget) {
            setShowPaymentOption(false);
          }
        }} >
       <View style={styles.container}>
     <View style={styles.logoCover}>
        <Image 
          source={require("Asset/image/delivery-truck1.png")}
          style={styles.logoImg}
          />
     </View>
          <View style={styles.captionCover}>
            <Text style={styles.captionText}>NEW ORDER ALERT!</Text>
            <Text style={styles.captionTextSm}>This is to notify you that a new order request has be assigned to you.</Text>
          </View>  
        

             <LottieView
               source={require('Asset/image/load.json')} autoPlay loop
               style={{ width:200, height:200,resizeMode:'contain',marginTop:0,alignSelf:'center', marginBottom:0}}
                 /> 
        
        <View style={styles.optionCover}>
            <GestureHandlerRootView>
              <SwipeButton
                swipeSuccessThreshold={70}
                height={45}
                width={wp('80%')}
                title="SWIPE RIGHT TO SEE NEW REQUEST"
                thumbIconComponent={() => <CheckoutButton />}
                thumbIconStyles={{ borderWidth: 0 }}
                onSwipeSuccess={props?.swipeSuccess}
                titleStyles={styles.titleStyle}
                containerStyles={styles.swipeContainer}
                railFillBackgroundColor="#7485FF"
                railFillBorderColor="#fff"
                thumbIconBackgroundColor="#fff"
                railStyles={{ borderWidth: 0, height: 50, justifyContent: 'center' }}
                railBackgroundColor="#3353CB"
                railBorderColor="#fff"
              />
            </GestureHandlerRootView>
          </View>

        </View>
      </Pressable>
    </Modal>
  )
};

export default ForgroundModal