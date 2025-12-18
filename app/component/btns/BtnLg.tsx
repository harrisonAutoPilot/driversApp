import React, { FC } from "react";
import { Text, TouchableOpacity, StyleProp, TextStyle} from "react-native";
import styles from "./style";


interface BtnLgProps {
style?: StyleProp<TextStyle> ;
styles?: StyleProp<TextStyle>;
title: string;
onPress: () => void;
}

const BtnLg: FC<BtnLgProps> = (props) => {
    const {title, style}  = props
    return (
        <TouchableOpacity style={style === undefined ? styles.btnLg : style} onPress={props.onPress}>
            <Text style={props.styles === undefined ? styles.btnText : props.styles}>{title}</Text>
        </TouchableOpacity>
    )
};

export default BtnLg