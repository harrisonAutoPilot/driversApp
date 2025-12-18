import React, { FC } from "react";
import { View } from "react-native";


import styles from "./style";



const PlaceholderLoader: FC = () => {


  return (
    <View>
      <View style={styles.listCover}>
        <View style={styles.imgLine} />
        <View style={styles.orderCoverP}>
          <View style={styles.smLine} />
          <View style={styles.mdLine} />
        </View>

        <View style={styles.tnLine} />
      </View>

      <View style={styles.listCover}>
        <View style={styles.imgLine} />
        <View style={styles.orderCoverP}>
          <View style={styles.smLine} />
          <View style={styles.mdLine} />
        </View>

        <View style={styles.tnLine} />
      </View>

      <View style={styles.listCover}>
        <View style={styles.imgLine} />
        <View style={styles.orderCoverP}>
          <View style={styles.smLine} />
          <View style={styles.mdLine} />
        </View>

        <View style={styles.tnLine} />
      </View>

      
    </View>
  )
};



export default PlaceholderLoader

