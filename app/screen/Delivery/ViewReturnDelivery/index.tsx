import React, { FC, useState, useEffect } from "react";
import { View, Text, ListRenderItem, TouchableOpacity } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import commafy  from "Helper/Commafy";
import styles from "./style";
import { WhiteHeaderNew,BtnLg  } from "Component/index";
import { DeliveryOrders } from "Store/Redux-Types";
import DeliveryPlaceholder from "Screen/Delivery/Deliveries/DeliveryPlaceholder"
import { viewProductImage } from "Request/Delivery";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import { ViewDeliveryProps } from "../Types";
import ProductImages from "./ProductImages";
// viewProductImage


const ViewReturnDelivery: FC<ViewDeliveryProps> = (props) => {
  
 const [showProductImagesModal, setShowProductImagesModal] = useState(false);

  const goBack = () => props.navigation.goBack();

  const dispatch = useAppDispatch();

    const {errors, viewProductImageData } = useAppSelector((state) => state.delivery);
  
  const d_view = props.route.params.item;



  const my_status = props.route.params.status

  const List: ListRenderItem<DeliveryOrders> = ({ item, index }) => {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.numberCover}>
          <Text style={styles.numberText}>{index + 1}.</Text>
        </View>
        <View style={styles.midCover}>
          <Text style={styles.midText} >{item?.order?.product.name}</Text>
        </View>
        <View style={styles.qtyCover}>
        <Text style={styles.qtText}>QTY: {item.quantity}</Text>
        </View>
      </View>
    )
  };
  const send = () => {
    console.log("this is the view images")
    setShowProductImagesModal(true)
  };

    useEffect(() => {

      dispatch(viewProductImage({id:d_view?.id}))
    }, [])




  console.log("the dataaaa evelyccc images search", JSON.stringify(viewProductImageData), null, 2)
  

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

console.log("this is the daaaa", my_status)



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
          <Text style={styles.orderTitleText}>{d_view?.order_group?.ref_no}</Text>
        </View>

          {my_status == 'RETURN COMPLETED' ? 
            <View style={styles.rightCoverCompleted}>
              <Text style={styles.statusTextCompleted}>{my_status}</Text>
            </View>
             : my_status == 'EN ROUTE TO COLLECTION' ?
              <View style={styles.rightCoverCollected}>
              <Text style={styles.statusTextCollected}>{my_status}</Text>
            </View>
             :  my_status == 'ENROUTE WAREHOUSE' ?
              <View style={styles.rightCoverWarehouse}>
              <Text style={styles.statusTextCollected}>{my_status}</Text>
            </View>
            :
            <View style={styles.rightCover1}>
              <Text style={styles.statusText1}>{my_status}</Text>
            </View>}


      

      </View>

      {
        !d_view ?

          < DeliveryPlaceholder />
          :
          <>
          <FlatList
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
            data={d_view?.items}
            keyExtractor={(item, index) => index.toString()}
            renderItem={List}
            ListFooterComponent={<View style={{height: 50}}/>}
          />
        <View style={styles.btnContainer}>
        {/* <BtnLg title="VIEW ITEMS IMAGE" onPress={send} style={styles.submit} styles={styles.btnViewText} /> */}
        <TouchableOpacity style={styles.submit} onPress={send}>
          <Text style={styles.btnViewText}>VIEW ITEMS IMAGE ({viewProductImageData?.items[0].images.length})</Text>

        </TouchableOpacity>
      </View>
        </>
      }
 <ProductImages
    viewProduct={showProductImagesModal}
    returnBack={() => setShowProductImagesModal(false)}
    data={viewProductImageData}
    // proceed={letsGo}
/>
    </View>
  )
};

export default ViewReturnDelivery;


