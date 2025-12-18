import React, { FC, useState, useEffect, useCallback } from "react";
import {
    View, Text, Image, TouchableWithoutFeedback,
    TouchableOpacity, Keyboard, StatusBar, ScrollView,Alert, ImageBackground
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { InferType } from "yup";
import Icon from "react-native-vector-icons/Feather";
import type { StackScreenProps } from '@react-navigation/stack';
import { FormikProps } from "formik";
import Toast from "react-native-toast-message";
// import messaging from "@react-native-firebase/messaging";

import { getMessaging, getToken } from '@react-native-firebase/messaging';
import { getApp } from '@react-native-firebase/app';

import { loginSchema } from "Helper/Schema";
import { BtnLg, FormikValidator, InputField, ErrToast } from "Component/index";
import styles from "./style";
import Loader from "Screen/Loader";
import { login,fcmToken } from "Request/Auth";
import { cleanup } from "Store/Auth";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import { UnAuthenticatedStackType } from "Navigation/Types";


// Login Type
type Login = InferType<typeof loginSchema>;

type Props = StackScreenProps<UnAuthenticatedStackType, 'Login'>;


const Onboarding: FC<Props> = (props) => {

    const dispatch = useAppDispatch();

    // Login InitialState
    const loginState: Login = {
        phone: "",
        password: ""
    };
    

    const { errors, status } = useAppSelector(state => state.auth)

    const [errMsg, setErrMsg] = useState<string | null>(null);

    const [pinVisibility, setPinVisibility] = useState(true);

    const [loader, setLoader] = useState(false);

    const [isKeyboardVisible, setKeyboardVisible] = useState(false);


    const wait = (timeout: number) => {
        return new Promise(resolve => setTimeout(resolve, timeout));
    };

    const waitTime = useCallback((msg: string) => {
        wait(1000).then(() => {
            setLoader(false);
            setErrMsg(msg);
            Toast.show({
                type: 'error',
                position: 'top',
                topOffset: 50
            })
        });
        wait(5000).then(() => {
            dispatch(cleanup())
            setErrMsg(null);
        });

    }, []);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true);
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false);
            }
        );
        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        }
    }, []);

    useEffect(() => {
        if (status === "failed" && errors?.msg) {
            waitTime(errors.msg);
        }
    }, [errors]);


const getTokenNew = async () => {
  const messaging = getMessaging(getApp());  // ✅ Use modular API
  const token = await getToken(messaging);
  console.log("the device token odimnobi", token)
};

    // Dismiss Keyboard
    const dismissKeyboard = () => Keyboard.dismiss();

    // Show Password
    const showPin = () => setPinVisibility(!pinVisibility)

    // Submit Login Data
    // const submit = async (data: Login) => {
    //     getTokenNew()
    //     setErrMsg(null);
    //     setLoader(true)
    //     await dispatch(login(data));
    // };

        const submit = async (data: Login) => {
            console.log("this is the data", data)
           
            setErrMsg(null);
            setLoader(true)
            dispatch(login(data))
            .unwrap()
              .then((suc) => {
               
                getTokenNew()
                setLoader(false);
            })
            .catch(err => {
              // console.log(err.msg, "err")
              setLoader(false)
              waitTime(err.msg);
            })
          };

    const forgotPwdScreen = () => props.navigation.navigate("ForgotPin");

    return (
        <View>
            <StatusBar hidden />

            <ImageBackground style={styles.driverImg} source={require("Asset/image/driver.png")} />

            <LinearGradient colors={['#00319D', 'transparent']}
                style={{
                    backgroundColor: 'transparent',
                    position: 'absolute', top: 0, bottom: 100, left: 0, right: 0,
                }} />

            <View style={styles.logoCover}>
                <Image style={styles.logoImg} source={require("Asset/image/rh_logo_splashscreen.png")} />
                <Text style={styles.driverText}>Driver</Text>
            </View>

            <View style={[isKeyboardVisible ? styles.keyboardActive : styles.bottomSheet]}>

                <View style={styles.topCationCover}>
                    <Text style={styles.captionBg}>Welcome Back</Text>
                    <Text style={styles.captionSm}>LOG IN TO CONTINUE</Text>
                </View>

                {errMsg ? <Toast config={ErrToast(errMsg)} /> : null}

                <KeyboardAwareScrollView 
                resetScrollToCoords={{ x: 0, y: 0 }} 
                contentContainerStyle={styles.keyboardStyle} 
                scrollEnabled>

                <ScrollView 
                showsVerticalScrollIndicator={false} 
                contentContainerStyle={[styles.scrollStyle]}>

                        <View style={styles.inputCover}>

                            <TouchableWithoutFeedback onPress={dismissKeyboard}>

                                <View>
                                    <FormikValidator
                                        initialValues={loginState}
                                        validationSchema={loginSchema}
                                        onSubmit={(values, actions) => {
                                            submit(values)
                                            actions.resetForm({
                                                values: {
                                                 password: '',
                                                 phone:values.phone
                                                },
                                              });
                                        }}>

                                        {(props: FormikProps<Login>) => (
                                            <View>
                                                <InputField
                                                    title="Phone Number"
                                                    placeholder="234809XXXXXXX"
                                                    placeholderTextColor="#757575"
                                                    keyboardType="number-pad"
                                                    name="phone"
                                                    {...props}
                                                />

                                                <InputField
                                                    title="4 digit pin"
                                                    placeholder="****"
                                                    placeholderTextColor="#757575"
                                                    keyboardType="number-pad"
                                                    secureTextEntry={pinVisibility}
                                                    name="password"
                                                    {...props}
                                                    visibility={pinVisibility ? "SHOW" : "HIDE"}
                                                    onPress={showPin}
                                                />
                                             
                                                <View style={styles.btnView}>
                                                    <BtnLg title="CONTINUE" onPress={props.handleSubmit} />
                                                </View>

                                            </View>

                                        )}

                                    </FormikValidator>

                                    <View style={styles.forgotPswdView}>
                                        <View>
                                            <Icon name="help-circle" color="#757575" size={16} />
                                        </View>
                                        <TouchableOpacity onPress={forgotPwdScreen}>
                                            <Text style={styles.forgotPswTitle}>Forgot your PIN?</Text>
                                        </TouchableOpacity>
                                    </View>

                                </View>
                            </TouchableWithoutFeedback>
                        </View>
                   
                </ScrollView>
                </KeyboardAwareScrollView>

            </View>
            <Loader visible={loader} />
        </View >
    )
};

export default Onboarding;
