import React, { FC } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Icon from 'react-native-vector-icons/Feather';


import styles from "./style";
import { NotificationData } from "Store/Redux-Types";


type Props = {  
    navigation: () => void,
    item:{
        id:number
        description:string
        created_at:string
        title:string
    };
}

const List: FC<Props> = (props) => {
  
    const item: NotificationData = props.item;
    
   const redirectToNavigationDetail = props.navigation;


    const getRandomColor = (id:number) => {
        let ids = (id)
        let shade;
        let shadeText;
    
        if (ids % 2 === 0) {
            shade = `rgba(56, 88, 207, 0.06)`;
            shadeText = `#3858CF`;
        } else {
            shade = `rgba(124, 207, 36, 0.06)`;
            shadeText = `#469D00`;
        }
        return {shade, shadeText};
    }
    




    return (
        <View >
            <TouchableOpacity style={[styles.listContainer, {backgroundColor : getRandomColor(item.id).shade, borderColor: getRandomColor(item.id).shade}]} onPress={() => redirectToNavigationDetail()}>
            <View style={[styles.listIcon, {backgroundColor: getRandomColor(item.id).shade}]}>
                <Icon name="bell" color={getRandomColor(item.id).shadeText} size={20}/>
            </View>
            <View style={styles.listTextView}>
                <View style={styles.listTextInnerView}>
                    <View>
                        <Text style={[styles.listTitle, {color: getRandomColor(item.id).shadeText, borderColor: getRandomColor(item.id).shadeText}]}>{item.title}</Text>
                    </View>
                </View>
                <View style={styles.descView}>
                    <Text style={styles.desc} numberOfLines={1}>{item.description}</Text>
                </View>
            </View>
            <View style={styles.thrashIcon}>
            <Text style={[styles.desc]}>{item.created_at.substring(0, 10).split('-').reverse().join('/')}</Text>
            </View>
            </TouchableOpacity>
        </View>
    )
};

export default List;