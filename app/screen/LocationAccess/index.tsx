import React, { FC } from "react";
import Modal from "react-native-modal"
import { View, Text, Image, TouchableOpacity } from "react-native";

import styles from "./style";


type Props = {
  locationAccess: boolean
  checkPermission: () =>  void
}


const LocationAccess: FC<Props> = (props) => {

  return (
    <Modal
      isVisible={props.locationAccess}
      animationIn="slideInUp"
      animationInTiming={300}
      animationOut="slideOutDown"
      animationOutTiming={300}
      useNativeDriver={false}
      hasBackdrop={true}
      coverScreen={true}
    >

      <View style={styles.innerCover}>

        <View style={styles.inner}>
          <Image source={require("Asset/image/MapPinLine.png")} style={styles.wifiImg} />
          <View style={styles.textCover}>
            <Text style={styles.bigText}>Location Access</Text>
            <Text style={styles.smText}>We need location permission so we can access your current location during delivery</Text>
          </View>


        </View>

        <TouchableOpacity style={styles.btnCover} onPress={props.checkPermission}>
          <Text style={styles.btnText}>REFRESH PERMISSION</Text>
        </TouchableOpacity>

      </View>

    </Modal>
  )
};

export default LocationAccess;