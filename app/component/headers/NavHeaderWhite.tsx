import React, { FC} from "react";
import { StatusBar, View, SafeAreaView, Text, TouchableOpacity, StatusBarStyle, ViewStyle, TextStyle} from "react-native";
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

const HeaderWhite:FC<Props> = (props): JSX.Element => {
   
    return (
        <SafeAreaView>
			<StatusBar barStyle={props.barStyle} backgroundColor={props.statusBarBackgroundColor} hidden={false} />
			<LinearGradient
                colors={['#fff', '#fff']}
                style={styles.headerCover}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                //style={props.mainBody}
            >
				<View style={[styles.mainHeaderWhite, props.mainView]}>
					 <TouchableOpacity onPress={props.onPress} >
							<Icon name="arrow-left" color={props.color} size={20}/>
						</TouchableOpacity>
					<View style={styles.titleCover}>
						<Text style={props.styleText || {}}>{props.title}</Text>
					</View>
				</View>
		</LinearGradient>
			</SafeAreaView>
	)
}

export default HeaderWhite;