import React, { FC } from "react";
import { View,Text, Image,Animated, Easing, StatusBar } from "react-native";
import Modal from "react-native-modal";

import styles from "./style";

type Props = {
    
}

const EmptyDelivery : FC = (props) => {
return (
    <View style={styles.emptyCover}>
        <View >
            <Image source={require("Asset/image/colorTruck.png")} style={styles.emptyImg} />
        </View>
        <Text style={styles.emptyTextBg}>No Delivery</Text>
        <Text style={styles.emptyTextSm}>Check back to see any new deliveries</Text>
    </View>
);
};

export default EmptyDelivery