import React, { FC } from "react";
import { View, Text, TouchableOpacity} from "react-native";
import { useAppSelector } from 'Store/Hooks';

import styles from "./styles";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

interface PendingProps {
  pendingList: () => void;
}

const PendingTab: FC<PendingProps> = (props) => {
  const { pendingDelivery } = useAppSelector((state) => state.delivery);

  return (
    <TouchableOpacity
      onPress={props.pendingList}
      style={styles.bottomSheet2}
    >
        <View style={styles.deliveryStatusCoverZ}>
          <Text style={styles.deliveryStatusTextZ}>Pending Deliveries</Text>
          <View style={styles.countCover}>
            <Text style={styles.countText}>{pendingDelivery.meta.total}</Text>
          </View>
        </View>
        <View style={styles.arrowCover}>
          <Icon name="chevron-double-up" size={22} color="#212121"/>
        </View>
    </TouchableOpacity>


  );
}
export default PendingTab