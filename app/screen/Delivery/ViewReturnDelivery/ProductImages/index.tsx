import React, { FC, useState,useEffect, useRef  } from "react";
import { View, Text,Dimensions, Image, Pressable,FlatList, TouchableOpacity, ScrollView} from "react-native";
const screenWidth = Dimensions.get('window').width;
import Icon from "react-native-vector-icons/Feather"
import Modal from "react-native-modal";
import styles from "./style";


interface ConfirmProps {
 viewProduct: boolean;
  returnBack?:() => void;
  confirmCancel:() => void;
  cancelConfirm:() => void;

}


const ProductImages: FC<ConfirmProps> = (props) => {
  const [showRetrieve, setShowRetrieve] = useState(false);
  const [imageList, setImageList] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);

  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / screenWidth);
    setCurrentIndex(index);
  };

  const scrollToIndex = (index) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        x: index * screenWidth,
        animated: true,
      });
    }
  };



  useEffect(() => {
    if (props?.data?.items?.length > 0) {
      const allImages = props?.data.items.flatMap(item =>
        item.images?.map(image => ({
          id: image.id,
          url: image.image_url
        })) ?? []
      );
      setImageList(allImages);
    }
  }, [props?.data]);

const renderItem = ({ item }) => (
    <Image
      source={{ uri: item.url }}
      style={{
        width: screenWidth,
        height: 650,
        resizeMode: 'contain',
        marginBottom: 10
      }}
    />
  );


  return (
   <Modal
  isVisible={props.viewProduct}
  onBackdropPress={props.returnBack}
  onSwipeComplete={() => setShowRetrieve(false)}
  swipeDirection="down"
  animationIn="slideInUp"
  animationInTiming={300}
  animationOut="slideOutDown"
  animationOutTiming={300}
  useNativeDriver={false}
  hasBackdrop={true}
  backdropColor="#3858CF"
  backdropOpacity={0.2}
  coverScreen={true}>
  
  <View style={styles.body5}>
    {/* <View style={{ height: 550 }}>
      <FlatList
        data={imageList}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        pagingEnabled
        horizontal
        showsHorizontalScrollIndicator={true}
      />
    </View> */}
    <ScrollView
      horizontal
      // pagingEnabled
      showsHorizontalScrollIndicator={true}
      style={{ width: screenWidth, height: 550 }}
    >
      {/* {imageList.map((item) => (
        <Image
          key={item.id}
          source={{ uri: item.url }}
          style={{
            width: screenWidth,
            height: 550,
            resizeMode: 'contain',
            zIndex:9000
          }}
        />
      ))} */}

        <View style={{ width: screenWidth, height: 550, position: 'relative' }}>
          {/* Arrows */}
          {currentIndex > 0 && (
            <TouchableOpacity
              style={{
                position: 'absolute',
                left: 10,
                top: '45%',
                zIndex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: 20,
                padding: 8,
              }}
              onPress={() => {
                const prevIndex = Math.max(currentIndex - 1, 0);
                scrollToIndex(prevIndex);
              }}
            >
              <Icon name="chevron-left" size={24} color="#fff" />
            </TouchableOpacity>
          )}

          {currentIndex < imageList.length - 1 && (
            <TouchableOpacity
              style={{
                position: 'absolute',
                right: 10,
                top: '45%',
                zIndex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: 20,
                padding: 8,
              }}
              onPress={() => {
                const nextIndex = Math.min(currentIndex + 1, imageList.length - 1);
                scrollToIndex(nextIndex);
              }}
            >
              <Icon name="chevron-right" size={24} color="#fff" />
            </TouchableOpacity>
          )}

          {/* ScrollView */}
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            style={{ width: screenWidth, height: 250 }}
          >
            {imageList.map((item) => (
              <Image
                key={item.id}
                source={{ uri: item.url }}
                style={{
                  width: screenWidth,
                  height: 550,
                  resizeMode: 'cover',
                }}
              />
            ))}
          </ScrollView>
        </View>

        {/* Pagination Dots */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 10,
          }}
        >
          {imageList.map((_, index) => (
            <View
              key={index}
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: currentIndex === index ? '#3858CF' : '#ccc',
                marginHorizontal: 4,
              }}
            />
          ))}
        </View>
    </ScrollView>

    <TouchableOpacity style={styles.cancelBtn} onPress={props.returnBack}>
      <Text style={styles.cancelText}>CLOSE</Text>
    </TouchableOpacity>
  </View>
</Modal>
  )
};

export default ProductImages
