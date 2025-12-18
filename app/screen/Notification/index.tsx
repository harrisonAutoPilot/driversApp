import React, { FC, useEffect } from "react";
import { View, Text, TouchableOpacity, FlatList, ListRenderItem } from "react-native";
import FIcon from 'react-native-vector-icons/Ionicons';


import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import styles from "./style";
import { Header } from "Component/index";
import List from "./ListView";
import ListEmptyComponent from "./listEmpty"
import { getNotification } from "Request/Notification";
import NotificationPlaceholder from "./NotificationPlaceholder";
import { NotificationData } from "Store/Redux-Types";

import { Props } from "./Types";


const Notification: FC<Props> = (props) => {


    const dispatch = useAppDispatch();


    useEffect(() => {
        
        dispatch(getNotification());

    }, []);


    const { notification, status } = useAppSelector((state) => state.notification);


    const goBack = () => props.navigation.goBack();
    

    const ListView: ListRenderItem<NotificationData> = ({ item }) => {
        return (
        <List
            item={item}
             navigation={() => props.navigation.navigate("NotificationDetail", {item})}
            
        />
    );
    };
    

    return (
        <View style={styles.view}>

            <Header title="Notification"
                styleText={styles.headerText}
                onPress={goBack}
                mainView={styles.headerBody}
                statusBarBackgroundColor={"#3858CF"}
                color={"#fff"} />

            <View style={styles.mainBody}>

                <View style={styles.subHeading}>

                    <View>
                        <Text style={styles.subHeadingTitle}>This Week</Text>
                    </View>
                    
                    <View style={styles.subHeading}>
                        <TouchableOpacity style={[styles.miniHeaderView, styles.filterView]}>
                            <FIcon name="swap-vertical" size={14} color="#212121" />
                            <View style={styles.margin}>
                                <Text style={styles.text}>Sort</Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.miniHeaderView, styles.filterView]}>
                            <Text style={styles.text}>Clear All</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {status === "pending" || status === "idle" ?

                    <NotificationPlaceholder /> :

                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={notification.notifications}
                        keyExtractor={item => item.id.toString()}
                        ListEmptyComponent={ListEmptyComponent}
                        renderItem={ListView}
                        ListFooterComponent={<View style={{ height: 50 }} />}
                    />}

            </View>

        </View>
    )
};

export default Notification;

