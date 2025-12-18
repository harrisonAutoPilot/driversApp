import React, { useState, useEffect } from 'react';
import 'react-native-reanimated';
import { Platform,Alert,PermissionsAndroid, View, Text } from "react-native";
import { Provider } from "react-redux";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
import NetInfo from "@react-native-community/netinfo";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { getVersion, getSystemName } from 'react-native-device-info';
import Notification from 'Component/Notification';
import displayNotification from './app/component/displayNotification';
import notifee from '@notifee/react-native';
import store from "./app/redux/Store";
import Navigation from "Navigation/index";
import Network from "Screen/Network";



let persistor = persistStore(store);

const App = () => {

  const [isOffline, setOfflineStatus] = useState(false);

  const checkApplicationPermission = async () => {
    if (Platform.OS === 'android') {
        try {
            const androidVersion = parseInt(getVersion().split('.')[0]); // Get major version

            if (androidVersion < 13) {
                console.log("🔹 No need to request POST_NOTIFICATIONS for Android < 13");
                return;
            }

            const permit = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
                {
                    title: "Notification Permission",
                    message: "This app needs permission to send you notifications.",
                    buttonPositive: "OK",
                    buttonNegative: "Cancel",
                    buttonNeutral: "Ask Me Later"
                }
            );

            console.log("🚀 Permission result:", permit);

            if (permit === PermissionsAndroid.RESULTS.GRANTED) {
                console.log("✅ Notification permission granted.");
            } else if (permit === PermissionsAndroid.RESULTS.DENIED) {
                console.log("❌ Notification permission denied.");
            } else if (permit === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
                console.log("⚠️ Permission set to 'Never Ask Again'. Open settings to enable.");
            }
        } catch (error) {
            console.error("Error checking notification permission:", error);
        }
    }
};

const createChannel = async () => {
  const channel = await notifee.createChannel({
    id: 'default',
    vibration: true,
    name: 'Default Channel',
  });
  return channel;
};

useEffect(() => {
  // 🚧 DEBUG: COMMENTED OUT Firebase messaging - testing if this causes crash
  // checkApplicationPermission();
  // createChannel();
  
  // ✅ FIXED: Define onMessageHandler inside useEffect to access setForgroundModal
  // Get messaging instance inside useEffect to ensure Firebase is initialized
  // const messagingInstance = messaging();
  // const messageSubscription = messagingInstance.onMessage((remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
  //   console.log("the remote message ..", remoteMessage);
  //   // The Navigation component handles its own foreground modal
  //   displayNotification(remoteMessage);
  // });
  
  // return () => {
  //   messageSubscription();
  // };
  console.log('🚧 Firebase messaging commented out - testing if this was causing crash');
}, []);



  useEffect(() => {
    const removeNetInfoSubscription = NetInfo.addEventListener((state) => {
      const offline = !(state.isConnected && (state.isInternetReachable || state.isInternetReachable === null));
      setOfflineStatus(offline);
    });

    return () => removeNetInfoSubscription();

  }, []);



  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Navigation />
        {isOffline && <Network />}
      </PersistGate>
    </Provider>
  </GestureHandlerRootView>

  );
};

export default App;
