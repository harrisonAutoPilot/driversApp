import { Dimensions } from "react-native";
import DeviceInfo from "react-native-device-info";

const {width, height} = Dimensions.get('window');

const isSmall = width <= 375 && !DeviceInfo.hasNotch();

const guildlineBaseWidth = () => {
    if(isSmall){
        return 330;
    }
    return 450;
};

const horizontalScale = (size: number) => (width / guildlineBaseWidth()) * size;

const guildlineBaseHeight = () => {
    if(isSmall){
        return 550;
    }

    if (width < 481){
        return 844;
    }
    return 870;
}

const verticalScale = (size: number) => {
    const res = (height / guildlineBaseHeight()) * size;
    return res
}

const guildlineBaseFonts = () => {
    if(width > 480) {
        return 570;
    }
    return 390;
};

const scaleFontSize = (size: number) => {
    // console.log(Math.round(width / guildlineBaseFonts() * size))
    const res = Math.round(width / guildlineBaseFonts() * size)
    return res
}

export  {horizontalScale, verticalScale, scaleFontSize};