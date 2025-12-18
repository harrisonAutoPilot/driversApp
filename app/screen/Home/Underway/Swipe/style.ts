import {StyleSheet} from "react-native";

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#3858CF',
    alignSelf: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    borderRadius:100,
},
underlayContainer: {
    position: 'absolute',
    backgroundColor: '#3858CF',
    borderRadius:100,
    paddingLeft:100
},
iconContainer: {
  position: 'absolute',
  alignItems: 'center',
  justifyContent: 'center',
  left:5,
  zIndex:9000
},
innerIconContainer: {
  alignItems: 'center',
  justifyContent: 'center',
},
titleContainer: {
  justifyContent: 'center',
  alignItems: 'center',
  zIndex:90
},
title: {
  color: '#fff',
  fontSize: 14,
  maxWidth: '80%',
  textAlign: 'center',
},

});

export default styles