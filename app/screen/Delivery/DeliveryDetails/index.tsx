import React, { FC } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";


import styles from "./style";
import { WhiteHeader, BtnLg } from "Component/index";
import { URL1 } from "Helper/Constants";
import { DetailsProps, TripComponentProp } from "../Types";
import { mobileCall } from "Helper/Functions";



const DeliveryDetails: FC<DetailsProps> = (props) => {

  const goBack = () => props.navigation.goBack();

  const item = props.route.params.item

  const date = new Date(item.created_at?.substring(0, 9));


  const send = () => {
    props.navigation.navigate("ViewDelivery", { item })
  };

  const TripComponent: FC<TripComponentProp> = ({ image, trip }) => (
    <View style={styles.startedCover}>
      <Image source={image} style={styles.startImg} />
      <Text style={styles.startedText}>
        {trip}
      </Text>
    </View>
  );


  return (
    <View style={styles.view}>
      <WhiteHeader
        title="Details"
        styleText={styles.headerText}
        onPress={goBack}
        mainView={styles.headerBody}
        barStyle={"default"}
        statusBarBackgroundColor={"#fff"}
        color={"#000"} />


      <View style={styles.detailContainer}>
        <View style={styles.upCover}>
          <View >
            <Text style={styles.deliveryTitle}>DELIVERY TO</Text>
          </View>
          <View>
            <Text style={styles.dateText}>{ date.getDay()}/{date.getMonth()}/{date.getFullYear()}</Text>
          </View>
        </View>
        <View style={styles.downCover}>
          <Text style={styles.deliveryTextDetails}>{item.store.name}</Text>
        </View>
        <View style={styles.downCoverAddress}>
          <Text style={styles.deliveryTextDetailsAddress}>{item.store.address}</Text>
        </View>
      </View>

      <View style={styles.timeLineContainer}>
     
      <TripComponent image={require("Asset/image/startImg.png")} trip={`Started Trip - ${item.pivot.started_at} `} />

        <View style={styles.middleCover}>
          <Image source={require("Asset/image/lineImg.png")} style={styles.lineImg} />
          {item.pivot.status === 3 ?
          <TripComponent image={require("Asset/image/endImg.png")} trip={`Completed Delivery - ${item.pivot.delivered_at}`} />
          :
          <TripComponent image={require("Asset/image/red-dot.png")} trip={`Order Cancelled - ${item.pivot.cancelled_at}`}  />
          }
        </View>

      </View>
      <View style={styles.mapContainer}>
        <Image source={require("Asset/image/mapImg.png")} style={styles.mapImg} />
      </View>

      {item.user.agent !== null &&
        <View style={styles.agentContainer}>
          <View style={styles.nameCover}>
            <Text style={styles.agentTitle}>AGENT NAME</Text>
            <Text style={styles.agentName}>{item.user.agent.name}</Text>
          </View>

          <View style={styles.imgCover}>

          <Image source={item.user.agent?.picture_url === "" || item.user.agent?.picture_url === null ? require("Asset/image/mee.jpg") : { uri: `${URL1}${item.user.agent?.picture_url}` }} style={styles.agentImg} />
            
           { item.user.agent.phone !== null ? 
            <TouchableOpacity onPress={() => mobileCall(item.user.agent?.phone)}>
              <Image source={require("Asset/image/phoneImg.png")} style={styles.phoneImg} />
            </TouchableOpacity>
            : null}
          </View>

        </View>

}
      <View style={styles.btnContainer}>
        <BtnLg title="VIEW ITEMS" onPress={send} style={styles.submit} styles={styles.btnText} />
      </View>
    </View>
  )
};

export default DeliveryDetails;