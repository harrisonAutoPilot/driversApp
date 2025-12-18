import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Keyboard,
  FlatList,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { WhiteHeader, BtnLg, SuccessMsg } from "Component/index";
import Modal from 'react-native-modal';
import styles from './style';
import CountdownTimer from "./CountdownTimer";
import Acon from "react-native-vector-icons/MaterialIcons";

const EmailConfirmation = props => {
  const [verificationCode, setVerificationCode] = useState("");
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const [isResendVisible, setIsResendVisible] = useState(false);

  const [errMsg, setErrMsg] = useState(null);




  const closeModal = () => {
    props.returnBack();
  };

  useEffect(() => {
    let timer;
    if (timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendVisible(true);
    }

    return () => clearInterval(timer); // Cleanup on unmount
  }, [timeLeft]);



  const dismissKeyboard = () => Keyboard.dismiss();

  const goNext = () => {

    props.proceed(verificationCode)
    setVerificationCode("")
  }


  


  return (
    <Modal
      isVisible={props.checkUpdateModal}
      // onBackdropPress={closeModal}
      swipeDirection="left"
      animationIn="slideInUp"
      animationInTiming={300}
      animationOut="slideOutDown"
      animationOutTiming={300}
      useNativeDriver={false}
      hasBackdrop={true}
      backdropColor="rgba(52, 52, 52, 0.8)"
      backdropOpacity={0.8}
      coverScreen={true}>
      <Pressable
        style={styles.outsideModal}
        onPress={event => {
          if (event.target == event.currentTarget) {
            setShowPaymentOption(false);
          }
        }}>
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
          <View style={styles.container}>
            <ScrollView>
            <View>
        <View >
          <View>
            <View style={styles.topContainer}>
              <View style={styles.topInner}>
                {/* <View style={styles.nameContainer}>
                  <View style={styles.logoutCover}>
                    <Image
                      source={require("Asset/image/rh_logo.png")}
                      style={styles.logoutImg}
                    />

                  </View>
                  <Text style={styles.appName}>Remedial Drivers App</Text>
                </View> */}
              </View>

              <TouchableOpacity onPress={closeModal}>
                <Image
                  source={require('Asset/image/trailing-icon.png')}
                  style={styles.backImg}
                />
              </TouchableOpacity>
            </View>
            {props.errMsg && (
              <View style={styles.errView}>
                <Acon name="error-outline" size={22} color="#BA1A1A" />
                <Text style={styles.errText}>{props.errMsg}</Text>
              </View>
            )}
            <View>
              <Text style={styles.headerText}>Delivery Verification</Text>
              <Text style={styles.smText}>A delivery code was sent to the customer via the customer app (order details page) and also SMS</Text>
            </View>

            <View style={styles.middleContainer}>

              <View style={styles.socialInputContent}>
                <View style={styles.labelView}>
                  <Text style={styles.label}>Verification Code</Text>
                </View>

                <View style={styles.socialInputContentInner}>
                  <Image
                    source={require('Asset/image/verification.png')}
                    style={styles.socialImg}
                  />
                  <TextInput
                    style={styles.inputStyle}
                    value={verificationCode}
                    keyboardType="number-pad"
                    placeholder='Enter Delivery Code'
                    placeholderTextColor={"#5A5D72"}
                    maxLength={4}
                    onChangeText={(text) => setVerificationCode(text)}
                  />
                  {/* <View style={styles.timerStyle}>
                    <CountdownTimer resendMe={() => props.resendMe()} />
                  </View> */}
                </View>
              </View>


            </View>
            <View style={styles.codeContainer}>

              <Text style={styles.codeNarration}>Please ask the customer to check their app (Remedial Customer App) or SMS


              </Text>

            </View>
          </View>
          <TouchableOpacity
            style={styles.confirmCover}
            onPress={goNext}>
            <Text style={styles.confirmText}>Confirm</Text>
          </TouchableOpacity>


        </View>
      </View>
            </ScrollView>
          </View>
        </TouchableWithoutFeedback>
      </Pressable>
    </Modal>
  );
};

export default EmailConfirmation;
