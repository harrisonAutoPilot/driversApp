import React, {FC, ReactNode } from "react";
import { StatusBar, View,Image, SafeAreaView, ViewStyle, Text, TouchableOpacity, GestureResponderEvent } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from "react-native-linear-gradient";
import FIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as myConstClass from 'Helper/Constants';
import { useAppSelector } from 'Store/Hooks';
import styles from "./style";



interface Props{
    children: ReactNode;
    drawer: ((event: GestureResponderEvent) => void) | undefined;
    bottom: ViewStyle,
    title:string,
    
}

const DrawHeader: FC <Props> = (props) => {
   
    const { user,update, errors } = useAppSelector((state) => state.auth);
    
    return (
        <View>
            <StatusBar barStyle="light-content" backgroundColor='#3858CF' hidden={false} />
            <View style={styles.mainBody}>
                <View>
                    <SafeAreaView>
                    <LinearGradient
                            colors={['#7485FF', '#3858CF']}
                            // style={styles.bottomCard}
                            start={{ x: 1, y: 2 }}
                            end={{ x: 0, y: 0.5 }}
                        
                        >  
                        <View style={[ styles.headerIconView, props.bottom]}>
                            <TouchableOpacity style={styles.headerSubIconMenuView} onPress={props.drawer}>
                                <Icon name="menu" color="#fff" size={24} />
                            </TouchableOpacity>
                            {props.title ?
                                <View style={styles.browseView}>
                                    <Text style={[styles.headerTitle]}>{props.title}</Text>
                                </View> : null
                            }
                            <View style={styles.profileImgCover}>
                           
                            <Image source={{uri: `${myConstClass.URL1}${user?.picture_url}`}} style={styles.logoImg} />
                            <View style={styles.onlineIcon}/>
                            </View>
                        </View>
                        </LinearGradient>
                    </SafeAreaView>
                    {props.children}
                </View>
            </View>
        </View>
    )
};

export default DrawHeader;