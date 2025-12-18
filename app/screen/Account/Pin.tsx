import React, { useEffect, useState, useCallback, FC } from "react";
import { View, Text, TouchableWithoutFeedback, Keyboard } from "react-native";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import Toast from 'react-native-toast-message';
import { InferType } from "yup";
import { FormikProps } from "formik";


import styles from "./style";
import { BtnLg, FormikValidator, InputField, SuccessMsg } from "Component/index";
import { changePinSchema } from "Helper/Schema";
import { updateUserPassword } from "Request/Auth";
import { cleanup } from "Store/Auth";
import Loader from "Screen/Loader";
import globalStyles from "Component/GlobalStyle";
import { UpdatePasswordProp, PropId } from "Request/Types";



type Pin = InferType<typeof changePinSchema>;

const Pin: FC = () => {

    const dispatch = useAppDispatch();

    const [errMsg, setErrMsg] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [pinVisibility, setPinVisibility] = useState(true);
    const [loader, setLoader] = useState(false);

    const { errors, user, update, updateMsg } = useAppSelector((state) => state.auth);

    useEffect(() => () => { dispatch(cleanup())}, []);

    const dismissKeyboard = () => Keyboard.dismiss();

    const changePinState = {
        current_password: "",
        new_password: "",
        retype_password: ""
    };

    const showPin = () => {
        setPinVisibility(!pinVisibility)
    };

    const wait = (timeout: number) => {
        return new Promise(resolve => setTimeout(resolve, timeout));
    };

    const waitTime = useCallback((err: string, suc: string) => {
        wait(500).then(() => {
            setLoader(false);
            setErrMsg(err);
            setSuccessMsg(suc);
            if (suc) {
                Toast.show({
                    type: 'tomatoToast',
                    visibilityTime: 5000,
                    autoHide: true,
                    position: 'bottom',
                    topOffset: 0
                })
            } else {
                Toast.show({
                    type: 'error',
                    visibilityTime: 5000,
                    autoHide: true,
                    position: 'top',
                    topOffset: 0
                })
            }
        })

        wait(4000).then(() => { dispatch(cleanup()); setErrMsg(null); setSuccessMsg(null) })
    }, []);


    const toastConfig = {
        error: () => (
            <View style={[globalStyles.errMainView, styles.inputOuterView]}>
                <Text style={globalStyles.failedResponseText}>{errMsg}</Text>
            </View>
        ),

        tomatoToast: () => (
            <SuccessMsg title={successMsg} />
        )
    };


    useEffect(() => {
        if (update === "failed" && errors) {
            waitTime(errors.msg, "");
        } else if (update === "success") {
            waitTime("", updateMsg.message);
        }
    }, [update]);


    const submit = async (values: UpdatePasswordProp) => {
        setLoader(true);
        const { new_password, retype_password, current_password } = values;
        const newValues: UpdatePasswordProp & PropId = 
        { new_password, current_password, retype_password, id: user.id };
        
        await dispatch(updateUserPassword(newValues));
    };
    

    return (
        <View style={styles.inputMainHolder}>

            <TouchableWithoutFeedback onPress={dismissKeyboard}>
                <View>

                    <FormikValidator
                        initialValues={changePinState}
                        validationSchema={changePinSchema}
                        onSubmit={(values, actions) => {
                            submit(values)
                            actions.resetForm();
                        }}>

                        {(props: FormikProps<Pin>) => (
                            <View>
                                <View style={styles.responseCover}>
                                    {errMsg ? <Toast config={toastConfig} /> : null}
                                    {successMsg ? <Toast config={toastConfig} /> : null}
                                </View>
                                <View style={styles.inputOuterView}>

                                            <InputField
                                                title="current password"
                                                placeholder="****"
                                                style={styles.innerLabel}
                                                labelView={styles.labelView}
                                                secureTextEntry={pinVisibility}
                                                visibility={pinVisibility ? "SHOW" : "HIDE"}
                                                placeholderTextColor="#757575"
                                                keyboardType="number-pad"
                                                name="current_password"
                                                {...props}
                                                onPress={showPin}

                                            />

                                            <InputField
                                                title="new password"
                                                style={styles.innerLabel}
                                                labelView={styles.labelView}
                                                placeholder="****"
                                                placeholderTextColor="#757575"
                                                keyboardType="number-pad"
                                                secureTextEntry={pinVisibility}
                                                visibility={pinVisibility ? "SHOW" : "HIDE"}
                                                name="new_password"
                                                {...props}
                                                onPress={showPin}

                                            />

                                            <InputField
                                                title="Re-Type New Pin"
                                                labelView={styles.labelView}
                                                style={styles.innerLabel}
                                                placeholder="****"
                                                placeholderTextColor="#757575"
                                                keyboardType="number-pad"
                                                secureTextEntry={pinVisibility}
                                                visibility={pinVisibility ? "SHOW" : "HIDE"}
                                                name="retype_password"
                                                {...props}
                                                onPress={showPin}

                                            />

                                </View>

                                <View style={[styles.btnCover, errMsg || successMsg ? styles.btnCover2 : null]}>
                                    <BtnLg title="Change PIN" onPress={props.handleSubmit}/>
                                </View>

                            </View>
                        )}

                    </FormikValidator>

                </View>

            </TouchableWithoutFeedback>

            <Loader visible={loader} />
        </View>
    )
};

export default Pin;