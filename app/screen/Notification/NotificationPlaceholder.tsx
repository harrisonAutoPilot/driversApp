import React, { FC } from "react";
import { View } from 'react-native';
import styles from "./style";



const NotificationPlaceholder: FC = () => {

    return (
        <View>
            <View style={styles.listContainerP} >
                <View style={styles.listIconP} />

                <View style={styles.listTextView}>
                    <View style={styles.listTextInnerViewP} />
                    <View style={styles.descViewP} />
                </View>

                <View style={styles.thrashIconP} />

            </View>

            <View style={styles.listContainerP} >
                <View style={styles.listIconP} />

                <View style={styles.listTextView}>
                    <View style={styles.listTextInnerViewP} />
        
                    <View style={styles.descViewP} />

                </View>

                <View style={styles.thrashIconP} />

            </View>

            <View style={styles.listContainerP} >
                <View style={styles.listIconP} />

                <View style={styles.listTextView}>
                    <View style={styles.listTextInnerViewP} />
                    <View style={styles.descViewP} />
                </View>
                <View style={styles.thrashIconP} />

            </View>

            <View style={styles.listContainerP} >
                <View style={styles.listIconP} />
                <View style={styles.listTextView}>
                    <View style={styles.listTextInnerViewP} />
                    <View style={styles.descViewP} />
                </View>
                <View style={styles.thrashIconP} />
            </View>
        </View>

    );
}
export default NotificationPlaceholder;