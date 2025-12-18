import React, { FC, useState, useCallback, useEffect } from "react";
import { AnimatedIcon } from "Component/AnimatedIcon/AnimatedIcon";
import { View, Text, Image, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import * as myConstClass from 'Helper/Constants';

import styles from "./style";
import { WhiteHeader, BtnLg } from "Component/index";
import { startDelivery, getOngoingDeliveries, getPendingDeliveries } from "Request/Delivery";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import { cleanStartDelivery, cleanPendingDelivery } from "Store/Delivery";
import globalStyles from "Component/GlobalStyle";
import Loader from "Screen/Loader";
import { PendingProps } from "../Types";
import { mobileCall, sms } from "Helper/Functions";


const PendingDetails: FC<PendingProps> = (props) => {

  const { startDeliveryStatus, errors, onGoingDelivery, onGoingDeliveryStatus } = useAppSelector((state) => state.delivery);

  const dispatch = useAppDispatch();

  const [loader, setLoader] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const goBack = () => props.navigation.goBack();

  const data = props.route.params?.item

  const goHome = () => props.navigation.navigate("Home");

  const send = () => {
    props.navigation.navigate("ViewDelivery", { item: data })
  };

  useEffect(() => {
    if (startDeliveryStatus === "failed" && errors) {
      waitTime(errors?.msg);
    }
  }, [startDeliveryStatus])


  const startDeliveryRide = () => {
    setLoader(true);
    dispatch(startDelivery({ id: data.id }))
      .unwrap()
      .then(() => {
        dispatch(cleanPendingDelivery());
        dispatch(getOngoingDeliveries());
        dispatch(getPendingDeliveries({ id: 1 }));
        dispatch(cleanStartDelivery());
        setLoader(false);
        goHome();
      }).catch(err => {
        setLoader(false);
        console.log(err, "tried");
      })

  };

  const wait = (timeout: number) => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  };

  const waitTime = useCallback((err: string) => {
    wait(300).then(() => {
      setErrMsg(err);
      Toast.show({
        type: 'error',
        visibilityTime: 5000,
        autoHide: true,
        position: 'top',
        topOffset: 0
      })
    });
  }, []);


  const toastConfig = {
    error: () => (
      <View style={[globalStyles.errMainView, styles.inputOuterView]}>
        <Text style={globalStyles.failedResponseText}>{errMsg}</Text>
      </View>
    ),
  };


  console.log("the looooog",onGoingDelivery.data)


  return (
    <View style={styles.view}>
      <WhiteHeader
        title="Pending Details"
        styleText={styles.headerText}
        onPress={goBack}
        mainView={styles.headerBody}
        barStyle={"default"}
        statusBarBackgroundColor={"#fff"}
        color={"#000"} />

      <View style={styles.pendingStatusCover}>

        <View style={styles.toastCover}>
          {errMsg ? <Toast config={toastConfig} /> : null}
        </View>

        <View style={styles.penCover}>
          <View style={styles.spinCover}>
            <AnimatedIcon name="refresh-ccw"
              size={17}
              styles={styles.rotateStyle} />
          </View>
          <Text style={styles.titleText}>PENDING DELIVERY</Text>
        </View>

        <Text style={styles.orderText}>ORDER:{data.ref_no}</Text>

      </View>
      <View style={styles.listContainer}>

        <View style={styles.listCover}>
          <View >
            <Text style={styles.storeTitle}>STORE</Text>
            <Text style={styles.storeName}>{data.store.name}</Text>
          </View>
          <View style={styles.tapContainer}>
            <TouchableOpacity style={styles.tapCover} onPress={() => mobileCall(data.user.phone)}>
              <Image style={styles.callImg} source={require("Asset/image/PhoneCall.png")} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.tapCover} onPress={() => sms(data.user.phone)}>
              <Image style={styles.textImg} source={require("Asset/image/textImg.png")} />
            </TouchableOpacity>
          </View>
        </View>


        <View style={styles.listCover}>
          <View >
            <Text style={styles.storeTitle}>ADRRESS</Text>
            <Text style={styles.storeAddress}>{data.store.address}</Text>
          </View>

        </View>

        <View style={styles.listCover}>
          <View >
            <Text style={styles.storeTitle}>AGENT</Text>
            <Text style={styles.storeAddress}>{data.user.agent?.name}</Text>
          </View>
          <View style={styles.tapContainer1}>

            <TouchableOpacity style={styles.tapCoverCircle} onPress={() => mobileCall(data.user.agent?.phone)}>
              <Image source={data.user.agent?.picture_url === "" || data.user.agent?.picture_url === null ? require("Asset/image/mee.jpg") : { uri: `${myConstClass.URL1}${data.user.agent?.picture_url}` }} style={styles.agentImg} />
            </TouchableOpacity>
            <Image style={styles.phoneImg} source={require("Asset/image/phoneImg.png")} />

          </View>
        </View>
      </View>

      <View style={styles.btnContainer}>
        <BtnLg title="VIEW ITEMS" onPress={send} style={styles.submit} styles={styles.btnViewText} />
      </View>
      {onGoingDelivery.data.length === 0 && onGoingDeliveryStatus === "success" &&
        <View style={styles.btnCover}>
          <TouchableOpacity style={styles.btnStyle} onPress={startDeliveryRide}>
            <Text style={styles.btnText}>TAP TO START</Text>
          </TouchableOpacity>
        </View>}

      <Loader visible={loader} />
    </View>
  )
};

export default PendingDetails;