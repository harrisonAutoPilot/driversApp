import React, { FC, useState, useCallback, useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import * as myConstClass from 'Helper/Constants';
import { URL1 } from "Helper/Constants";
import styles from "./style";
import { WhiteHeader, BtnLg, SuccessMsg } from "Component/index";
import { toWardHouseLocation } from "Request/Delivery";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import {cleanToWareHouseLocationStatus } from "Store/Delivery";
import globalStyles from "Component/GlobalStyle";
import Loader from "Screen/Loader";
import { PendingProps } from "../Types";
import { mobileCall, sms } from "Helper/Functions";
import ConfirmCollection from "../ConfirmCollection";

const ReturnDetailsEnroute: FC<PendingProps> = (props) => {

  const { startDeliveryStatus, errors, onGoingDelivery, onGoingDeliveryStatus } = useAppSelector((state) => state.delivery);

  const dispatch = useAppDispatch();

  const [loader, setLoader] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] =  useState<string | null>(null);
  const [showConfirmCollectionModal, setShowConfirmCollectionModal] = useState(false);

  const goBack = () => props.navigation.goBack();

  const data = props.route.params?.item

  const send = () => {
     props.navigation.navigate("ViewReturnDelivery", { item: data ,status:'EN ROUTE TO COLLECTION'})
  };

const confirmPrompt = () => {
  setShowConfirmCollectionModal(true)
}


  useEffect(() => {
    if (startDeliveryStatus === "failed" && errors) {
      waitTime(errors?.msg);
    }
  }, [startDeliveryStatus])

  const startDeliveryRideEnroute = () => {   
     setShowConfirmCollectionModal(false)
           setLoader(true);
            dispatch(toWardHouseLocation({ id: data.id }))
          .unwrap()
          .then((suc:any) => {
              setLoader(false);
              setSuccessMsg(suc?.message)
              waitTimeSuc( suc?.message);
              setTimeout(function () {
                props.navigation.navigate("ReturnDetailsEnrouteWareHouse", {item:data})
              }, 3000);
           
          }).catch((err:any) => {
             setLoader(false);
            // console.log("this is the errr",err.msg)
              setErrMsg(err.msg);
              waitTimeErr(err.msg)
            // // handle error here
          
          })
      }
  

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
        error: () =>
        (
          <View style={[globalStyles.errMainView, styles.inputOuterView]}>
              <Text style={globalStyles.failedResponseText}>{errMsg}</Text>
          </View>
        ),
        tomatoToast: () => (
        <View style={styles.toastContainer}>
              <SuccessMsg title={successMsg} />
        </View>
        )
    };



    const waitTimeErr = useCallback((err: string) => {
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
      dispatch(cleanToWareHouseLocationStatus())
    }, []);
  
  
    const waitTimeSuc = useCallback((suc: string) => {
      wait(300).then(() => {
        setSuccessMsg(suc);
        Toast.show({
          type: 'tomatoToast',
          visibilityTime: 5000,
          autoHide: true,
          position: 'top',
          topOffset: 0
        })
     

  
      });
    }, []);

  return (
    <View style={styles.view}>
      <WhiteHeader
        title="Return Details"
        styleText={styles.headerText}
        onPress={goBack}
        mainView={styles.headerBody}
        barStyle={"default"}
        statusBarBackgroundColor={"#fff"}
        color={"#000"} />
        <View style={styles.toastCover}>
          {errMsg ? <Toast config={toastConfig} /> : successMsg ? <Toast config={toastConfig} /> : null}
        </View>


      <View style={styles.returnStatusCover}>       
        
        <Text style={styles.orderText}>THIS ORDER IS A RETURN</Text>

      </View>

      <View style={styles.pendingStatusCover}>       
        <View style={styles.penCover}>
          <View style={styles.spinCover}>
          
           <Image style={styles.vanImg} source={require("Asset/image/fast_truck.png")} />
          </View>
          <Text style={styles.titleTextBlack}>EN ROUTE TO COLLECTION</Text>
        </View>
        <Text style={styles.orderText}>ORDER:{data.order_group?.ref_no}</Text>

      </View>

      <View style={styles.listContainer}>

        <View style={styles.listCover}>
          <View >
            <Text style={styles.storeTitle}>STORE</Text>
            <Text style={styles.storeName}>{data.store.name}</Text>
          </View>
          <View style={styles.tapContainer}>
            <TouchableOpacity style={styles.tapCover} onPress={() => mobileCall(data?.phone)}>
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
            <Text style={styles.storeAddress}>{data?.agent?.name}</Text>
          </View>
          <View style={styles.tapContainer1}>

            <TouchableOpacity style={styles.tapCoverCircle} onPress={() => mobileCall(data.agent?.phone)}>
               <Image source={data.agent?.picture_url === "" || data.agent?.picture_url === null ? require("Asset/image/mee.jpg") : { uri: `${URL1}${data.agent?.picture_url}` }} style={styles.agentImg} />
            </TouchableOpacity>
            <Image style={styles.phoneImg} source={require("Asset/image/phoneImg.png")} />

          </View>
        </View>
      </View>

      <View style={styles.btnContainer}>
        <BtnLg title="VIEW ITEMS" onPress={send} style={styles.submit} styles={styles.btnViewText} />
      </View>
  
        <View style={styles.btnCover}>
          <TouchableOpacity style={styles.btnStyle} onPress={confirmPrompt}>
            <Text style={styles.btnText}>CONFIRM COLLECTION</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.btnStyleRed} onPress={startDeliveryRide}>
            <Text style={styles.btnTextRed}>CANCEL RETURN</Text>
          </TouchableOpacity> */}
        </View>

        <ConfirmCollection
          confirmCollection={showConfirmCollectionModal}
          returnBack={() => setShowConfirmCollectionModal(false)}
          proceed={startDeliveryRideEnroute}
        />
      <Loader visible={loader} />
    </View>
  )
};

export default ReturnDetailsEnroute;