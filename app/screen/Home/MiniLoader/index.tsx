import React, { FC } from "react";
import { View, Text } from "react-native";


import styles from "./style";



const MiniLoader: FC = () => {


  return (

    <View style={styles.body5}>
      <View style={styles.fixedSheet}>
        <View style={styles.innerSheet}>
          <View style={styles.topSheet}>
            <View style={styles.deliveryStateCover}>
              <View style={styles.smLIneCover}>
                <View style={styles.smLine1} />
                <View style={styles.smLine1} />
              </View>

            </View>
            <View style={styles.mdLine} />
            <View style={styles.mdLine} />
            <View style={styles.mdLine} />
          </View>

        </View>
      </View>


    </View>

  )
};



export default MiniLoader

