import React, { FC } from "react";
import {
    View, Text, TouchableOpacity, Image,
    Alert, FlatList, SafeAreaView, ScrollView, Linking
} from "react-native";
import Icon from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';


import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import * as myConstClass from 'Helper/Constants';
import links, { TLinks } from "./links";
import styles from "./style";
import { logout } from "Store/Auth";


//Drawer Type
type Props = DrawerContentComponentProps;


const Drawer: FC<Props> = (props) => {
    
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);


    const logUserOut = () => dispatch(logout());

    const redirectToScreen = (route: string) => {

        if (route === "term") {
            redirectToTP();
        } else if (route === "question") {
            redirectToFAQ();
        }
        
        else {
            props.navigation.navigate(route)
        }
    };

    const redirectToTP = () => {
        const URL = "https://remedialhealth.com/terms-of-service";
        Linking.openURL(URL)
            .then(() => {
                console.log('Link Opened');
            })
            .catch(() => {
                Alert.alert('An error occurred');
            });
    }

    const redirectToFAQ = () => {
        const URL = "https://docs.google.com/document/d/1DsXEgk8hqFltod96--XhCD5oTs5Zl7DrZ4toJHKem9I/edit";
        Linking.openURL(URL)
            .then(() => {
                console.log('Link Opened');
            })
            .catch(() => {
                Alert.alert('An error occurred');
            });
    };

    const List = ({ item }: { item: TLinks }) => (
        <TouchableOpacity style={styles.agentView} onPress={() => redirectToScreen(item.route)}>
            <View style={styles.routeInnerView}>

                <View style={styles.routeTextView}>
                    <View style={styles.routeTextIconView}>
                        <Image source={item.icon} style={styles.smIconImg} />

                    </View>
                    <Text style={styles.routeText}>{item.name}</Text>
                </View>
                <View style={styles.chevronIcon}>
                    <Icon name="chevron-right" size={18} color="#9E9E9E" />
                </View>
            </View>
        </TouchableOpacity>

    )


    return (
        <View style={{flex:1}}>
            <LinearGradient
                colors={['#7485FF', '#3858CF']}
                start={{ x: 1, y: 1 }}
                end={{ x: 0, y: 1 }}
            >
                <View style={styles.header}>
                    <SafeAreaView style={styles.headerInnerView}>

                        <View style={styles.agentImgView}>
                            {user?.picture_url === null
                                ?
                                <Image style={styles.logoImg} source={require("Asset/image/mee.jpg")} /> :

                                <Image style={styles.logoImg} source={{ uri: `${myConstClass.URL1}${user?.picture_url}` }} />
                            }

                        </View>

                        <View style={styles.textCover}>
                            <View>
                                <Text style={styles.headerTitlee}>{user?.name}</Text>
                            </View>
                            <TouchableOpacity style={styles.headerTitleInnerView} onPress={() => props.navigation.navigate("Account")}>
                                <Text style={styles.headerTitleInnerTitle}>ACCOUNT SETTINGS</Text>
                                <View style={styles.chevronIcon1}>
                                    <Icon name="chevron-right" size={18} color="#fff" />
                                </View>

                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </View>
            </LinearGradient>
          
            <ScrollView horizontal={false} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollView}>
                <ScrollView horizontal={true}>
                    <View style={styles.mainContainer}>
                        <FlatList data={links} renderItem={List} keyExtractor={item => item.id} horizontal={false} />

                    </View>
                </ScrollView>
            </ScrollView>
           
      

            <View style={styles.logout}>
                <TouchableOpacity style={styles.logoutInnerView} onPress={logUserOut}>
                    <Text style={styles.logoutText}>SIGN OUT</Text>
                    <View style={styles.logoutIcon}>
                        <Icon name="log-out" size={18} color="#D32F2F" />
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    )
};

export default Drawer;