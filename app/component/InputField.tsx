import React, { FC } from "react";
import {
    TextInput, ColorValue, KeyboardTypeOptions,
    Text, View, TouchableOpacity,ViewStyle
} from "react-native";

import styles from "./style";

interface Props {
    labelView?:ViewStyle;
    style?:ViewStyle;
    keyboardType: KeyboardTypeOptions | undefined;
    secureTextEntry?: boolean;
    placeholder: string;
    placeholderTextColor: ColorValue | undefined;
    editable?: boolean;
    multiline?: boolean;
    numberOfLines?: number;
    maxLength?: number
    title: string
    name: string,
    touched: {
        [key: string]: boolean
    },
    errors: {
        [key: string]: string
    };
    values: {
        [key: string]: string
    };
    handleBlur: (e: any) => void;
    setFieldValue: (arg0: string, arg1: any) => void;
    setFieldTouched: (arg0: string, arg1: boolean, arg2: boolean) => void;
    visibility?: string;
    onPress?: () => void
}


const InputField: FC<Props> = (props) => {

    const { title, placeholder, touched, errors, name,
        handleBlur, setFieldValue, setFieldTouched, visibility, onPress, values } = props;

    const hasError = errors[name] && touched[name];

    return (
        <>
            <View style={[styles.inputHolder, hasError ? styles.inputErrHolder : null]}>
                <View style={[styles.labelView, props?.labelView]}>
                    <Text style={styles.label}>{title}</Text>
                </View>
                <View style={props.visibility !== undefined && styles.pinInputView}>
                    <TextInput
                        onChangeText={(val) => {
                            setFieldValue(name, val)
                            setFieldTouched(name, true, false);
                        }}
                        onBlur={() => handleBlur(name)}
                        keyboardType={props.keyboardType}
                        secureTextEntry={props?.secureTextEntry}
                        value={values[name]}
                        style={props.visibility !== undefined ? styles.pinLabel : styles.label2}
                        placeholder={placeholder}
                        placeholderTextColor={props.placeholderTextColor}
                        editable={props?.editable}
                        multiline={props?.multiline}
                        numberOfLines={props?.numberOfLines}
                        maxLength={props?.maxLength}
                    />

                    {props.visibility !== undefined &&
                        <TouchableOpacity onPress={onPress}>
                            <Text style={styles.showTextPin}>{visibility}</Text>
                        </TouchableOpacity>}
                </View>
            </View>

            {hasError && <View style={styles.inputErrView}>
                <Text style={styles.inputErrText}>{errors[name]}</Text>
            </View>}
        </>

    )
};

export default InputField;