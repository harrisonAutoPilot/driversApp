import React, { FC } from "react";
import Modal from "react-native-modal"
import { View, Text, Image, } from "react-native";


import styles from "./style";


const Network : FC = () => {

  return (
    <Modal
      isVisible={true}
      animationIn="slideInUp"
      animationInTiming={300}
      animationOut="slideOutDown"
      animationOutTiming={300}
      useNativeDriver={false}
      hasBackdrop={true}
      coverScreen={true}
    >

        <View style={styles.innerCover}>

        <Image source={require("Asset/image/WifiSlash.png")} style={styles.wifiImg} />
          <View style={styles.textCover}>
            <Text style={styles.bigText}>No Internet</Text>
            <Text style={styles.smText}>Pls check your network connection</Text>
          </View>

        </View>

   

    </Modal>
  )
};

export default Network;