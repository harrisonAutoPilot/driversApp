import React, { FC, useState, } from "react";
import { View, Text, Image, Pressable, TouchableOpacity} from "react-native";

import Modal from "react-native-modal";
import styles from "./style";


interface ConfirmProps {
  cancelDelivery: boolean;
  returnBack?:() => void;
  confirmCancel:() => void;
  cancelConfirm:() => void;

}




const ConfirmCancel: FC<ConfirmProps> = (props) => {
  const [showRetrieve, setShowRetrieve] = useState(false);


  return (
    <Modal
      isVisible={props.cancelDelivery}
      onBackdropPress={props.returnBack}
      onSwipeComplete={() => setShowRetrieve(false)}
      swipeDirection="left"
      animationIn="slideInUp"
      animationInTiming={300}
      animationOut="slideOutDown"
      animationOutTiming={300}
      useNativeDriver={false}
      hasBackdrop={true}
      backdropColor="#3858CF"
      backdropOpacity={0.2}
      coverScreen={true}>
      <Pressable
        onPress={(event) => {
          if (event.target == event.currentTarget) {
            setShowRetrieve(false);
          }
        }} >
        <View style={styles.body5}>

          <View style={styles.imageHolder}>

            <Image source={require("Asset/image/cancelride.png")} style={styles.rideImg} />
            <Text style={styles.titleText}>Pause Delivery</Text>

          </View>
          <View style={styles.reasonCover}>
            <Text style={styles.reasonText}>Are you sure you want to pause the delivery?</Text>
          </View>
        <View style={styles.cancelContainer}>
          <TouchableOpacity style={styles.cancelBtn} onPress={props.confirmCancel}>
            <Text style={styles.cancelText}>YES</Text>
          </TouchableOpacity>


           <TouchableOpacity style={styles.cancelBtn} onPress={props.cancelConfirm}>
            <Text style={styles.cancelText}>NO</Text>
          </TouchableOpacity>
        </View>

        </View>
      </Pressable>
    </Modal>
  )
};

export default ConfirmCancel
