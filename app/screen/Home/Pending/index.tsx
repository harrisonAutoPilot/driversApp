import React, { FC, useCallback, RefObject } from "react";
import { View, Text, Image } from "react-native";

import styles from "./style";
import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { BtnLg } from "Component/index"


interface PendingProps {
  bottomSheetModalRef: RefObject<BottomSheetModal>;
  start: () => void
  ids: Array<number>
  multiple: () => void
};

const PendingModal: FC<PendingProps> = ({ bottomSheetModalRef, start, ids, multiple }) => {

  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
    bottomSheetModalRef?.current?.snapToIndex(index)
  }, []);

  const startAll = () => {
    bottomSheetModalRef.current?.close()
    start();
  };

  const startMultiple = () => {
    bottomSheetModalRef.current?.close()
    multiple();
  };


  return (
    <BottomSheetModalProvider>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        animateOnMount={true}
        snapPoints={["38%"]}
        onChange={handleSheetChanges}
        keyboardBlurBehavior="restore"
        detached={false}
        style={styles.addStoreBottomSheet}
        containerStyle={{ backgroundColor: "rgba(0,0,0,0.3)" }}
      >
        <View style={styles.bottomSheet}>
          <View style={styles.carIcon}>
            <Image source={require("Asset/image/TruckBlue.png")} style={styles.carIconImg} />
          </View>
          <View>
            <Text style={styles.header}>Start Delivery</Text>
            <Text style={styles.subheader}>Select option below</Text>
          </View>
        </View>

        <View >
          <View style={styles.deliveryTextView} />
          {ids.length > 0 &&

          <BtnLg
            title="START ONLY SELECTED"
            style={styles.btnOutline}
            styles={styles.btnText}
            onPress={startMultiple}
          />}
          <View style={styles.deliveryTextView} />
          <BtnLg title="START ALL (MAX 10)" onPress={startAll} />
        </View>
      </BottomSheetModal>

    </BottomSheetModalProvider>

  )
};



export default PendingModal

