import React, { useState, useEffect } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, Pressable } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons"
import Modal from "react-native-modal";
import styles from "./style";
import data from './data';

const EndDeliveryOptionModal = (props) => {
  const [selected, setSelected] = useState(null);

  const closeModal = () => {
    setSelected(null)
    props.returnBack();
  }
  const letsGo = () => {
    props.proceed(selected)
  }

  const selectCategory = id => {
    setSelected(id);
  };
  const RenderItem = ({item}) => {
    return (
      <TouchableOpacity onPress={() => selectCategory(item.id)}>
       {item.id !== selected ?
          <View style={styles.optionBtn}>
                <Icon name="radio-button-unchecked" size={20} color="#000" />
                <Text style={styles.cancelText}>{item?.type}</Text>
          </View>
          :
          <View style={styles.optionBtnActive}>
                <Icon name="radio-button-checked" size={20} color="#3353CB" />
                <Text style={styles.cancelTextActive}>{item?.type}</Text>
          </View> }
      </TouchableOpacity>
    );
  }


  return (
    <Modal
      isVisible={props.logoutModal}
      onBackdropPress={closeModal}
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
      <Pressable style={styles.outsideModal}
        onPress={(event) => {
          if (event.target == event.currentTarget) {
            setShowPaymentOption(false);
          }
        }} >
       <View style={styles.container}>
     <View style={styles.logoCover}>
        <Image 
          source={require("Asset/image/delivery-truck2.png")}
          style={styles.logoImg}
          />
     </View>
          <View style={styles.captionCover}>
            <Text style={styles.captionText}>Where are you?</Text>
            {/* <Text style={styles.captionTextSm}>Are you sure you want to sign out of your Remedial Helath Account?</Text> */}
          </View>  
        

              <FlatList
                  data={data}
                  vertical
                  renderItem={RenderItem}
                  keyExtractor={item => item.id}
                />
        
           <View style={styles.optionCover}>
            <TouchableOpacity style={styles.cancelBtn} onPress={closeModal}>
                <Text style={styles.cancelText}>Cancel</Text>
             </TouchableOpacity>
             {selected ?
            <TouchableOpacity style={styles.confirmCover} onPress={letsGo}>
               <Text style={styles.confirmText}>Complete</Text>
           </TouchableOpacity>
           :
           <View style={styles.confirmCoverGray} >
           <Text style={styles.confirmText}>Complete</Text>
       </View>
           }
          </View>

        </View>
      </Pressable>
    </Modal>
  )
};

export default EndDeliveryOptionModal