import React, { FC } from "react";
import { View, Text, Image } from "react-native";
import type { StackScreenProps } from '@react-navigation/stack';

import styles from "./style";
import { Header } from "Component/index";
import { useAppSelector } from 'Store/Hooks';
import { RootStackType } from "Navigation/Types";


// NotificationDetails Type
type Props = StackScreenProps<RootStackType, 'NotificationDetail'>;

const NotificationDetail: FC<Props> = (props) => {

    const goBack = () => props.navigation.goBack();

    const { user } = useAppSelector((state) => state.auth);

    const details = props.route.params?.item

    return (
        <View style={styles.main}>
            
           <Header title="Notification Details" 
           styleText={styles.headerText} 
           onPress={goBack} 
           mainView={styles.headerBody} 
           statusBarBackgroundColor={"#3858CF"} 
           color={"#fff"} />

            <View style={styles.botCover}>
                <Image source={require("Asset/image/Frame26.png")} style={styles.lolaImg} />
                <Text style={styles.botText}>Lola from Remedial</Text>
            </View>

            <View style={styles.userCover}>
                <Text style={styles.nameText}>Hi {user.name?.split(" ")[0]},</Text>
            </View>

            <View style={styles.descCover}>
                <Text style={styles.descText}>
                    {details.description}
                </Text>
            </View>
        </View>
    )
};

export default NotificationDetail;