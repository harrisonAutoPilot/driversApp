import React, { FC, useState, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, ListRenderItem, ActivityIndicator, RefreshControl, TextInput } from "react-native";
import Icon from "react-native-vector-icons/Feather";

import styles from "./style";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import { getCompletedDeliveries, searchCompletedDeliveries } from "Request/Delivery";
import { DeliveryData } from "Store/Redux-Types";
import DeliveryPlaceholder from "./DeliveryPlaceholder";
import { NavigationProps } from "../Types";
import EmptyDelivery from "./Empty";
import { cleanCompletedDelivery, cleanSearchCompleted } from "Store/Delivery";


const CompletedDelivery: FC<NavigationProps> = (props) => {

  const dispatch = useAppDispatch();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchLoading, setSearchLoading] = useState(true);

  const { completedDelivery, completedStatus, searchCompleted, searchCompletedStatus } = useAppSelector((state) => state.delivery);

  function redirectToNavigationDetail(item: DeliveryData): void {
    props.navigation.navigate("DeliveryDetails", { item })
  };

  const loadMore = () => {
    setLoading(false);
    dispatch(getCompletedDeliveries({ id: completedDelivery.meta.current_page + 1 }));
  };

  const search = (text: string) => {
    setSearchLoading(true);
    setSearching(true);
    setSearchText(text);
    dispatch(cleanSearchCompleted());
    dispatch(searchCompletedDeliveries({ searchText: text, pageNo: 1 }))
  };

  const searchMore = () => {
    setSearchLoading(false);
    dispatch(searchCompletedDeliveries({ searchText, pageNo: searchCompleted.meta.current_page + 1 }))
  };

  const refreshCompletedDelivery = useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    dispatch(cleanCompletedDelivery());
    dispatch(getCompletedDeliveries({ id: 1 }))
      .unwrap()
      .then(() => {
        setRefreshing(false);
      })
      .catch(err => {
        setRefreshing(false);
      })
  }, []);


  const List: ListRenderItem<DeliveryData> = ({ item }) => {
    return (
      <TouchableOpacity onPress={() => redirectToNavigationDetail(item)}>
        <View style={styles.cardCover} >
          <View style={styles.imgCover}>
            <Image source={require("Asset/image/completedRoute.png")} style={styles.truckImg} />
          </View>
          <View style={styles.contentCover}>
            <Text style={styles.routeName} numberOfLines={1}>{item.store.name}</Text>
            <Text style={styles.routeStatus}>DELIVERED {item.pivot.delivered_at}</Text>
            <Text style={styles.routeStatus}>{item?.ref_no}</Text>
          </View>
          <View style={styles.priceCover} />

        </View>
      </TouchableOpacity>
    )
  };

  const Footer = () => (
    <View style={{ height: 50 }}>
      {completedStatus === "pending" || searchCompletedStatus === "pending" &&
        <ActivityIndicator color="#3858CF" />}
    </View>
  );

  return (
    <View style={styles.container}>
      {completedDelivery.data.length > 0 &&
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
        </View>
      }


      {((completedStatus === "pending" || completedStatus === "idle") && loading) 
      || ((searchCompletedStatus === "pending" || searchCompletedStatus === "idle") && searching && searchLoading)
      ?
        <DeliveryPlaceholder /> :
        <FlatList
          showsVerticalScrollIndicator={true}
          scrollEnabled={true}
          data={searching ? searchCompleted.data : completedDelivery.data}
          keyExtractor={item => item.id.toString()}
          renderItem={List}
          ListFooterComponent={Footer}
          ListEmptyComponent={EmptyDelivery}
          onEndReachedThreshold={0.5}
          onEndReached={() => {
            if (completedDelivery.meta.current_page < completedDelivery.meta.last_page && !searching) {
              loadMore()
            } else if (searching && searchCompleted.meta.current_page < searchCompleted.meta.last_page){
              searchMore()
            }
          }}
          refreshControl={<RefreshControl
            refreshing={refreshing}
            onRefresh={refreshCompletedDelivery} />}
        />
      }
    </View>
  )
};

export default CompletedDelivery;



