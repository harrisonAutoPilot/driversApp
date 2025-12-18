import React, { FC } from "react";
import { View, Text, ViewStyle } from "react-native";
import Icon from 'react-native-vector-icons/Feather';

import globalStyles from "./GlobalStyle";

interface Props {
    title:string | null,
   styles?: ViewStyle
    
}

const SuccessMsg: FC<Props> = (props) => {
    return (
        <View style={[globalStyles.successMainView, props.styles]}>
            <View style={globalStyles.successMsgIcon}>
                <Icon name="check" color="rgba(67, 160, 71, 1)" size={14} />
            </View>
            <View style={globalStyles.successInnerView} />
            <Text style={globalStyles.successText}>{props.title}</Text>
        </View>
    )
};

export default SuccessMsg