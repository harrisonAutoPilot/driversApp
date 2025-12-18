import React, { FC, useState, useCallback, SetStateAction, } from "react";
import { View, Text, FlatList, TouchableOpacity, ListRenderItem, ActivityIndicator, RefreshControl, TextInput } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import MIcon from "react-native-vector-icons/MaterialIcons";
import Toast from "react-native-toast-message";

import styles from "./style";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import {getAllReturnDeliveries } from "Request/Delivery";
import { ErrToast } from "Component/index";
import { ReturnDeliveryData, ReturnData } from "Store/Redux-Types";
import DeliveryPlaceholder from "./DeliveryPlaceholder";
import { NavigationProps } from "../Types";
import EmptyReturnDelivery from "./EmptyReturn";
import {  cleanAllReturnDelivery } from "Store/Delivery";

interface Props extends NavigationProps {
  start: () =>  void
  setIds: (ids: SetStateAction<Array<number>>) => void
}

const ReturnDelivery: FC<Props> = ({start, setIds, navigation}) => {

  const dispatch = useAppDispatch();

  const {returnDeliveryData, returnDeliveryStatus } = useAppSelector((state) => state.delivery);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [result, setResult] = useState({});
  const [searchLoading, setSearchLoading] = useState(true);
  const [tripIds, setTripIds] = useState([] as Array<number>);

  // const redirectToNavigationDetail = (item: DeliveryData) => {
  //   navigation.navigate("PendingDetails", { item })
  // };

  const redirectToNavigationDetail = (item: ReturnData) => {
    if(item?.transit_status_text == 'pending collection'){
        navigation.navigate("ReturnDetails", { item })
    }else if(item?.transit_status_text == 'en route to pickup location'){
      navigation.navigate("ReturnDetailsEnroute", { item })
    }else if(item?.transit_status_text == 'collected and en route to warehouse'){
      navigation.navigate("ReturnDetailsEnrouteWareHouse", { item })
    }else{
      console.log("non of the above")
    }
    
  };

// console.log("this is the return data", returnDeliveryData)



  const loadMore = () => {
    setLoading(false);
    dispatch(getAllReturnDeliveries({ id: returnDeliveryData.meta.current_page + 1, search:"" }));
  };

  const refreshPendingDelivery = useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    dispatch(cleanAllReturnDelivery());
    dispatch(getAllReturnDeliveries({id:1, search:""}))
      .unwrap()
      .then(() => {
        setRefreshing(false);
      })
      .catch(err => { 
        console.log("this is the returned error", err)
      })
  }, []);

  
  // const search = (text: string) => {
  //   setSearchLoading(true);
  //   setSearching(true);
  //   setSearchText(text);
  //   // dispatch(cleanAllReturnDelivery());
  //       dispatch(getAllReturnDeliveries({ id: 1, search:text }));
  // };


    const search = (text: string) => {

   setSearchLoading(true);
    setSearching(true);
    setSearchText(text);
    // dispatch(cleanAllReturnDelivery());
        dispatch(getAllReturnDeliveries({ id: 1, search:text }))
      .unwrap()
      .then((suc:any) => {
        setResult(suc?.data)
      console.log("the search result", suc)
         setSearchLoading(false);

      }).catch((err:any) => {
        setSearchLoading(false);
        console.log(err)
        // handle error here
      
      })
  }

  const searchMore = () => {
    setSearchLoading(false);
    dispatch(getAllReturnDeliveries({ search:searchText, id: returnDeliveryData.meta.current_page + 1 }))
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

  const List: ListRenderItem<ReturnDeliveryData> = ({ item }) => {
    return (
      <View style={styles.cardCover} >
        <TouchableOpacity style={[styles.checkbox, tripIds.includes(item.id) && styles.checkboxActive]} onPress={() => selectTrip(item.id)}>
          {tripIds.includes(item.id) &&
            <Icon name="check" size={14} color="#fff" />
          }
        </TouchableOpacity>
        <TouchableOpacity onPress={() => redirectToNavigationDetail(item)} style={styles.contentCover}>
          <Text style={styles.routeName} numberOfLines={1}>{item.store.name}</Text>
          <Text style={styles.routeStatus}>{item?.transit_status_text}</Text>
          <Text style={styles.routeStatus}>{item?.order_group?.ref_no}</Text>
        </TouchableOpacity>
        <View style={styles.priceCover} />
      </View>
    )
  };

  const Footer = () => (
    <View style={{ height: 50 }}>
      {returnDeliveryStatus === "pending" &&
        <ActivityIndicator color="#3858CF" />}
    </View>
  );


  // console.log("the finallllll",returnDeliveryData)


  return (
    <View style={styles.container}>
      {returnDeliveryData.data.length > 0 &&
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

      {((returnDeliveryStatus === "pending" || returnDeliveryStatus === "idle") && (loading))
        ||
        (searching && searchLoading) ?

        <DeliveryPlaceholder /> :

        <FlatList
          showsVerticalScrollIndicator={false}
          data={searching ? result :returnDeliveryData?.data}
          keyExtractor={item => item?.id?.toString()}
          renderItem={List}
          ListEmptyComponent={EmptyReturnDelivery}
          ListFooterComponent={Footer}
           onEndReachedThreshold={0.3}
          onEndReached={() => {
            if (returnDeliveryData?.meta?.current_page < returnDeliveryData?.meta?.last_page && !searching) {
              loadMore()
            } else if (returnDeliveryData?.meta?.current_page < returnDeliveryData?.meta?.last_page && searching) {
              searchMore()
            }
          }}
          refreshControl={<RefreshControl
            refreshing={refreshing}
            onRefresh={refreshPendingDelivery} />}
        />
      }
      {/* {onGoingDelivery.data.length === 0 && pendingDelivery.data.length > 0 &&
        <TouchableOpacity style={styles.startBtn} onPress={start}>
          <Text style={styles.startText}>START ALL</Text>
          <View style={styles.startIcon}>
            <MIcon name="play-arrow" size={16} color="#3858CF" />
          </View>
        </TouchableOpacity>
      } */}

    </View>

  )
};

export default ReturnDelivery;


