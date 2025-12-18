import React from 'react'
import { Animated, StyleProp, TextStyle } from 'react-native';

// import { spin } from '../utils/animation'; //import the spin interpolate
import { spin } from './Spin';
import Icon from 'react-native-vector-icons/Feather';


interface IAnimatedIconProps {
  styles?: StyleProp<TextStyle>
  name:string;
  size:number
}

export const AnimatedIcon: React.FC<IAnimatedIconProps> = (props: IAnimatedIconProps) => {
  return (
    <Animated.View style={{ transform: [{ rotate: spin }] }} > 
      <Icon
        size={props.size}
        color={'#fff'}
        name={props.name}
        style={props.styles}
      />
    </Animated.View>
  );
}