import React from "react";
import { View,Text, Image,Animated, Easing, StatusBar } from "react-native";
import Modal from "react-native-modal";

import styles from "./style";


const EmptyReturnDelivery = () => {
return (
    <View style={styles.emptyCover}>
        <View >
            <Image source={require("Asset/image/colorTruck.png")} style={styles.emptyImg} />
        </View>
        <Text style={styles.emptyTextBg}>No Return Delivery</Text>
        <Text style={styles.emptyTextSm}>Check back to see any new return deliveries</Text>
    </View>
);
};

export default EmptyReturnDelivery