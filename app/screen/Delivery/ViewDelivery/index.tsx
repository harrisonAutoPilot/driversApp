import React, { FC } from "react";
import { View, Text, ListRenderItem } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import commafy  from "Helper/Commafy";


import styles from "./style";
import { WhiteHeaderNew } from "Component/index";
import { DeliveryOrders } from "Store/Redux-Types";
import DeliveryPlaceholder from "Screen/Delivery/Deliveries/DeliveryPlaceholder"
import { ViewDeliveryProps } from "../Types";


const ViewDelivery: FC<ViewDeliveryProps> = (props) => {

  const goBack = () => props.navigation.goBack();
  
  const d_view = props.route.params.item;

  const List: ListRenderItem<DeliveryOrders> = ({ item, index }) => {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.numberCover}>
          <Text style={styles.numberText}>{index + 1}.</Text>
        </View>
        <View style={styles.midCover}>
          <Text style={styles.midText} >{item.product.name}</Text>
        </View>
        <View style={styles.qtyCover}>
        <Text style={styles.qtText}>QTY/Roll: {item.quantity}</Text>
        </View>
      </View>
    )
  };

  

  const Footer: ListRenderItem<DeliveryOrders> = ({ item, index }) => {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.numberCover}/>
      
        <View style={styles.midCoverNew}>
          <Text style={styles.midText1} numberOfLines={1}>TOTAL</Text>
        </View>
        
        <View style={styles.qtyCoverNew}>
          {  d_view.pivot.status === 3 ?
          <Text style={styles.priceText1}>₦{commafy(d_view.total_amount)}</Text>
          :
          <Text style={styles.priceText2}>₦{commafy(d_view.total_amount)}</Text>
          }
         
        </View>

      </View>

    )
  };





  return (
    <View style={styles.view}>

      <WhiteHeaderNew 
      title="Item(s)" 
      styleText={styles.headerText} 
      onPress={goBack} mainView={styles.headerBody} 
      barStyle={"default"} 
      statusBarBackgroundColor={"#fff"} 
      color={"#000"} />

      <View style={styles.detailContainer}>
        <View style={styles.leftCover}>
          <Text style={styles.orderTitle}>ORDER NO:</Text>
          <Text style={styles.orderTitleText}>{d_view.ref_no}</Text>
        </View>
       {
          d_view.pivot.status === 3 ?
            <View style={styles.rightCover}>
              <Text style={styles.statusText}>DELIVERED</Text>
            </View>
            :

            d_view.pivot.status === 1 ?
            <View style={styles.rightCover1}>
              <Text style={styles.statusText1}>PENDING</Text>
            </View>

              :

            <View style={styles.rightCover1}>
              <Text style={styles.statusText1}>CANCELLED</Text>
            </View>
        } 

      </View>

      {
        !d_view ?

          < DeliveryPlaceholder />
          :
          <>
          <FlatList
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
            data={d_view.orders}
            keyExtractor={(item, index) => index.toString()}
            renderItem={List}
            ListFooterComponent={<View style={{height: 50}}/>}
          />
           
        </>
      }

    </View>
  )
};

export default ViewDelivery;


