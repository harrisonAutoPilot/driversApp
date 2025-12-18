import React, { useState, useCallback, FC} from "react";
import { View, Text, TouchableOpacity, FlatList, ListRenderItem } from "react-native";
import { useAppDispatch } from 'Store/Hooks';
import { useFocusEffect } from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';


import { data, DataType } from "./data"
import styles from "./style";
import { Header } from "Component/index";
import Profile from "./Profile";
import Pin from "./Pin"
import { cleanup } from "Store/Auth";
import { DrawerType } from "Navigation/Types";


type Props = StackScreenProps<DrawerType, "Account">;


const Account: FC<Props> = (props) => {

    const dispatch = useAppDispatch();

    const [activeId, setActiveId] = useState(1);

    const goBack = () => props.navigation.goBack();

    useFocusEffect(
        useCallback(() => {
            return () => {
               dispatch(cleanup())
                setActiveId(1)
            }
        }, [])
    );

    const showActive = (id: number) => { 
        setActiveId(id);
    };

    const ListView: ListRenderItem<DataType> = ({ item }) => {
        return (
            <TouchableOpacity 
            style={[activeId === item.active ? 
                styles.activeSubHeader : styles.inActiveSubHeader, 
                styles.miniSubHeader]}
                onPress={() => showActive(item.active)}>
                <Text style={[activeId === item.active ? styles.activeSubHeaderText : styles.inActiveSubHeaderText]}>
                    {item.name}
                </Text>
            </TouchableOpacity>
        )
    };
    

    return (
        <View style={styles.view}>

            <Header
                title="My Account"
                styleText={styles.headerText}
                onPress={goBack}
                mainView={styles.headerBody}
                statusBarBackgroundColor={"#3858CF"}
                color={"#fff"} />

            <View style={styles.mainBody}>

                <View style={styles.subHeader}>
                    <FlatList
                        horizontal
                        data={data}
                        renderItem={ListView}
                        keyExtractor={item => item.id}
                        bounces={false}
                    />
                </View>

            </View>
 
            {activeId === 1 ?
                <Profile  />
                : <Pin />}

        </View>
    )
};

export default Account;