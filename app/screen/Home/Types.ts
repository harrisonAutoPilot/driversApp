import type { CompositeScreenProps } from '@react-navigation/native';
import type { DrawerScreenProps } from '@react-navigation/drawer';
import type { StackScreenProps } from '@react-navigation/stack';


import { DrawerType, RootStackType } from "Navigation/Types";

export type HomeProps = CompositeScreenProps<
    DrawerScreenProps<DrawerType, "Home">,
    StackScreenProps<RootStackType>

>;


export type PendingProps = CompositeScreenProps<
StackScreenProps<RootStackType, 'PendingDetails'>,
DrawerScreenProps<DrawerType>>



export type NavigationProps = {
    navigation : HomeProps['navigation']
}

export type Location = {
    address?: string
    latitude: number,
    longitude: number
};


export type Distance = {
    distance: number
    time: number
}

export type LocationUpdate = {
    store_id?: number
    latitude: number,
    longitude: number
};
