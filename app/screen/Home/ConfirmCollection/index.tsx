import React, { FC, useState, } from "react";
import { View, Text, Image, Pressable, TouchableOpacity} from "react-native";

import Modal from "react-native-modal";
import styles from "./style";


interface ConfirmProps {
  confirmCollection: boolean;
  returnBack?:() => void;
  proceed:() => void;


}




const ConfirmCollection: FC<ConfirmProps> = (props) => {
  const [showRetrieve, setShowRetrieve] = useState(false);


  return (
    <Modal
      isVisible={props.confirmCollection}
      onBackdropPress={props.returnBack}
      onSwipeComplete={() => setShowRetrieve(false)}
        // onBackdropPress={closeModal}
      swipeDirection="left"
      animationIn="slideInUp"
      animationInTiming={300}
      animationOut="slideOutDown"
      animationOutTiming={300}
      useNativeDriver={false}
      hasBackdrop={true}
      backdropColor="rgba(52, 52, 52, 0.8)"
      backdropOpacity={0.8}
      coverScreen={true}>
      <Pressable
        onPress={(event) => {
          if (event.target == event.currentTarget) {
            setShowRetrieve(false);
          }
        }} >
        <View style={styles.body5}>

          <View style={styles.imageHolder}>

            <Text style={styles.titleText}>Confirm Collection</Text>
            
          </View>
          <View style={styles.reasonCover}>
            <Text style={styles.reasonText}>Are you sure you have collected this product return?</Text>
          </View>
          {/* <View style={styles.cancelContainer}>

           <TouchableOpacity style={styles.cancelBtn} onPress={props.returnBack}>
            <Text style={styles.cancelText}>NO</Text>
          </TouchableOpacity>
          
           <TouchableOpacity style={styles.cancelBtn} onPress={props.proceed}>
            <Text style={styles.cancelText}>YES, PROCEED</Text>
          </TouchableOpacity>
        </View> */}

         <View style={styles.optionCover}>
             <TouchableOpacity onPress={props.returnBack}>
                <Text style={styles.cancelText}>NO</Text>
              </TouchableOpacity>
           <TouchableOpacity style={styles.confirmCover} onPress={props.proceed}>
              <Text style={styles.confirmText}>YES, PROCEED</Text>
           </TouchableOpacity>
          </View>

        </View>
      </Pressable>
    </Modal>
  )
};

export default ConfirmCollection
