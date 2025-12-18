import type { StackScreenProps } from '@react-navigation/stack';
import type { DrawerScreenProps } from '@react-navigation/drawer';
import { RootStackType, DrawerType } from "Navigation/Types";
import type { CompositeScreenProps } from '@react-navigation/native';
import { ImageSourcePropType } from "react-native";

import { DeliveryData } from "Store/Redux-Types";

export type Props =  CompositeScreenProps<
DrawerScreenProps<DrawerType, 'Delivery'>,
StackScreenProps<RootStackType>>;

export type DetailsProps = StackScreenProps<RootStackType, 'DeliveryDetails'>;

export type ViewDeliveryProps = StackScreenProps<RootStackType, 'ViewDelivery'>;

export type NavigationProps = {
    navigation : Props['navigation']
}

export type PendingCardProps = {
  item: DeliveryData,
  title: string,
  image: ImageSourcePropType,
  onPress: () => void;

};

export type TripComponentProp = {
  image: ImageSourcePropType
  trip: string
}

export type Location = {
  address?: string
  latitude: number,
  longitude: number
};
