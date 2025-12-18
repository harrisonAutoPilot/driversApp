import { Linking } from "react-native";

export const mobileCall = (number: string | undefined ) => Linking.openURL(`tel:${number}`);

export const sms = (number: string) => Linking.openURL(`sms:${number}`);