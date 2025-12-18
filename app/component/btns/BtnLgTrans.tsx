import React, {FC} from "react";
import { Text, TouchableOpacity,  ImageStyle,
    StyleProp,
    ViewStyle} from "react-native";
import styles from "./style";


interface BtnLgTransProps {
    style: StyleProp<ViewStyle>;
    styles: StyleProp<ViewStyle>;
    title:string;
onPress: () => void;
}

const BtnLgTrans : FC <BtnLgTransProps> = (props) => {
    return (
        <TouchableOpacity style={props.style === undefined ? styles.btnLgTrans : props.style} onPress={props.onPress}>
            <Text style={props.styles === undefined ? styles.btnText : props.styles}>{props.title}</Text>
            
        </TouchableOpacity>
    )
};

export default BtnLgTrans