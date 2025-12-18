import React, { FC, useState,useCallback } from "react";
import { View, Text, Image, TouchableOpacity,PermissionsAndroid, ScrollView, Linking, Alert } from "react-native";
import { useAppDispatch } from 'Store/Hooks';
import Toast from "react-native-toast-message";
import Icon from "react-native-vector-icons/MaterialIcons"
import { WhiteHeader, BtnLg, SuccessMsg } from "Component/index";
import globalStyles from "Component/GlobalStyle";
import styles from "./style";
import { URL1 } from "Helper/Constants";
import { DetailsProps } from "Screen/Delivery/Types";
import { mobileCall, sms } from "Helper/Functions";
import Geocoder from 'react-native-geocoding';
import Geolocation from 'react-native-geolocation-service';
import { getOngoingDeliveries, endDelivery, getCompletedDeliveries, getAllDeliveries, pauseDelivery, getPendingDeliveries,updateCustomerStoreCord} from "Request/Delivery";
import { cleanCompletedDelivery, cleanAllDelivery, cleanPauseDelivery, cleanPendingDelivery,cleanUpdateCustomerStoreCord } from "Store/Delivery";
import Loader from "Screen/Loader";
import EmailConfirmation from "./EmailConfirmation"

import EndDeliveryOptionModal from "../EndDeliveryOption";
const OngoingDeliveryDetails: FC<DetailsProps> = (props) => {

    const dispatch = useAppDispatch();

    const goBack = () => props.navigation.goBack();

    // ✅ FIXED: Add safety check for route params
    const item = props.route?.params?.item;
    
    if (!item) {
        console.error("❌ No item found in route params");
        props.navigation.goBack();
        return null;
    }

    const [loader, setLoader] = useState(false)

    const [errMsg, setErrMsg] = useState<string | null>("");

    const [location, setLocation] = useState(false);

    const [errMsgModal, setErrMsgModal] = useState(null);

   const [successMsg, setSuccessMsg] =  useState<string | null>(null);

    const [showUEmailVerificationModal, setShowUEmailVerificationModal] = useState(false);

    const [showEndDeliveryOptionModal, setEndDeliveryOptionModal] = useState(false);

    const swipeEnd = () => {
        console.log("this is the delivery end")
        setEndDeliveryOptionModal(true)
        // setLoader(true); 
    };


  // this is the permission to get user location
    const requestLocationPermission = async () => {
        try {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            {
            title: 'Geolocation Permission',
            message: 'Can we access your location?',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
            },
        );

        if (granted === 'granted') {

            return true;
        } else {

            return false;
        }
        } catch (err) {
        return false;
        }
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
  
      wait(4000).then(() => {
        dispatch(cleanUpdateCustomerStoreCord());
      })
    }, []);


     const redirectToNext = (pin) =>{
        setShowUEmailVerificationModal(false)
      console.log("the pin entered", pin, item.id)
  
           dispatch(endDelivery({ id: item.id,delivery_code:pin}))
            .unwrap()
            .then(() => {
                dispatch(cleanCompletedDelivery());
                dispatch(getCompletedDeliveries({ id: 1 }))
                dispatch(getOngoingDeliveries());
                dispatch(getAllDeliveries({ id: 1 }));
                setLoader(false);
                props.navigation.navigate("DeliverySuccess", {details: item});
            }).catch((err) => {
                setLoader(false);
                Toast.show({
                    type: "error",
                    text2: err.msg,
                })
                waitTime(err?.msg)
            })
         
      }

        const getCode = () => {
            // setLoader(true)
            // dispatch(cleanSendVerificationCode())
            // const data = {username:formData.username, email:formData.email}
            // console.log('the daaata checkkkk', data)
            // dispatch(sendVerificationCode(data))
        }



    // function to check permissions and get Location
    const getLocation = () => {
     setLoader(true);
      const result = requestLocationPermission();
      result.then(res => {
        if (res) {
        
          Geolocation.getCurrentPosition(
                   (position) => {
                       const currentLongitude = position.coords.longitude;
                       const currentLatitude = position.coords.latitude;
       
                       const data = {longitude: currentLongitude, latitude: currentLatitude,store_id:item?.store_id }
                       console.log("the logggg ......", data)
                       dispatch(updateCustomerStoreCord({ longitude: currentLongitude, latitude: currentLatitude,store_id:item?.store_id }))
                           .unwrap()
                           .then(() => {
                            dispatch(endDelivery({ id: item.id}))
                            .unwrap()
                            .then(() => {
                                dispatch(cleanCompletedDelivery());
                                dispatch(getCompletedDeliveries({ id: 1 }))
                                dispatch(getOngoingDeliveries());
                                dispatch(getAllDeliveries({ id: 1 }));
                                setLoader(false);
                                props.navigation.navigate("DeliverySuccess", {details: item});
                            }).catch((err) => {
                                setLoader(false);
                                Toast.show({
                                    type: "error",
                                    text2: err.msg,
                                })
                            })  
                           }).catch(err => {
                            setLoader(false);
                                Toast.show({
                                    type: "error",
                                    text2: err.msg,
                                })
                                waitTime(err?.msg)
                           })
       
                   }, (error) => {
                       setLoader(false);
                       waitTime("Something went wrong ...")
                   },
               )
       
        }
      });
      console.log(location);
    };




    const letsGo = (id: number): void => {
        const now = new Date();
        setEndDeliveryOptionModal(false);
     if(id == 2){
    setShowUEmailVerificationModal(true)
     }else{
       dispatch(endDelivery({ id: item.id}))
            .unwrap()
            .then(() => {
                dispatch(cleanCompletedDelivery());
                dispatch(getCompletedDeliveries({ id: 1 }))
                dispatch(getOngoingDeliveries());
                dispatch(getAllDeliveries({ id: 1 }));
                setLoader(false);
                props.navigation.navigate("DeliverySuccess", {details: item});
            }).catch((err) => {
                setLoader(false);
                Toast.show({
                    type: "error",
                    text2: err.msg,
                })
                waitTime(err?.msg)
            })
        }
    };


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

   
    

    const confirmPauseDelivery = () => {
        setLoader(true);
        dispatch(pauseDelivery({ id: item.id }))
          .unwrap()
          .then(() => {
            setLoader(false);
            dispatch(cleanAllDelivery());
            dispatch(cleanPauseDelivery());
            dispatch(cleanPendingDelivery());
            dispatch(getAllDeliveries({ id: 1 }));
            dispatch(getPendingDeliveries({ id: 1 }))
            dispatch(getOngoingDeliveries());
            props.navigation.goBack();
          }).catch((err) => {
            setLoader(false);
                Toast.show({
                    type: "error",
                    text2: err.msg,
                })
          })
    
      };

      const openMap = () => {
        // ✅ FIXED: Add null check before accessing store.address
        const address = item?.store?.address;
        if (address) {
          Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${address}`)
        } else {
          Alert.alert("Error", "Store address not available");
        }
      }

    return (
        <View style={styles.view}>
            <WhiteHeader
                title="Details"
                styleText={styles.headerText}
                onPress={goBack}
                mainView={styles.headerBody}
                barStyle="default"
                statusBarBackgroundColor="#fff"
                color="#000" />

            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                    <View style={styles.toastCover}>
                    {errMsg ? <Toast config={toastConfig} /> : successMsg ? <Toast config={toastConfig} /> : null}
                    </View>
                <View style={{ flex: 0.9 }}>
                    <View style={styles.ongoingView}>
                        <Text style={styles.ongoingText}>{item?.pivot?.status_text || 'Status unknown'}</Text>
                        <Text style={styles.ongoingText}> {item?.ref_no || 'N/A'}</Text>
                    </View>

                    <View style={styles.detailContainer}>
                        <View style={styles.callView}>
                            <View>
                                <Text style={styles.deliveryTitle}>STORE</Text>
                                <Text style={styles.deliveryTextDetails}>{item?.store?.name || 'Unknown Store'}</Text>
                            </View>
                            <View style={styles.callImgView}>
                                <TouchableOpacity style={[styles.callBtn, { marginRight: 10 }]} onPress={() => item?.user?.phone && mobileCall(item.user.phone)}>
                                    <Image style={styles.callImg} source={require("Asset/image/PhoneCall.png")} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.callBtn} onPress={() => item?.user?.phone && sms(item.user.phone)}>
                                    <Image style={styles.callImg} source={require("Asset/image/textImg.png")} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity style={[styles.detailContainer, styles.addressCover]} onPress={openMap}>
                        <View style={{width: "90%"}}>
                        <Text style={styles.deliveryTitle}>ADDRESS</Text>
                        <Text style={styles.addressTextDetails}>{item?.store?.address || 'Address not available'}</Text>
                        </View>
                           <Icon name="chevron-right" size={24} color="#36454F"/>
                    </TouchableOpacity>

                    <View style={styles.detailContainer}>
                        <Text style={styles.deliveryTitle}>STARTED TRIP AT</Text>
                        <View style={styles.downCover}>
                            <Text style={styles.deliveryTextDetails} numberOfLines={1}>{item?.pivot?.started_at || 'Not available'}</Text>
                        </View>
                    </View>

                    <View style={styles.detailContainer}>
                        <Text style={styles.deliveryTitle}>DISTANCE</Text>
                        <View style={styles.downCover}>
                            <Text style={styles.deliveryTextDetails} numberOfLines={1}>{item?.distance || '0'}KM</Text>
                        </View>
                    </View>

                    {item?.user?.agent !== null && item?.user?.agent &&
                        <View style={styles.agentContainer}>
                            <View>
                                <Text style={styles.deliveryTitle}>AGENT NAME</Text>
                                <Text style={styles.deliveryTextDetails}>{item?.user?.agent?.name || 'Unknown Agent'}</Text>
                            </View>

                            <View>
                                <Image source={item?.user?.agent?.picture_url === "" || item?.user?.agent?.picture_url === null ? require("Asset/image/mee.jpg") : { uri: `${URL1}${item.user.agent?.picture_url}` }} style={styles.agentImg} />
                                {item?.user?.agent?.phone !== null && item?.user?.agent?.phone ?
                                    <TouchableOpacity onPress={() => mobileCall(item.user.agent.phone)}>
                                        <Image source={require("Asset/image/phoneImg.png")} style={styles.phoneImg} />
                                    </TouchableOpacity>
                                    : null}
                            </View>

                        </View>
                    }
                </View>

                <View style={styles.btnContainer}>


                    <View style={{ marginTop: 10 }} />

                 <BtnLg
                      onPress={swipeEnd}
                      title="I AM HERE"
                    />
                  <View style={{marginTop:15}}>
                  <BtnLg
                    onPress={confirmPauseDelivery}
                    title="PAUSE DELIVERY"
                    style={styles.submit}
                    styles={styles.btnText} />
                  </View>
                </View>
            </ScrollView>

            <EmailConfirmation
                checkUpdateModal={showUEmailVerificationModal}
                // email= {formData?.email}
                email= "Harrison.o.ebube@gmail.com"
                returnBack={() => setShowUEmailVerificationModal(false)}
                proceed={redirectToNext}
                resendMe={getCode}
                errMsg={errMsgModal}
                // version = {latestNumber}
            />
            <EndDeliveryOptionModal
                logoutModal={showEndDeliveryOptionModal}
                returnBack={() => setEndDeliveryOptionModal(false)}
                proceed={letsGo}
            />
            <Loader visible={loader} />
        </View>
    )
};

export default OngoingDeliveryDetails;