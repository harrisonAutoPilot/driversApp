import React, { FC } from "react";
import { View } from "react-native";
import Fcon from 'react-native-vector-icons/Feather';


import { SwipeButton } from './src/SwipeButton';

type Props = {  
  showSuccessDelivery:() => void,
  }


const Swipe: FC<Props> = (props) => {
  return (

     <View>
        <SwipeButton
          Icon={< Fcon name="chevrons-right" size={22} color={'#3858CF'} />}
          onComplete={props.showSuccessDelivery}
          title="SWIPE RIGHT TO COMPLETE"
            />
      </View>

  );


}

export default Swipe

