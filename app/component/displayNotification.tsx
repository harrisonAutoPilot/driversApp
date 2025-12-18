import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity,Platform,Linking,Alert, FlatList,PermissionsAndroid, ListRenderItem } from "react-native";
import messaging, { FirebaseMessagingTypes,getMessaging } from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';

export default function displayNotification(remoteMessage: FirebaseMessagingTypes.RemoteMessage) {


    const {notification, data} = remoteMessage
    console.log("it is getting here boss", notification, data)
    return notifee.displayNotification({
      title: notification?.title,
      body: notification?.body,
      
      android: {
        // largeIcon: require('../asset/image/rh_logo.png'),
        largeIcon: require('../asset/image/delivery-truck1.png'),
        smallIcon: 'ic_launcher',
        channelId: 'default',
        onlyAlertOnce: true,
        pressAction: { id: 'default' },
      },
      ios: {
        sound: 'default',
        foregroundPresentationOptions: {
          alert: true,
          badge: true,
          sound: true
        }
      },
      data
    })
  }