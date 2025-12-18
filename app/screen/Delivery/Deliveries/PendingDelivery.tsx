import React, { FC, useState, useCallback, SetStateAction, } from "react";
import { View, Text, FlatList, TouchableOpacity, ListRenderItem, ActivityIndicator, RefreshControl, TextInput } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import MIcon from "react-native-vector-icons/MaterialIcons";
import Toast from "react-native-toast-message";

import styles from "./style";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import { getPendingDeliveries, searchPendingDeliveries } from "Request/Delivery";
import { ErrToast } from "Component/index";
import { DeliveryData } from "Store/Redux-Types";
import DeliveryPlaceholder from "./DeliveryPlaceholder";
import { NavigationProps } from "../Types";
import EmptyDelivery from "./Empty";
import { cleanPendingDelivery, cleanSearchPending } from "Store/Delivery";

interface Props extends NavigationProps {
  start: () =>  void
  setIds: (ids: SetStateAction<Array<number>>) => void
}

const PendingDelivery: FC<Props> = ({start, setIds, navigation}) => {

  const dispatch = useAppDispatch();

  const { pendingDelivery, pendingStatus, searchPending, searchPendingStatus, onGoingDelivery } = useAppSelector((state) => state.delivery);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchLoading, setSearchLoading] = useState(true);
  const [tripIds, setTripIds] = useState([] as Array<number>);

  const redirectToNavigationDetail = (item: DeliveryData) => {
    navigation.navigate("PendingDetails", { item })
  };




  const loadMore = () => {
    setLoading(false);
    dispatch(getPendingDeliveries({ id: pendingDelivery.meta.current_page + 1 }));
  };

  const refreshPendingDelivery = useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    dispatch(cleanPendingDelivery());
    dispatch(getPendingDeliveries({ id: 1 }))
      .unwrap()
      .then(() => {
        setRefreshing(false);
      })
      .catch(err => { })
  }, []);

  
  const search = (text: string) => {
    setSearchLoading(true);
    setSearching(true);
    setSearchText(text);
    dispatch(cleanSearchPending());
    dispatch(searchPendingDeliveries({ searchText: text, pageNo: 1 }))
  };

  const searchMore = () => {
    setSearchLoading(false);
    dispatch(searchPendingDeliveries({ searchText, pageNo: searchPending.meta.current_page + 1 }))
  };

  const selectTrip = (id: number) => {
    if (tripIds.includes(id)) {
      const remove = tripIds.filter((ids) => ids !== id)
      setTripIds(remove);
      setIds(remove)
    } else {
      if (tripIds.length > 10) {
        Toast.show({
          type: 'error',
          position: 'top',
          topOffset: 50
        })
      } else {
        setTripIds([...tripIds, id])
        setIds([...tripIds, id])
      }
    }
  };

  const List: ListRenderItem<DeliveryData> = ({ item }) => {
    return (
      <View style={styles.cardCover} >
        <TouchableOpacity style={[styles.checkbox, tripIds.includes(item.id) && styles.checkboxActive]} onPress={() => selectTrip(item.id)}>
          {tripIds.includes(item.id) &&
            <Icon name="check" size={14} color="#fff" />
          }
        </TouchableOpacity>
        <TouchableOpacity onPress={() => redirectToNavigationDetail(item)} style={styles.contentCover}>
          <Text style={styles.routeName} numberOfLines={1}>{item.store.name}</Text>
          <Text style={styles.routeStatus}>PENDING</Text>
          <Text style={styles.routeStatus}>{item?.ref_no}</Text>
        </TouchableOpacity>
        <View style={styles.priceCover} />
      </View>
    )
  };

  const Footer = () => (
    <View style={{ height: 50 }}>
      {pendingStatus === "pending" || searchPendingStatus === "pending" &&
        <ActivityIndicator color="#3858CF" />}
    </View>
  );


  return (
    <View style={styles.container}>
      {pendingDelivery.data.length > 0 &&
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
      {tripIds.length > 10 ? <Toast config={ErrToast("Maximum number of trips selected")} /> : null}

      {((pendingStatus === "pending" || pendingStatus === "idle") && (loading))
        ||
        ((searchPendingStatus === "pending" || searchPendingStatus === "idle") && searching && searchLoading) ?

        <DeliveryPlaceholder /> :

        <FlatList
          showsVerticalScrollIndicator={false}
          data={searching ? searchPending.data : pendingDelivery.data}
          keyExtractor={item => item.id.toString()}
          renderItem={List}
          ListEmptyComponent={EmptyDelivery}
          ListFooterComponent={Footer}
          onEndReachedThreshold={0.8}
          onEndReached={() => {
            if (pendingDelivery.meta.current_page < pendingDelivery.meta.last_page && !searching) {
              loadMore()
            } else if (searchPending.meta.current_page < searchPending.meta.last_page && searching) {
              searchMore()
            }
          }}
          refreshControl={<RefreshControl
            refreshing={refreshing}
            onRefresh={refreshPendingDelivery} />}
        />
      }
      {onGoingDelivery.data.length === 0 && pendingDelivery.data.length > 0 &&
        <TouchableOpacity style={styles.startBtn} onPress={start}>
          <Text style={styles.startText}>START ALL</Text>
          <View style={styles.startIcon}>
            <MIcon name="play-arrow" size={16} color="#3858CF" />
          </View>
        </TouchableOpacity>
      }

    </View>

  )
};

export default PendingDelivery;


