import React from "react";
import { View, Text } from "react-native";

import globalStyles from "Component/GlobalStyle";

const ToastView = (err: string) => {
    return  {
        error: () =>
        (
            <View style={[globalStyles.errMainView]}>
                <Text style={globalStyles.failedResponseText}>{err}</Text>
            </View>
        ),
    };
}

export default ToastView;