import React, { FC, useState, useEffect, useCallback } from "react";
import {
  View, Text, Image, FlatList, TouchableOpacity, ListRenderItem,
  ActivityIndicator, RefreshControl, TextInput
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

import styles from "./style";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import DeliveryPlaceholder from "./DeliveryPlaceholder"
import { getAllDeliveries, searchAllDeliveries } from "Request/Delivery";
import { DeliveryData } from "Store/Redux-Types";
import { NavigationProps, PendingCardProps } from "../Types";
import EmptyDelivery from "./Empty";
import { cleanAllDelivery, cleanSearchAll } from "Store/Delivery";


const AllDelivery: FC<NavigationProps> = (props) => {

  const dispatch = useAppDispatch();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchLoading, setSearchLoading] = useState(true);

  const { delivery, status, searchAllStatus, searchAll } = useAppSelector((state) => state.delivery);

  function redirectToNavigationDetail(item: DeliveryData) {
    props.navigation.navigate("PendingDetails", { item });
  };


  const redirectToNavigationDetail2 = (item: DeliveryData) => props.navigation.navigate("DeliveryDetails", { item })
  const redirectToNavigationDetail3 = (item: DeliveryData) => props.navigation.navigate("OngoingDelivery", { item });

  const loadMore = () => {
    setLoading(false);
    dispatch(getAllDeliveries({ id: delivery.meta.current_page + 1 }));
  };

  const refreshAllDelivery = useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    dispatch(cleanAllDelivery());
    dispatch(getAllDeliveries({ id: 1 }))
      .unwrap()
      .then(() => {
        setRefreshing(false);
      })
      .catch(err => {
        setRefreshing(false);
       })

  }, []);

  const search = (text: string) => {
    setSearchLoading(true);
    setSearching(true);
    setSearchText(text);
    dispatch(cleanSearchAll());
    dispatch(searchAllDeliveries({ searchText: text, pageNo: 1 }))
  }

  const searchMore = () => {
    setSearchLoading(false);
    dispatch(searchAllDeliveries({ searchText, pageNo: searchAll.meta.current_page + 1 }))
  }

  const PendingCard: FC<PendingCardProps> = ({ image, item, title, onPress }) => (
    <TouchableOpacity style={styles.cardCover} onPress={onPress}>
      <View style={styles.imgCover}>
        <Image source={image} style={styles.truckImg} />
      </View>
      <View style={styles.contentCover}>
        <Text style={styles.routeName} numberOfLines={1}>{item.store.name}</Text>
        <Text style={styles.routeStatus}>{title} {item?.pivot?.delivered_at}</Text>
        <Text style={styles.routeStatus}>{item?.ref_no}</Text>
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
            onPress={() => redirectToNavigationDetail3(item)} />
          : item.pivot.status === 1 ?
            <PendingCard
              image={require("Asset/image/pendingRoute.png")}
              title="Pending"
              item={item}
              onPress={() => redirectToNavigationDetail(item)} />
            : item.pivot.status === 3 ?
              <PendingCard
                image={require("Asset/image/completedRoute.png")}
                title="Delivered"
                item={item}
                onPress={() => redirectToNavigationDetail2(item)} />
              :
              <PendingCard
                image={require("Asset/image/Group111.png")}
                title="Cancelled"
                item={item}
                onPress={() => redirectToNavigationDetail2(item)} />
        }
      </View>

    )
  };

  const Footer = () => (
    <View style={{ height: 50 }}>
      {status === "pending" || searchAllStatus === "pending" &&
        <ActivityIndicator color="#3858CF" />
        }
    </View>
  );

  return (
    <View style={styles.container}>
      {delivery.data.length > 0 &&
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

      {((status === "pending" || status === "idle") && loading) 
      || ((searchAllStatus === "pending" || searchAllStatus === "idle") && searching && searchLoading)
      ?
        <DeliveryPlaceholder /> :

        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
          data={searching ? searchAll.data : delivery.data}
          keyExtractor={item => item.id.toString()}
          renderItem={List}
          ListFooterComponent={Footer}
          ListEmptyComponent={EmptyDelivery}
          onEndReachedThreshold={0.5}
          onEndReached={() => {
            if (searching && searchAll.meta.current_page < searchAll.meta.last_page){
              searchMore()
            }else if (delivery.meta.current_page < delivery.meta.last_page && !searching) {
              loadMore()
            }
          }}
          refreshControl={<RefreshControl
            refreshing={refreshing}
            onRefresh={refreshAllDelivery} />}
        />
      }
    </View>
  )
};

export default AllDelivery;

