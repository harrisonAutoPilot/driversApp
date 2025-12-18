import React, { FC, ReactChild, ReactNode, } from "react";
import { StatusBar, View, SafeAreaView, Image, Text, TouchableOpacity, ViewStyle, TextStyle } from "react-native";
import Icon from "react-native-vector-icons/Feather"
import LinearGradient from 'react-native-linear-gradient';

import styles from "./style";

interface Props {
    title?: string
    statusBarBackgroundColor: string
    mainView: ViewStyle
    onPress: () => void
    color: string
    styleText?: TextStyle
    children?: ReactNode
}

const Header: FC<Props> = (props): JSX.Element => {
    return (
        <View>
            <StatusBar backgroundColor={props.statusBarBackgroundColor} />
            <LinearGradient
                colors={['#3858CF', '#7485FF']}
                style={styles.headerCover}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <SafeAreaView>
                    <View style={[styles.mainHeader, props.mainView]}>
                        <TouchableOpacity onPress={props.onPress} >
                            <Image source={require("Asset/image/leading-ic.png")} style={styles.lineImg} />
                        </TouchableOpacity>
                        <View style={styles.titleCover}>
                            <Text style={props.styleText || styles.headerTitle}>{props.title}</Text>
                        </View>
                        {props?.children}
                    </View>
                </SafeAreaView>
            </LinearGradient>
        </View>
    )
}

export default Header;