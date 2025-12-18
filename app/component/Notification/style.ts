import { StyleSheet } from "react-native";
import { Colors } from "../../config/colors";
import { scaleFontSize, horizontalScale, verticalScale } from "../../config/scaling";

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 12,
    },
    imgCover: {
        width: 22,
        height: 22,
        borderRadius: 8,
        alignItems: 'center',
       backgroundColor: Colors.white,
    //    padding: verticalScale(6),
       justifyContent: "center"
    },
    logoImg: {
        width: 22,
        height: 22,
        justifyContent: "center",
        alignSelf: "center",
        resizeMode: 'contain',
        borderRadius: 8,
    },
    titleText: {
        color: Colors.onWarning,
    },
    bodyText: {
        color: Colors.outerSpace,
        marginTop: verticalScale(4),
        marginBottom: verticalScale(16),
    },
    modalContainer: {
        backgroundColor: 'rgba(23, 27, 44, 0.6)',
        flex: 1,
        flexDirection: 'column-reverse',
        justifyContent: 'center',
        alignItems: 'center'
      },
      modalContent: {
        borderRadius: 16,
        width: '90%',
        paddingVertical: verticalScale(14),
        paddingHorizontal: horizontalScale(8),
        backgroundColor: Colors.lavender
      },
      btn: {
        alignSelf: "flex-start", 
        paddingHorizontal: horizontalScale(16),
        paddingVertical: verticalScale(8),
        borderRadius: 100,
        backgroundColor: Colors.deepBlue,
        
      }
});

export default styles;