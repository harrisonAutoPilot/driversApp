import React, { FC} from "react";
import { View, Text, Image,Linking,Alert, TouchableOpacity, FlatList } from "react-native";

import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import styles from "./style";
import { Header } from "Component/index";
import Icon from 'react-native-vector-icons/Feather';

import ListEmptyComponent from "./listEmpty"

import links, { TLinks } from "./links";

import { Props } from "./Types";


const Support: FC<Props> = (props) => {


    const dispatch = useAppDispatch();



    const redirectToScreen = (route: string) => {
        if (route === "call"){
            mobileCall()
        }else if (route === "chat"){
            whatsappMessage()
        }else{
            sendEmail()
        }
     
            
        
    };


    const mobileCall = () => Linking.openURL(`tel:${'07081402414'}`);

    const whatsappMessage = () => {
  
      // Needs to be implemented
      let URL = 'whatsapp://send?text=' + 'Hello' + '&phone=2347081402414';
  
      Linking.openURL(URL)
        .then((data) => {
          console.log('WhatsApp Opened');
        })
        .catch(() => {
          Alert.alert('Make sure Whatsapp installed on your device');
        });
    };
  
  
    const sendEmail = () => {
  
      Linking.openURL('mailto:info@remedialhealth.com');
  
    }
  
  
  


    const goBack = () => props.navigation.goBack();
    

    const List = ({ item }: { item: TLinks }) => (
        <TouchableOpacity style={styles.contactView} onPress={() => redirectToScreen(item.route)}>
            <View style={styles.routeInnerView}>

                <View style={styles.routeTextView}>
                    <View style={styles.routeTextIconView}>
                        <Image source={item.icon} style={styles.smIconImg} />

                    </View>
                   <View>
                   <Text style={styles.routeText}>{item.name}</Text>
                    <Text style={styles.descText}>{item.desc}</Text>
                    <Text style={styles.descText}>{item.route === "mail" ? "info@remedialhealth.com" : "2347081402414"}</Text>
                   </View>

                </View>
                <View style={styles.chevronIcon}>
                    <Icon name="chevron-right" size={22} color="#9E9E9E" />
                </View>
            </View>
        </TouchableOpacity>

    )

    return (
        <View style={styles.view}>

            <Header title="Contact Support"
                styleText={styles.headerText}
                onPress={goBack}
                mainView={styles.headerBody}
                statusBarBackgroundColor={"#3858CF"}
                color={"#fff"} />

            <View style={styles.mainBody}>

            
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={links}
                        keyExtractor={item => item.id.toString()}
                        ListEmptyComponent={ListEmptyComponent}
                        renderItem={List}
                        ListFooterComponent={<View style={{ height: 50 }} />}
                    />

            </View>

        </View>
    )
};

export default Support;

