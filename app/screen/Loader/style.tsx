import { StyleSheet} from "react-native";

const styles = StyleSheet.create({
    modalContainer: {
      backgroundColor: 'rgba(23, 27, 44, 0.6)',
      flex: 1,
      flexDirection: 'column-reverse',
      justifyContent: 'center',
      alignItems: 'center'
    },
    modalContent: {
      borderRadius: 16,
      width: 80,
      height: 80,
      padding: 17,
      backgroundColor: "#fff"
    },
  })

export default styles;