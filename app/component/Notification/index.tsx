/* eslint-disable import/no-extraneous-dependencies */
import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { View, Modal, Image, TouchableOpacity, Platform, Text } from "react-native";
// import { Text } from "react-native-paper"; // Temporarily disabled to debug allowFontScaling error
import FIcon from 'react-native-vector-icons/Feather';
import Toast from 'react-native-toast-message'

import CustomButton from 'Component/CustomButton'
import { Colors } from '../../config/colors';
import { requestUserPermission } from "./Permission";
import styles from './style';


type Props = {
  navigate: () => void
  notification: () => void
}


type Message =  FirebaseMessagingTypes.RemoteMessage | undefined


const Notification = ({ navigate, notification }: Props) => {

  const [visible, setVisible] = useState(false)
  const [data, setData] = useState<Message>(undefined);
  const [modal, setModal] = useState(false)

  const waitTime = () => {
    setTimeout(() => {
      setVisible(false)
    }, 6000)
  };


  useEffect(() => {
    requestUserPermission();
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      const message = remoteMessage
  
      if (message) {
        setData(message)
        notification()

        if (typeof message?.data?.data === "string" && JSON.parse(message?.data?.data).navigationId === "Hmo"){
          setModal(true)
        }else {
          setVisible(true)
          waitTime()
        }
        
      } 

    })

    return () => {
      setVisible(false)
      setModal(false)
      unsubscribe()
    }
  }, []);
  
  useEffect(() => {
    Toast.show({
      type: 'notification',
      autoHide: false,
      props: {
        visible
      }
    })
  }, [visible])

  const closeModal = () => setModal(false);

  const navigateToHMO = () => {
    closeModal();
    navigate();
  };


  return (
    <Modal transparent visible={modal} animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.container}>
            <View style={styles.imgCover}>
              { Platform.OS === "android" && data?.notification?.android?.imageUrl && <Image style={styles.logoImg} source={{ uri: data.notification.android.imageUrl}} />}
            </View>
            <View style={{ width: '78%' }}>
              <Text style={styles.titleText}>{data?.notification?.title}</Text>
              <Text style={styles.bodyText} numberOfLines={3}>{data?.notification?.body}</Text>
              <CustomButton title='View Order' style={styles.btn} onPress={navigateToHMO} />
            <TouchableOpacity onPress={closeModal}>
              <FIcon name='x' size={20} color={Colors.sonicSilver} />
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </Modal>
  
  )

};

export default Notification;
