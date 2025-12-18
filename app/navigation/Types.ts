import { DeliveryData, onGoingDeliveryType} from "Store/Redux-Types"


export type DrawerType = {
    Home: undefined
    Account: undefined
    Notification: undefined
    Delivery:{
        id?: number
    }
    Support:undefined
}

export type SplashStackType = {
    Splash: undefined
}

export type UnAuthenticatedStackType = {
    Login: undefined
    ForgotPin: undefined
}



export type RootStackType = {
    Root: undefined
    DeliverySuccess: {
        details: DeliveryData | null
    } 
    DeliveryDetails: {
        item: DeliveryData
    }
    NotificationDetail: {
        item: {
            id: number;
            description: string
        }           
    }
    PendingDetails: {
        item:DeliveryData
    }
    ViewDelivery: {
        item: DeliveryData
    }
    OngoingDelivery:{
        item: DeliveryData
    }

}

