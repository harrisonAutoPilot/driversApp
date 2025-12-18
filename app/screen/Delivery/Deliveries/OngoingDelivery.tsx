import React, { FC, useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ListRenderItem,
  RefreshControl,
  TextInput
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

import styles from "./style";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import DeliveryPlaceholder from "./DeliveryPlaceholder"
import { getOngoingDeliveries, searchOngoingDeliveries } from "Request/Delivery";
import { DeliveryData } from "Store/Redux-Types";
import { NavigationProps, PendingCardProps } from "../Types";
import { cleanSearchOngoing } from "Store/Delivery";
import EmptyDelivery from "./Empty";

const OngoingDelivery: FC<NavigationProps> = (props) => {

  const dispatch = useAppDispatch();

  const [refreshing, setRefreshing] = useState(false);
  const [searching, setSearching] = useState(false);

  const { onGoingDelivery, onGoingDeliveryStatus, status, searchOngoing, searchOngoingStatus } = useAppSelector((state) => state.delivery);

  const redirectToNavigationDetail = (item: DeliveryData) => props.navigation.navigate("OngoingDelivery", { item });

  const refreshOngoingDelivery = useCallback(() => {
    setRefreshing(true);
    dispatch(getOngoingDeliveries())
      .unwrap()
      .then(() => {
        setRefreshing(false);
      })
      .catch(err => {
        setRefreshing(false);
       })
  }, []);

  const search = (text: string) => {
    setSearching(true);
    dispatch(cleanSearchOngoing());
    dispatch(searchOngoingDeliveries({ searchText: text}));
  };

  const PendingCard: FC<PendingCardProps> = ({ image, item, title, onPress }) => (
    <TouchableOpacity style={styles.cardCover} onPress={onPress}>
      <View style={styles.imgCover}>
        <Image source={image} style={styles.truckImg} />
      </View>
      <View style={styles.contentCover}>
        <Text style={styles.routeName} numberOfLines={1}>{item.store.name}</Text >
        <Text style={styles.routeStatus}>{title} {item?.pivot?.delivered_at}</Text>
        <Text style={styles.routeStatus}>{item?.ref_no}</Text>
        {item?.distance &&
        <Text style={styles.routeStatus}>{item?.distance}KM</Text>
}
      </View>
      <View style={styles.priceCover} />
    </TouchableOpacity>
  );

  const List: ListRenderItem<DeliveryData> = ({ item }) => {
    return (
      <View>
        {item.pivot.status === 2 ?
          <PendingCard
            image={require("Asset/image/enroute.png")}
            title="En-route"
            item={item}
            onPress={() => redirectToNavigationDetail(item)
            }
          />
          :
          <EmptyDelivery />}
      </View>
    )
  };

  const Footer = () => (
    <View style={{ height: 50 }} />
  );

  return (
    <View style={styles.container}>

      {onGoingDelivery?.data.length > 0 &&
        <View style={styles.textInputView}>
          <Icon name="search" color="#616161" size={18} />
          <TextInput
            style={styles.textInput}
            placeholder="Search"
            placeholderTextColor="#9E9E9E"
            onChangeText={(text) => {
              if (!text) return setSearching(false)
              return search(text.toLowerCase())
            }}
          />
        </View>}

      {(onGoingDeliveryStatus === "pending" || onGoingDeliveryStatus === "idle") 
      || ((searchOngoingStatus === "pending" || searchOngoingStatus === "idle") && searching)
      ?
        <DeliveryPlaceholder /> :
        <FlatList
          showsVerticalScrollIndicator={false}
          data={searching ? searchOngoing.data : onGoingDelivery?.data}
          keyExtractor={item => item.id.toString()} renderItem={List}
          ListFooterComponent={Footer}
          ListEmptyComponent={EmptyDelivery}
          refreshControl={<RefreshControl refreshing={refreshing}
            onRefresh={refreshOngoingDelivery} />}
        />
      }
    </View>
  )
};

export default OngoingDelivery;
