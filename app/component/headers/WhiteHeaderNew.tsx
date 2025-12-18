import React, { FC} from "react";
import { StatusBar, View, SafeAreaView, Text, Image,TouchableOpacity, StatusBarStyle, ViewStyle, TextStyle} from "react-native";
import Icon from "react-native-vector-icons/Feather"
import LinearGradient from 'react-native-linear-gradient';

import styles from "./style";

interface Props{
    title?:string
    barStyle: StatusBarStyle
    statusBarBackgroundColor: string
    mainView: ViewStyle
    onPress: () => void
    color: string
    styleText?:  TextStyle
}

const WhiteHeaderNew:FC<Props> = (props): JSX.Element => {
   
    return (
        <SafeAreaView>
			<StatusBar barStyle={props.barStyle} backgroundColor={props.statusBarBackgroundColor} hidden={false} />
			
				<View style={[styles.mainHeader, props.mainView]}>
					 <TouchableOpacity onPress={props.onPress} >
							<Image source={require("Asset/image/trailing-icon.png")} style={styles.lineImg} /> 
						</TouchableOpacity>
					<View style={styles.titleCover1}>
						<Text style={props.styleText || {}}>{props.title}</Text>
					</View>
				</View>
		
			</SafeAreaView>
	)
}

export default WhiteHeaderNew;