import React, { FC } from "react";
import { View, Text, Image } from "react-native";

import styles from './style';


const ListEmptyComponent : FC = () => {
    return (
    <View style={styles.emptyCover}>
        <View >
            <Image source={require("Asset/image/EmptyCart.png")} style={styles.emptyImg} />
        </View>
        <Text style={styles.emptyTextSm}>Nothing here yet</Text>
    </View>
     
      )
  };
export default ListEmptyComponent;