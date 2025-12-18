import type { StackScreenProps } from '@react-navigation/stack';
import type { DrawerScreenProps } from '@react-navigation/drawer';
import type { CompositeScreenProps } from '@react-navigation/native';

import { RootStackType, DrawerType } from "Navigation/Types";

export type Props =  CompositeScreenProps<
DrawerScreenProps<DrawerType, 'Notification'>,
StackScreenProps<RootStackType>>;


export type NotificationProps = StackScreenProps<RootStackType, 'NotificationDetail'>;

