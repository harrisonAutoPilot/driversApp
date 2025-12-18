import React, { FC, useCallback, useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from "react-native";
import { ImageLibraryOptions, launchImageLibrary } from 'react-native-image-picker';
import Toast from 'react-native-toast-message';
import styles from "./style";
import { getUser, updateUserImage } from "Request/Auth";
import { cleanup } from "Store/Auth";
import * as myConstClass from 'Helper/Constants';
import Loader from "Screen/Loader";
import { SuccessMsg } from "Component/index";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import globalStyles from "Component/GlobalStyle";

// import StarRating from 'react-native-star-rating'; // COMMENTED OUT - uninstalled to debug allowFontScaling error
import { getRating } from "Request/Rating";


type UserDetailsProps = {
    title: string
    image: ImageSourcePropType
    value: string

};

const Profile: FC = () => {

    const dispatch = useAppDispatch();

    const [loader, setLoader] = useState(false);
    const [errMsg, setErrMsg] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    const { user, update, errors, updateMsg } = useAppSelector((state) => state.auth);
    const { rating } = useAppSelector((state) => state.rating);
    console.log(rating, "rat")


    useEffect(() => {
        if (update === "failed" && errors) {
            waitTime(errors.msg, "");
        }
        else if (update === "success") {
            waitTime("", updateMsg.message);
        }
    }, [update]);

    useEffect(() => {
        dispatch(getRating(user?.id));
        () => {
            dispatch(cleanup());
        }
    }, []);


    console.log('this is the user data', user)

    const pickImage = async () => {
        try {
            const options: ImageLibraryOptions = {
                mediaType: 'photo',
                includeBase64: true
            }

            const res = await launchImageLibrary(options);

            if (res.didCancel || !res.assets) return;
            else if (res.assets[0].fileSize && (res.assets[0].fileSize / 1024 / 1024) > 2) {
                waitTime2("Image size is too large")
            }
            else {
                setLoader(true)
                const path = `data:image/jpg;base64,${res.assets[0].base64}`;
                const payload = { picture: { path }, id: user.id }
                dispatch(updateUserImage(payload))
            }
        } catch (error) {
            waitTime2("ImagePicker Error")
        }
    };

    const wait = (timeout: number) => {
        return new Promise(resolve => setTimeout(resolve, timeout));
    };


    const waitTime = useCallback((err: string, suc: string) => {
        setLoader(false);
        if (suc) {
            setSuccessMsg(suc);
            Toast.show({
                type: 'tomatoToast',
                visibilityTime: 5000,
                autoHide: true,
                position: 'top',
                topOffset: 0
            });
            dispatch(getUser())
        } else {
            setErrMsg(err);
            Toast.show({
                type: 'error',
                visibilityTime: 5000,
                autoHide: true,
                position: 'top',
                topOffset: 0
            })
        }

        wait(4000).then(() => { dispatch(cleanup()) })
    }, []);

    const waitTime2 = useCallback((err: string) => {
        setLoader(false);
        setErrMsg(err);
        Toast.show({
            type: 'error',
            visibilityTime: 5000,
            autoHide: true,
            position: 'top',
            topOffset: 0
        })
    }, []);

    const toastConfig = {
        error: () => (
            <View style={[globalStyles.errMainView, styles.inputOuterView]}>
                <Text style={globalStyles.failedResponseText}>{errMsg}</Text>
            </View>
        ),

        tomatoToast: () => (
            <SuccessMsg title={successMsg} />
        )
    };


    const UserDetails: FC<UserDetailsProps> = ({ image, title, value }) => (
        <View style={styles.cardCover} >
            <View style={styles.locCover}>
                <View style={styles.locImgCover}>
                    <Image source={image} style={styles.locImg} />
                </View>
                <Text style={styles.locTextTitle}>{title}:</Text>
            </View>
            <View style={styles.valueCover}>
                <Text style={styles.locText}>{value}</Text>
            </View>
        </View>
    );


    return (
        <View style={styles.container}>

            <View style={styles.topCover}>

                <View style={styles.toastCover}>
                    {errMsg ? <Toast config={toastConfig} /> : null}
                    {successMsg ? <Toast config={toastConfig} /> : null}
                </View>

                <View style={styles.imgCover}>
                    <Image source={user.picture_url === null ? require("Asset/image/mee.jpg") : { uri: `${myConstClass.URL1}${user?.picture_url}` }} style={styles.img} />

                    <View style={styles.cameraCover}>
                        <TouchableOpacity onPress={pickImage}>
                            <Image source={require("Asset/image/camera.png")} style={styles.camImg} />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.topTextCover}>
                    <Text style={styles.agentNameText}>{user.name}</Text>
                    <Text style={styles.agentCodeText}>RH/DR/{user.id} - Registered Driver</Text>
                </View>
                {/* COMMENTED OUT - react-native-star-rating uninstalled to debug allowFontScaling error */}
                {/* {rating.rated_by > 0 &&
                <View style={{marginTop: 5}}>
                    <StarRating
                        disabled={true}
                        maxStars={5}
                        rating={rating.rating}
                        starSize={22}
                        fullStarColor={'gold'}
                    />
                </View>} */}
            </View>

            <View style={styles.bottomCover}>

                <UserDetails image={require("Asset/image/map-pin-fill.png")} title="location" value="Lagos/Ikeja" />
                <UserDetails image={require("Asset/image/agentPhone.png")} title="phone" value={user.phone} />
                <UserDetails image={require("Asset/image/agentEmail.png")} title="email" value={user.email} />

            </View>
            <Loader visible={loader} />

        </View>
    )
};

export default Profile;