import React, { FC, useState, useEffect, useCallback } from "react";
import { View, Text, Image, TouchableWithoutFeedback, Keyboard, ImageBackground } from "react-native";
import { InferType } from "yup";
import { FormikProps } from "formik";
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Toast from "react-native-toast-message";


import { forgotPinSchema } from "Helper/Schema";
import { BtnLg, FormikValidator, InputField, ForgotPinHeader, SuccessMsg } from "Component/index";
import styles from "./style";
import Loader from "Screen/Loader";
import { forgotPin } from "Request/Auth";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import { UnAuthenticatedStackType } from "Navigation/Types";
import globalStyles from "Component/GlobalStyle";
import { cleanup } from "Store/Auth";


//Forgot Pin Type
type ForgotPinType = InferType<typeof forgotPinSchema>;
type Props = NativeStackScreenProps<UnAuthenticatedStackType, 'ForgotPin'>;

const ForgotPin: FC<Props> = (props) => {
    const dispatch = useAppDispatch()

    // Forgot Pin InitialState
    const forgotPinState: ForgotPinType = {
        phone: ""
    };

    const [errMsg, setErrMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [loader, setLoader] = useState(false);
    const { errors, status } = useAppSelector(state => state.auth)

    useEffect(() => {
        if (status === "failed" && errors?.msg) {
            waitTime(errors?.msg, "");
        } else if (status === "success") {
            waitTime("", "Reset PIN sent to your email");
        }
    }, [status]);

    useEffect(() => {
        return () => {
            dispatch(cleanup())
        }
    
    }, []);

    // Dismiss Keyboard
    const dismissKeyboard = () => Keyboard.dismiss();

    // Error Toast
    const toastConfig = {
        error: () =>
        (
            <View style={[globalStyles.errMainView]}>
                <Text style={globalStyles.failedResponseText}>{errMsg}</Text>
            </View>
        ),
        tomatoToast: () => (
            <SuccessMsg title={successMsg} />
        )
    };

    // Submit Forgot Pin Data
    const submit = async (data: ForgotPinType) => {
        setErrMsg("");
        setLoader(true)
        await dispatch(forgotPin(data));
    };

    const wait = (timeout: number) => {
        return new Promise(resolve => setTimeout(resolve, timeout));
    };

    const waitTime = useCallback((err: string, suc: string) => {
        wait(1000).then(() => {
            setLoader(false);
            setErrMsg(err);
            setSuccessMsg(suc);
            if (suc) {
                setErrMsg("")
                Toast.show({
                    type: 'tomatoToast',
                    visibilityTime: 5000,
                    autoHide: true,
                    position: 'top',
                    topOffset: 0
                })
            } else {
                setSuccessMsg("");
                Toast.show({
                    type: 'error',
                    visibilityTime: 5000,
                    autoHide: true,
                    position: 'top',
                    topOffset: 0
                })
            }

        });

        wait(5000).then(() => { dispatch(cleanup()) })
    }, []);

    const goBack = () => props.navigation.navigate("Login")

    return (
        <View style={styles.mainBody}>
            <ForgotPinHeader
                statusBarBackgroundColor="#fff"
                mainView={styles.mainViewBackground}
                onPress={goBack}
                barStyle="dark-content"
                color="#000"
            />

            <View style={styles.subBody}>

                <View style={styles.logoImgView}>
                    <Image source={require("Asset/image/rh_logo.png")} style={styles.logoImg} />
                </View>

                {errMsg ? <Toast config={toastConfig} /> : null}
                {successMsg ? <Toast config={toastConfig} /> : null}
                <View>
                    <Text style={styles.onboardTitle}>Recover my PIN</Text>
                </View>

                <TouchableWithoutFeedback onPress={dismissKeyboard}>
                    <View>

                        <FormikValidator
                            initialValues={forgotPinState}
                            validationSchema={forgotPinSchema}
                            onSubmit={(values, actions) => {
                                submit(values)
                                actions.resetForm();
                            }}
                        >
                            {(props: FormikProps<ForgotPinType>) => (
                                <View>
                                    <InputField
                                        title="Phone Number"
                                        placeholder="234809XXXXXXX"
                                        placeholderTextColor="#757575"
                                        keyboardType="number-pad"
                                        name="phone"
                                        {...props}
                                    />

                                    <View style={styles.btnContainer}>
                                        <BtnLg title="Send SMS Verification" onPress={props.handleSubmit} />
                                    </View>
                                </View>
                            )}

                        </FormikValidator>
                    </View>
                </TouchableWithoutFeedback>
            </View>

            <ImageBackground source={require("Asset/image/login.png")} style={styles.loginImg} />
            <Loader visible={loader} />
        </View>
    )
};

export default ForgotPin;
