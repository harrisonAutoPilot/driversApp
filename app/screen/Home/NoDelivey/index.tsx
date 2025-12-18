import React from "react";
import { View, Text, Image } from "react-native";

import styles from "./styles";
import { BtnLg } from "Component/index"

type Props = {
    pending: () => void
    start: () => void
    pendingDelivery: {
        meta: {
            total: number
        }
    }
}

const NoDelivery = ({ pending, start, pendingDelivery }: Props) => {
    // ✅ FIXED: Add null checks to prevent crashes
    const totalPending = pendingDelivery?.meta?.total ?? 0;
    
    return (
        <View style={styles.bottomsheet}>
            <View style={styles.deliveryTextContainer}>
                <Text style={styles.deliveryText}>Pending Deliveries </Text>
                <View style={styles.countCover}>
                    <Text style={styles.countText}>{totalPending}</Text>
                </View>
            </View>
            <View style={styles.noDelivery}>
                {totalPending < 1 ?
                    <View style={styles.iconHolder}>
                        <Image style={styles.doubleArrowImg} source={require("Asset/image/Truck.png")} />
                    </View>
                    :
                    <View>
                        <BtnLg
                            title="VIEW PENDING DELIVERIES"
                            onPress={pending}
                            style={styles.btnOutline}
                            styles={styles.btnText}
                        />
                        <View style={styles.deliveryTextView} />

                        <BtnLg title="START ALL (MAX 10)" onPress={start} />

                    </View>
                }
            </View>
        </View>
    );
}
export default NoDelivery