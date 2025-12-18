import React from "react";
import { Dimensions } from 'react-native';
import { createDrawerNavigator, DrawerContentComponentProps } from '@react-navigation/drawer';

import DrawerContent from "Component/drawer";
import Home from "Screen/Home";
import Account from "Screen/Account";
import Notification from "Screen/Notification";
import Delivery from "Screen/Delivery/Deliveries";
import Support from "Screen/Support";
import { DrawerType } from "./Types"


const Drawer = createDrawerNavigator<DrawerType>();

const DrawerNavigator = () => {
    
    return (
        <Drawer.Navigator    
            screenOptions={{ 
                drawerStyle: {
                    width: Dimensions.get('window').width / 1.22,
                  },
                headerShown: false,
              }}
            
            drawerContent={ (props: DrawerContentComponentProps) => <DrawerContent  {...props}  />}>
            <Drawer.Screen name="Home" component={Home} />
            <Drawer.Screen name="Account" component={Account} />
            <Drawer.Screen name="Notification" component={Notification} />
            <Drawer.Screen name="Delivery" component={Delivery} />
            <Drawer.Screen name="Support" component={Support} />
        </Drawer.Navigator>
    )
}

export default DrawerNavigator;

