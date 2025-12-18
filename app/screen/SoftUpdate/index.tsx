import React from "react";
import { View, Text, Image, Linking, Alert, Platform} from "react-native";
import Modal from "react-native-modal";


import styles from "./style";
import { BtnLg } from "Component/index";


const SoftUpdate = () => {

  const redirectToPlaystore = () => {

    const URL = Platform.OS === "android" ? 
    "https://play.google.com/store/apps/details?id=com.remedialdriver&hl=en&gl=US" :
    "https://apps.apple.com/us/app/remedial-health/id1636889565";

    Linking.openURL(URL)
      .then(() => {
        console.log('Link Opened');
      })
      .catch(() => {
        Alert.alert('An error occurred');
      });
    }

  return (
    <Modal
      isVisible={true}
      animationIn="slideInUp"
      animationInTiming={300}
      animationOut="slideOutDown"
      animationOutTiming={300}
      useNativeDriver={false}
      hasBackdrop={true}
      backdropColor="#000"
      backdropOpacity={0.8}
      coverScreen={true}
    >
      <View style={styles.main}>
        <View style={styles.innerCover}>

        <Image source={require("Asset/image/rh_logo.png")} style={styles.wifiImg} />

          <View style={styles.textCover}>

            <Text style={styles.bigText}>A new version is available</Text>

           <View>
           <Text style={styles.smText}>Performance and stability improvement</Text>
           </View>
          </View>

        </View>
       
        <BtnLg title="UPDATE" style={styles.addressBtn2} styles={styles.btnText}  onPress={redirectToPlaystore}/>
        <Text style={styles.descText}>To use this app, download the latest version</Text>

      </View>
    </Modal>
  )
};

export default SoftUpdate;