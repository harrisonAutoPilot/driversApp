import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import Icon from "react-native-vector-icons/Feather";

import styles from "./style";
import { DeliveryData } from "Store/Redux-Types";


type PendingProps = {
  navigation: any;
  destinations: DeliveryData[]
}

const UnderWay = ({ navigation, destinations }: PendingProps) => {

  const showOngoingDetails = (item: DeliveryData) => {
    navigation.navigate("OngoingDelivery", { item })
  };

  const List = ({ item }: { item: DeliveryData }) => {
    // ✅ FIXED: Add null checks to prevent crashes
    const storeName = item?.store?.name || 'Unknown Store';
    const storeAddress = item?.store?.address || 'Address not available';
    
    return (
      <TouchableOpacity style={styles.listView} onPress={() => showOngoingDetails(item)}>
        <View style={{ width: "85%" }}>
          <Text style={styles.storeAddress}>{storeName}, {storeAddress}</Text>
          {item?.distance &&
            <Text style={styles.storeAddress}>{item.distance} KM</Text>
          }
        </View>
        <Icon name="chevron-right" color="#727272" size={21} />
      </TouchableOpacity>
    )
  };

  return (
    <>
      <View style={styles.deliveryStateCover}>
        <Text style={styles.deliveryStateText}>Delivery Underway ({destinations.length})</Text>
      </View>

      <FlatList
        data={destinations}
        renderItem={List}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={{ height: 25 }} />}
        bounces={false}
      />
    </>
  )
};



export default UnderWay