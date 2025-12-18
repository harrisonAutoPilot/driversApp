import { View, Modal } from 'react-native'
import React from 'react';
import { ActivityIndicator } from 'react-native-paper';
import styles from './style';

interface Prop {
  visible: boolean
}

export default function Loader({visible}: Prop) {
  return (
     <Modal transparent visible={visible} animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <ActivityIndicator size={48} color="#000" />
        </View>
      </View>
    </Modal>
  )
}

