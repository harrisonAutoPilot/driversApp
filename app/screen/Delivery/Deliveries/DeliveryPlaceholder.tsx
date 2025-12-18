import React, { FC } from "react";
import { View, } from 'react-native';
import styles from "./style";


const DeliveryPlaceholder: FC = () => {

  return (

    <View>
      <View style={styles.cardCover} >
        <View style={styles.imgCoverP}>
          <View style={styles.truckImg} />
        </View>
        <View style={styles.contentCover}>
          <View style={styles.lineLg} />
          <View style={styles.lineSm} />
        </View>
        <View style={styles.priceCoverP} />


      </View>

      <View style={styles.cardCover} >
        <View style={styles.imgCoverP}>
          <View style={styles.truckImg} />
        </View>
        <View style={styles.contentCover}>
          <View style={styles.lineLg} />
          <View style={styles.lineSm} />
        </View>
        <View style={styles.priceCoverP} />


      </View>
      <View style={styles.cardCover} >
        <View style={styles.imgCoverP}>
          <View style={styles.truckImg} />
        </View>
        <View style={styles.contentCover}>
          <View style={styles.lineLg} />
          <View style={styles.lineSm} />
        </View>
        <View style={styles.priceCoverP} />


      </View>
      <View style={styles.cardCover} >
        <View style={styles.imgCoverP}>
          <View style={styles.truckImg} />
        </View>
        <View style={styles.contentCover}>
          <View style={styles.lineLg} />
          <View style={styles.lineSm} />
        </View>
        <View style={styles.priceCoverP} />


      </View>
      <View style={styles.cardCover} >
        <View style={styles.imgCoverP}>
          <View style={styles.truckImg} />
        </View>
        <View style={styles.contentCover}>
          <View style={styles.lineLg} />
          <View style={styles.lineSm} />
        </View>
        <View style={styles.priceCoverP} />


      </View>

    </View>

  );
}
export default DeliveryPlaceholder;