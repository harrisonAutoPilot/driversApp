import React from "react";
import { Text, TouchableOpacity, StyleProp, TextStyle, ViewStyle } from "react-native";
import styles from "./style";


type Props = {
    onPress: () => void
    title: string
    styles: StyleProp<TextStyle>
    style: StyleProp<ViewStyle>
};


const AuthBtn = (props: Props) => {
    return (
        <TouchableOpacity style={props.style === undefined ? styles.btn : props.style} onPress={props.onPress}>
            <Text style={props.styles === undefined ? styles.btnText : props.styles}>{props.title}</Text>
        </TouchableOpacity>
    )
};

export default AuthBtn