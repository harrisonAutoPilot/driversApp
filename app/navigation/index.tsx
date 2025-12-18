// import React, {useState, useEffect } from 'react';
// import { Alert, Platform, PermissionsAndroid, Linking } from "react-native";
// import { Provider } from "react-redux";
// import { NavigationContainer } from "@react-navigation/native";
// import messaging from '@react-native-firebase/messaging';
// import { getVersion, getSystemName } from 'react-native-device-info';
// import store from "Store/Store";
// import ForgroundModal from "Component/ForgroundMessge/index";
// import RootNavigation from "./Stack";
// // import { useNavigation } from '@react-navigation/native';

// const RootNavigator: React.FC = (props) => {
//   // const navigation = useNavigation();
//   const [showForgroundModal, setForgroundModal] = useState(false);

//   const checkApplicationPermission = async () => {
//     if (Platform.OS === 'android') {
//         try {
//             const androidVersion = parseInt(getVersion().split('.')[0]); // Get major version

//             if (androidVersion < 13) {
//                 console.log("🔹 No need to request POST_NOTIFICATIONS for Android < 13");
//                 return;
//             }

//             const permit = await PermissionsAndroid.request(
//                 PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
//                 {
//                     title: "Notification Permission",
//                     message: "This app needs permission to send you notifications.",
//                     buttonPositive: "OK",
//                     buttonNegative: "Cancel",
//                     buttonNeutral: "Ask Me Later"
//                 }
//             );

//             console.log("🚀 Permission result:", permit);

//             if (permit === PermissionsAndroid.RESULTS.GRANTED) {
//                 console.log("✅ Notification permission granted.");
//             } else if (permit === PermissionsAndroid.RESULTS.DENIED) {
//                 console.log("❌ Notification permission denied.");
//             } else if (permit === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
//                 console.log("⚠️ Permission set to 'Never Ask Again'. Open settings to enable.");
//             }
//         } catch (error) {
//             console.error("Error checking notification permission:", error);
//         }
//     }
// };


// const letsGo = () => {
//       setForgroundModal(false)
//       // navigation?.navigate("Delivery", { id: 2 })
// }




//   useEffect(() => {
//     checkApplicationPermission();
    
//     // Handle foreground notifications
//     const unsubscribe = messaging().onMessage(async remoteMessage => {
//       console.log("📩 Foreground Notification:", remoteMessage);
//       setForgroundModal(true);
//       //Alert.alert("New Message odimnobi", JSON.stringify(remoteMessage));
//     });

//     return unsubscribe;
//   }, []);



//   async function getInitialNotification() {
//     const message = await messaging().getInitialNotification();
//     console.log("🚀 Initial Notification:", message);
//     return message;
//   }

//   const linking = {
//     prefixes: ['remedialdriver://'],
//     config: {
//       screens: {
//         PendingDetails: 'PendingDetails',
//       }
//     },
//     async getInitialURL() {
//       const url = await Linking.getInitialURL();
//       if (typeof url === 'string') {
//         return url;
//       }

//       // Handle notification opened when app was in quit state
//       const message = await getInitialNotification();
//       if (message?.data?.navigationId === "PendingDetails") {
//         return `remedialdriver://PendingDetails`;
//       }
//       return null;
//     },
//     subscribe(listener: (url: string) => void) {
//       const onReceiveURL = ({ url }: { url: string }) => listener(url);
//       const linkingSubscription = Linking.addEventListener('url', onReceiveURL);

//       // Handle notification opened when app was in background
//       const unsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
//         console.log("📩 Background Notification Clicked:", remoteMessage);
//         if (remoteMessage?.data?.navigationId === "PendingDetails") {
//           listener("remedialdriver://PendingDetails");
//         }
//       });

//       return () => {
//         linkingSubscription.remove();
//         unsubscribe();
//       };
//     },
//   };

//   return (
//     <NavigationContainer linking={linking}>
//       <Provider store={store}>
//         <RootNavigation />
//         {showForgroundModal &&
//         <ForgroundModal
//           logoutModal={showForgroundModal}
//           returnBack={() => setForgroundModal(false)}
//            swipeSuccess={letsGo}
//             />}
//       </Provider>
//     </NavigationContainer>
//   );
// }

// export default RootNavigator;

import React, { useState, useEffect } from "react";
import { Platform, PermissionsAndroid, Linking } from "react-native";
import { Provider } from "react-redux";
import { NavigationContainer } from "@react-navigation/native";
import messaging from "@react-native-firebase/messaging";
import { getVersion } from "react-native-device-info";
import store from "Store/Store";
import ForgroundModal from "Component/ForgroundMessge/index";
import RootNavigation from "./Stack";
import { createNavigationContainerRef } from "@react-navigation/native";

export type RootStackParamList = {
  Home: undefined;
  Delivery: { id: number };  // ✅ Define the Delivery route with parameters
  Profile: undefined;
  PendingDetails: undefined;
};
// Create a navigation ref
export const navigationRef = createNavigationContainerRef<RootStackParamList>()

const RootNavigator: React.FC = () => {
  const [showForgroundModal, setForgroundModal] = useState(false);

  const checkApplicationPermission = async () => {
    if (Platform.OS === "android") {
      try {
        const androidVersion = parseInt(getVersion().split(".")[0]); // Get major version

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
            buttonNeutral: "Ask Me Later",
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

  const letsGo = () => {
    setForgroundModal(false);
    if (navigationRef.isReady()) {
      navigationRef.navigate("Delivery", { id: 2 });
    }
  };

  useEffect(() => {
    checkApplicationPermission();

    // Handle foreground notifications
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log("📩 Foreground Notification:", remoteMessage);
      setForgroundModal(true);
    });

    return unsubscribe;
  }, []);

  async function getInitialNotification() {
    const message = await messaging().getInitialNotification();
    console.log("🚀 Initial Notification:", message);
    return message;
  }

  const linking = {
    prefixes: ["remedialdriver://"],
    config: {
      screens: {
        PendingDetails: "PendingDetails",
      },
    },
    async getInitialURL() {
      const url = await Linking.getInitialURL();
      if (typeof url === "string") {
        return url;
      }

      const message = await getInitialNotification();
      if (message?.data?.navigationId === "PendingDetails") {
        return `remedialdriver://PendingDetails`;
      }
      return null;
    },
    subscribe(listener: (url: string) => void) {
      const onReceiveURL = ({ url }: { url: string }) => listener(url);
      const linkingSubscription = Linking.addEventListener("url", onReceiveURL);

      const unsubscribe = messaging().onNotificationOpenedApp((remoteMessage) => {
        console.log("📩 Background Notification Clicked:", remoteMessage);
        if (remoteMessage?.data?.navigationId === "PendingDetails") {
          listener("remedialdriver://PendingDetails");
        }
      });

      return () => {
        linkingSubscription.remove();
        unsubscribe();
      };
    },
  };

  return (
    <Provider store={store}>
      <NavigationContainer ref={navigationRef} linking={linking}>
        <RootNavigation />
        {showForgroundModal && (
          <ForgroundModal
            logoutModal={showForgroundModal}
            returnBack={() => setForgroundModal(false)}
            swipeSuccess={letsGo}
          />
        )}
      </NavigationContainer>
    </Provider>
  );
};

export default RootNavigator;