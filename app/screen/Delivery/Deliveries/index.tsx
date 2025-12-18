import React, { useState, FC, useEffect, useRef,useCallback } from "react";
import { View, Text, TouchableOpacity, FlatList, ListRenderItem } from "react-native";
import { useFocusEffect } from '@react-navigation/native';
import Acon from 'react-native-vector-icons/AntDesign';
import MIcon from "react-native-vector-icons/MaterialIcons";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import Toast from "react-native-toast-message";
import Geolocation from 'react-native-geolocation-service';

import styles from "./style";
import { Header, ErrToast } from "Component/index";
import AllDelivery from "./AllDelivery";
import { data, DataType } from "./data"
import { Props } from "../Types";
import PendingDelivery from "./PendingDelivery";
import ReturnDelivery from "./ReturnDelivery";
import CompletedDelivery from "./CompletedDelivery";
import OngoingDelivery from "./OngoingDelivery";
import { getPendingDeliveries, getAllDeliveries, getCompletedDeliveries, startAllDelivery, getOngoingDeliveries, startMultipleDelivery, getAllReturnDeliveries,getProductReturnCount } from "Request/Delivery";
import { cleanPendingDelivery, cleanStartDelivery, cleanMultipleStartDelivery,cleanGetProductReturnCount,cleanAllReturnDelivery } from "Store/Delivery";
import { useAppDispatch, useAppSelector } from 'Store/Hooks';
import PendingModal from "Screen/Home/Pending";
import Loader from "Screen/Loader";


const Delivery: FC<Props> = (props) => {
    const id = props.route.params;

    const dispatch = useAppDispatch();
    const { pendingDelivery, onGoingDelivery, returnDeliveryData,getProductReturnCountData } = useAppSelector((state) => state.delivery);

    const [activeId, setActiveId] = useState(id ? id.id : 1);
    const [loader, setLoader] = useState(false);
    const [err, setErr] = useState<string | null>(null);
    const [ids, setIds] = useState([] as Array<number>);

    const bottomSheet = useRef<BottomSheetModal>(null);

    const goBack = () => props.navigation.goBack();

    const goHome = () => props.navigation.navigate("Home");

    const showActive = (id: number) => setActiveId(id);

    const openBottomSheet = () => {
        bottomSheet.current?.present()
    };

    const wait = (timeout: number) => {
        return new Promise(resolve => setTimeout(resolve, timeout));
    };

    // useEffect(() => {
    //     dispatch(cleanGetProductReturnCount());
    //     dispatch(getAllReturnDeliveries({ id: 1, search:"" }))
    //     dispatch(getProductReturnCount())
    //     dispatch(getAllDeliveries({ id: 1 }));
    //     dispatch(getCompletedDeliveries({ id: 1 }));
    // }, []);

    useFocusEffect(
        useCallback(() => {
            dispatch(cleanAllReturnDelivery());
            dispatch(cleanGetProductReturnCount());
            dispatch(getAllReturnDeliveries({ id: 1, search: "" }));
            dispatch(getProductReturnCount());
            dispatch(getAllDeliveries({ id: 1 }));
            dispatch(getCompletedDeliveries({ id: 1 }));

            // Optionally return a cleanup function
            return () => {
            // Cleanup logic if needed
            };
        }, [])
   );

    useEffect(() => {
        if (id?.id) {
            setActiveId(id.id)
        }
    }, [id]);


    const startDeliveryRide = () => {
        setLoader(true);
        Geolocation.getCurrentPosition(
            (position) => {
                const currentLongitude = position.coords.longitude;
                const currentLatitude = position.coords.latitude;

                dispatch(startAllDelivery({ longitude: currentLongitude, latitude: currentLatitude }))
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
                        setErr(err.msg);
                        Toast.show({
                            type: 'error',
                            position: 'top',
                            topOffset: 50
                        })
                        wait(3000).then(() => {
                            setErr(null);
                            dispatch(cleanStartDelivery());
                        })
                    })

            }, (error) => {
                setLoader(false);
                setErr(error.message);
                Toast.show({
                    type: 'error',
                    position: 'top',
                    topOffset: 50
                })
            },
        )

    };

    const startMultiple = () => {
        setLoader(true);
        dispatch(startMultipleDelivery(ids))
            .unwrap()
            .then(() => {
                dispatch(cleanPendingDelivery());
                dispatch(getOngoingDeliveries());
                dispatch(getPendingDeliveries({ id: 1 }));
                dispatch(cleanMultipleStartDelivery());
                setLoader(false);
                goHome();
            }).catch(err => {
                setLoader(false);
                setErr(err.msg);
                Toast.show({
                    type: 'error',
                    position: 'top',
                    topOffset: 50
                })
                wait(3000).then(() => {
                    setErr(null);
                    dispatch(cleanMultipleStartDelivery());
                })
            })

    }

    const ListView: ListRenderItem<DataType> = ({ item }) => (
        <TouchableOpacity
            style={[activeId === item.active ? styles.activeSubHeader : styles.inActiveSubHeader, styles.miniSubHeader]}
            onPress={() => showActive(item.active)}>
            {activeId === item.active &&
                <Acon name="check" size={12} color="#ffffff" style={styles.iconSpace} />}
            {(activeId === item.active) && (activeId === 3) ?
            <View style={styles.middleFlex}>
                <Text style={[activeId === item.active ? styles.activeSubHeaderText : styles.inActiveSubHeaderText]}>{item.name}</Text>
             
                <View style={styles.countCover}>
                   <Text style={styles.countText}>{getProductReturnCountData?.pending_product_return_count}</Text>
                </View>
            </View>
            :
            <View style={styles.middleFlex}>
              <Text style={[activeId === item.active ? styles.activeSubHeaderText : styles.inActiveSubHeaderText]}>
                    {item.name}
                    {(item.name === 'Return') && ` (${getProductReturnCountData?.pending_product_return_count})`}
                    </Text>
              
              
               
            </View>}
        </TouchableOpacity>
    );


    return (
        <View style={styles.view}>
            <Header
                title="My Delivery"
                styleText={styles.headerText}
                onPress={goBack}
                mainView={styles.headerBody}
                statusBarBackgroundColor={"#3858CF"}
                color="#fff" >
                {activeId === 2 && pendingDelivery.data.length > 0 && onGoingDelivery.data.length === 0 &&
                    <TouchableOpacity style={styles.startIcon} onPress={openBottomSheet}>
                        <MIcon name="play-arrow" size={16} color="#3858CF" />
                    </TouchableOpacity>}
            </Header>
            {err ? <Toast config={ErrToast(err)} /> : null}

            <View style={styles.deliveryBody}>

                <View style={styles.subHeader}>
                    <FlatList
                        horizontal
                        data={data}
                        renderItem={ListView}
                        keyExtractor={item => item.id}
                        showsHorizontalScrollIndicator={false}
                    />
                </View>
            </View>

            {activeId === 1 ? <AllDelivery navigation={props.navigation} />
                : activeId === 2 ? <PendingDelivery navigation={props.navigation} start={startDeliveryRide} setIds={setIds} />
                    : activeId === 3 ? <ReturnDelivery navigation={props.navigation} start={startDeliveryRide} setIds={setIds} />
                   : activeId === 4 ? <OngoingDelivery navigation={props.navigation} />
                        : <CompletedDelivery navigation={props.navigation} />}

            <PendingModal
                bottomSheetModalRef={bottomSheet}
                start={startDeliveryRide}
                ids={ids}
                multiple={startMultiple}
            />
            <Loader visible={loader} />

        </View>
    )
};

export default Delivery;