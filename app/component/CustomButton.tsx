import { StyleSheet, View, TouchableOpacityProps, TouchableOpacity, StyleProp, TextStyle } from 'react-native'
import React from 'react'
import { Text, useTheme } from 'react-native-paper'
import { Colors } from '../config/colors'

interface Buttonprops extends TouchableOpacityProps {
  title: string,
  titleStyle?: StyleProp<TextStyle>,
  children?: React.ReactElement
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: '100%'
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    paddingVertical: 14
  }
})

export default function CustomButton({
  onPress,
  disabled,
  title,
  style,
  titleStyle,
  children,
  testID
}: Buttonprops) {
  const { colors } = useTheme()
  const disabledStyle = { opacity: 0.5, backgroundColor: Colors.disabledBackground };
  const buttonDisabledStyle = disabled ? disabledStyle : null;

  return (
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={[{backgroundColor: colors.primary}, styles.button, buttonDisabledStyle, style]}
        testID={testID}
      >
        {children}
        <Text variant="labelLarge" style={[{ color: disabled ? colors.onSurface : colors.onPrimaryContainer }, titleStyle]}>
          {title}
        </Text>
        
      </TouchableOpacity>
    </View>
  )
}