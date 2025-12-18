import React, { useState, useEffect } from "react";
import { createStackNavigator, CardStyleInterpolators } from "@react-navigation/stack";
import VersionCheck from 'react-native-version-check';
import { Platform } from "react-native";


import { getUser } from "Request/Auth";
import credentials from "Request/Credentials";
import { logout } from "Store/Auth";
import { SplashStackType, UnAuthenticatedStackType, RootStackType } from "./Types";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';

// Routes
import SplashScreen from "Screen/Splash";
import Onboarding from "Screen/Login";
import DrawerNavigator from "./Drawer";
import NotificationDetail from "Screen/NotificationDetail";
import ForgotPin from "Screen/ForgotPin";
import DeliverySuccess from "Screen/Delivery/DeliverySuccess";
import DeliveryDetails from "Screen/Delivery/DeliveryDetails";
import ViewDelivery from "Screen/Delivery/ViewDelivery";
import ViewReturnDelivery from "Screen/Delivery/ViewReturnDelivery"
import PendingDetails from "Screen/Home/PendingDetails"
import ReturnDetails from "Screen/Home/ReturnDetails"
import ReturnDetailsEnroute from "Screen/Home/ReturnDetailsEnroute"
import ReturnDetailsEnrouteWareHouse from "Screen/Home/ReturnDetailsEnrouteWareHouse"
import ReturnDetailsEnrouteComplete from "Screen/Home/ReturnDetailsEnrouteComplete"
import OngoingDelivery from "Screen/Home/Ongoing";


const Stack = createStackNavigator();


const StackNavigator = () => {

    const dispatch = useAppDispatch();

    const { isAuthenticated, user } = useAppSelector((state) => state.auth);

    const [timer, setTimer] = useState<boolean>(false);
    const [versionStatus, setVersionState] = useState<boolean>(false);

    const checkAndroidUpdate = async () => {
        console.log("the flow continue please")
      
        try {

            const currentVersion = VersionCheck.getCurrentVersion();

            const res = await fetch(
                `https://play.google.com/store/apps/details?id=${VersionCheck.getPackageName()}&hl=en`
            );

            const text = await res.text();

            const match = text.match(/\[\[\["([\d.]+?)"\]\]/);

            if (match) {

                const latestVersion = match[1].trim();

                if (latestVersion > currentVersion) {

                    setVersionState(true);

                } else {

                    setVersionState(false);

                }
                  // console.log("this is the latest and current version",latestVersion, currentVersion)
            } else return null;

        } catch (error) {

            setVersionState(false);

        }

    }

    const checkIosUpdate = async () => {

        try {

            const currentVersion = VersionCheck.getCurrentVersion();

            const latestVersion = await VersionCheck.getLatestVersion({ provider: 'appStore' })

            if (latestVersion > currentVersion) {

                setVersionState(true);

            } else {

                setVersionState(false);
            }

        } catch (error) {
            setVersionState(false)
        }

    }


    const wait = (timeout: number) => {

        return new Promise(resolve => setTimeout(resolve, timeout));

    };


    useEffect(() => {
        // Platform.OS === "android" ? checkAndroidUpdate() : checkIosUpdate();
        wait(1000).then(() => setTimer(true));
        (async () => {
            const checkCredential = await credentials();
            if (!checkCredential) {
                dispatch(logout());
            }
        })()

    }, []);


    useEffect(() => {
        console.log('🔐 Auth State Changed:', { isAuthenticated, timer, hasUser: !!user, userId: user?.id });
        //   Platform.OS === "android" ? checkAndroidUpdate() : checkIosUpdate();
        if (isAuthenticated && timer) {
            // Only fetch user if authenticated and timer has passed (app initialized)
            // Add a small delay to ensure token is saved to keychain after login
            const timeoutId = setTimeout(() => {
                console.log('📥 Dispatching getUser after login...');
                dispatch(getUser());
            }, 500);
            return () => clearTimeout(timeoutId);
        }
    }, [isAuthenticated, timer]);

    // Force re-render when authentication state changes by using key
    const navigatorKey = timer ? (isAuthenticated ? 'authenticated' : 'unauthenticated') : 'splash';

    return (
        <Stack.Navigator
            key={navigatorKey}
            screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                gestureDirection: 'horizontal',
            }}>
            {!timer ? (
                // Splash Screen
                <Stack.Screen name="Splash" component={SplashScreen} />
            ) : isAuthenticated ? (
                // Authenticated Screens - RootStackNavigator
                <React.Fragment>
                    <Stack.Screen name="Root" component={DrawerNavigator} />
                    <Stack.Screen name="NotificationDetail" component={NotificationDetail} />
                    <Stack.Screen name="DeliverySuccess" component={DeliverySuccess} />
                    <Stack.Screen name="DeliveryDetails" component={DeliveryDetails} />
                    <Stack.Screen 
                        name="ViewDelivery" 
                        component={ViewDelivery}
                        options={{
                            gestureDirection: 'vertical',
                            cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
                        }}
                    />
                    <Stack.Screen 
                        name="ViewReturnDelivery" 
                        component={ViewReturnDelivery}
                        options={{
                            gestureDirection: 'vertical',
                            cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
                        }}
                    />
                    <Stack.Screen name="OngoingDelivery" component={OngoingDelivery} />
                    <Stack.Screen name="PendingDetails" component={PendingDetails} />
                    <Stack.Screen name="ReturnDetails" component={ReturnDetails} />
                    <Stack.Screen name="ReturnDetailsEnroute" component={ReturnDetailsEnroute} />
                    <Stack.Screen name="ReturnDetailsEnrouteWareHouse" component={ReturnDetailsEnrouteWareHouse} />
                    <Stack.Screen name="ReturnDetailsEnrouteComplete" component={ReturnDetailsEnrouteComplete} />
                </React.Fragment>
            ) : (
                // Unauthenticated Screens
                <React.Fragment>
                    <Stack.Screen name="Login" component={Onboarding} />
                    <Stack.Screen name="ForgotPin" component={ForgotPin} />
                </React.Fragment>
            )}
        </Stack.Navigator>
    )
};


export default StackNavigator;
