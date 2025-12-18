import React, { FC, useState, useCallback, useEffect } from "react";
import { AnimatedIcon } from "Component/AnimatedIcon/AnimatedIcon";
import { View, Text, Image, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import * as myConstClass from 'Helper/Constants';
import { URL1 } from "Helper/Constants";
import styles from "./style";
import { WhiteHeader, BtnLg, SuccessMsg } from "Component/index";
import {toPickUpLocation } from "Request/Delivery";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import {cleanToPickUpLocationStatus } from "Store/Delivery";
import globalStyles from "Component/GlobalStyle";
import Loader from "Screen/Loader";
import { PendingProps } from "../Types";
import { mobileCall, sms } from "Helper/Functions";



const ReturnDetails: FC<PendingProps> = (props) => {

  const {onGoingDelivery, onGoingDeliveryStatus } = useAppSelector((state) => state.delivery);

  const dispatch = useAppDispatch();

  const [loader, setLoader] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] =  useState<string | null>(null);
  const [errMsgModal, setErrMsgModal] = useState(null);

  const goBack = () => props.navigation.goBack();

  const data = props.route.params?.item

  const send = () => {
    props.navigation.navigate("ViewReturnDelivery", { item: data, status:data?.transit_status_text })
  };



      const wait = (timeout: number) => {
          return new Promise(resolve => setTimeout(resolve, timeout));
      };


      // useEffect(() => {
      // setSuccessMsg("hello harrison ebube")
      // waitTimeSuc("hello harrison ebube")
      // }, []);

        // const clearError = () =>{
  
    //     setTimeout(() => {
    //         setErrMsg(null)
    //         setErrMsgModal(null)
    //         dispatch(cleanSendVerificationCode())
    //         dispatch(cleanCheckVerificationCode())
    //       }, 3000);
    
    // }


        console.log("the data i am getting", data?.agent)


  const startDeliveryRideEnroute = () => {

         setLoader(true);
          dispatch(toPickUpLocation({ id: data.id }))
        .unwrap()
        .then((suc:any) => {
          console.log("the response", suc?.message)
            setLoader(false);
            waitTimeSuc( suc?.message);
            setSuccessMsg( suc?.message)
           
  
        }).catch((err:any) => {
           setLoader(false);
          console.log("this is the errr",err.msg)
            setErrMsg(err.msg);
            waitTimeErr(err.msg)
          // // handle error here
        
        })
    }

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
    dispatch(cleanToPickUpLocationStatus())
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
      wait(5000).then(() => { props.navigation.navigate("ReturnDetailsEnroute", { item: data })})
      });
 
  }, []);


  console.log("the soft",data?.agent?.picture_url)



    const toastConfig = {
        error: () =>
        (
            <View style={[globalStyles.errMainView]}>
                <Text style={globalStyles.failedResponseText}>{errMsg}</Text>
            </View>
        ),
        tomatoToast: () => (
        <View style={styles.toastContainer}>
              <SuccessMsg title={successMsg} />
        </View>
        )
    };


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
        
        <Text style={styles.orderText}>THIS IS A RETURN ORDER</Text>

      </View>

      <View style={styles.pendingStatusCover}>       
        <View style={styles.penCover}>
          <View style={styles.spinCover}>
            <AnimatedIcon name="refresh-ccw"
              size={17}
              styles={styles.rotateStyle} />
          </View>
          <Text style={styles.titleText}>{data?.transit_status_text}</Text>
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
          <TouchableOpacity style={styles.btnStyle} onPress={startDeliveryRideEnroute}>
            <Text style={styles.btnText}>TAP TO START</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.btnStyleRed} onPress={startDeliveryRide}>
            <Text style={styles.btnTextRed}>CANCEL RETURN</Text>
          </TouchableOpacity> */}
        </View>


     
      <Loader visible={loader} />
    </View>
  )
};

export default ReturnDetails;