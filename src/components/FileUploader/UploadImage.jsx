import { useEffect, useState } from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { Alert } from 'react-native';
import { Platform } from 'react-native';
import { PermissionsAndroid } from 'react-native';
import { COLORS, normalizeHeight } from '../../constants/theme';
import CustomText from '../../Helper/CustomText';
import { RFValue } from 'react-native-responsive-fontsize';
import { CameraAdd01Icon, Image02Icon, ViewIcon } from 'hugeicons-react-native';
import { showSnackbar } from '../ErrorComponents/GlobalSnackbar';
import { BlurView } from '@react-native-community/blur';
import FastImage from 'react-native-fast-image';


const UploadImage = ({ onChange, url, image, title, allowMultiple, video, errors, edit, profile, productImage, onPress }) => {
    const [background, setBackground] = useState([])
    console.log("⚡️🤯 ~ UploadImage.jsx:18 ~ background:", background)

    const [visible, setVisible] = useState(false);

    // ================= Request Camera Permission =====================
    const requestCameraPermission = async () => {
        if (Platform.OS === 'android') {

            try {

                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    {
                        title: 'Camera Permission',
                        message: 'App needs camera permission',
                    },
                );

                // If CAMERA Permission is granted
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        } else return true;
    };
    // ================= Request External Write Permission =====================

    const requestExternalWritePermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                    {
                        title: 'External Storage Write Permission',
                        message: 'App needs write permission',
                    },
                );
                // If WRITE_EXTERNAL_STORAGE Permission is granted
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                console.warn('Write permission err', err);
            }
            return false;
        } else return true;
    };


    // ======================= capture image by camera  =======================
    const captureImage = async (type) => {

        let options = {
            mediaType: type,
            quality: 1,
        };
        let isCameraPermitted = await requestCameraPermission();
        let isStoragePermitted = await requestExternalWritePermission();

        // if (isCameraPermitted && isStoragePermitted) {
        if (isCameraPermitted) {
            await launchCamera(options, (response) => {

                if (response.didCancel) {
                    Alert.alert('Cancelled', 'Post selection cancelled');
                    return;
                } else if (response.errorCode == 'camera_unavailable') {
                    Alert.alert('Camera not available on device');
                    return;
                } else if (response.errorCode == 'permission') {
                    Alert.alert('Permission not satisfied');
                    return;
                } else if (response.errorCode == 'others') {
                    Alert.alert(response.errorMessage);
                    return;
                }
                const { uri, fileSize, type } = response?.assets[0];
                // -------------------------------- Image feature start's from here --------------------------------------------------
                if (type.includes('image')) {
                    const isLt5MB = isLessThanTheMB(fileSize, 8)
                    if (!isLt5MB) {
                        Alert.alert(`Image size must be smaller than 8MB!`)
                        return
                    } else {
                        setBackground(uri)
                        onChange(uri);
                    }
                }

            });
        }
        else {
            console.log("elseeeeeee")
        }
    };

    // ======================= capture image by gallery  =======================
    const captureVideo = async (type) => {
        let options = {
            mediaType: type,
            quality: 1,
            videoMaxDuration: 180, // Set maximum video duration to 3 minutes (in seconds)
            storageOptions: {
                path: 'videos',
                waitUntilSaved: true,
            },
        };
        let isCameraPermitted = await requestCameraPermission();
        let isStoragePermitted = await requestExternalWritePermission();

        if (isCameraPermitted) {
            await launchCamera(options, (response) => {
                if (response.didCancel) {
                    Alert.alert('Cancelled', 'Post selection cancelled');
                    return;
                } else if (response.errorCode == 'camera_unavailable') {
                    Alert.alert('Camera not available on device');
                    return;
                } else if (response.errorCode == 'permission') {
                    Alert.alert('Permission not satisfied');
                    return;
                } else if (response.errorCode == 'others') {
                    Alert.alert(response.errorMessage);
                    return;
                }

                const { uri, fileSize, type, duration } = response?.assets[0];

                if (type.includes('video')) {
                    const isLt50MB = isLessThanTheMB(fileSize, 50);
                    const isLessThan3Min = duration <= 180;
                    if (!isLt50MB || !isLessThan3Min) {
                        Alert.alert(`Video size must be smaller than 50MB and duration less than 3 minutes!`);
                        return;
                    } else {
                        setBackground(uri);
                        onChange(uri);
                    }
                } else {
                    console.log("Selected file is not a video");
                }
            });
        } else {
            console.log("Camera permission not granted");
        }
    };

    // ======================= capture image by gallery  =======================
    const pickImage = (type) => {
        let options = {
            mediaType: 'photo', // Force photo only
            quality: 1,
            selectionLimit: allowMultiple ? 10 : 1,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                Alert.alert('Cancelled', 'Post selection cancelled');
                return;
            } else if (response.errorCode == 'camera_unavailable') {
                Alert.alert('Camera not available on device');
                return;
            } else if (response.errorCode == 'permission') {
                Alert.alert('Permission not satisfied');
                return;
            } else if (response.errorCode == 'others') {
                Alert.alert(response.errorMessage);
                return;
            }

            const assets = response.assets || [];
            const validUris = [];

            for (const asset of assets) {
                const { uri, fileSize, type, fileName } = asset;
                const name = asset.fileName;
                if (type.includes('image')) {
                    const isLt5MB = isLessThanTheMB(fileSize, 8);
                    if (!isLt5MB) {
                        Alert.alert(`Image size must be smaller than 8MB!`);
                        continue;
                    }
                    const source = {
                        uri,
                        type,
                        name,
                    }
                    validUris.push(source);
                }
            }

            if (validUris.length > 0) {
                if (allowMultiple) {
                    setBackground(validUris);
                    onChange(validUris);
                } else {
                    setBackground(validUris[0]);
                    onChange(validUris[0]);
                }
            }
        });
    };

    // =================== select modal ============================
    const isLessThanTheMB = (fileSize, smallerThanSizeMB) => {
        const isOk = fileSize / 1024 / 1024 < smallerThanSizeMB
        return isOk;
    }

    // =================== select modal ============================
    const selectModel = () => {
        Alert.alert(`Select a ${video ? 'video' : 'image'} from`, "", [
            {
                text: "Cancel",
                onPress: () => showSnackbar("User cancelled image picker"),
                style: "cancel",
            },
            {
                text: "Gallery",
                onPress: () => pickImage(video ? 'video' : 'photo'),
            },
            // {
            //     text: video ? "Video" : "Camera",
            //     onPress: () => video ? captureVideo('video') : captureImage('photo'),
            // },
        ])
    }

    useEffect(() => {
        requestCameraPermission();
        requestExternalWritePermission();
    }, []);

    return (
        <>
            {productImage ?
                <TouchableOpacity onPress={selectModel} activeOpacity={0.8} className="bg-white rounded-2xl overflow-hidden">
                    <>
                        {image ?
                            <View className='relative overflow-hidden'>
                                <FastImage
                                    priority={FastImage.priority.high}
                                    source={{ uri: image, cache: FastImage.cacheControl.immutable }}
                                    className="self-center rounded-2xl bg-slate-200/70 relative border border-slate-200 z-10"
                                    style={{
                                        width: normalizeHeight(115),
                                        height: normalizeHeight(115),
                                        alignSelf: "center",
                                        borderCurve: "continuous"
                                    }}
                                    alt='FOOD IMAGE'
                                />
                            </View>
                            : <>
                                {/* Handle both array and object cases for background */}
                                {Array.isArray(background) ? (
                                    background.length > 0 && (
                                        <FastImage
                                            priority={FastImage.priority.high}
                                            source={{ uri: background[0].uri, cache: FastImage.cacheControl.immutable }}
                                            className="self-center rounded-2xl bg-slate-200/70 border border-slate-200"
                                            style={{
                                                width: normalizeHeight(115),
                                                height: normalizeHeight(115),
                                                alignSelf: "center",
                                                borderCurve: "continuous"
                                            }}
                                            alt='FOOD IMAGE'
                                        />
                                    )
                                ) : (
                                    background?.uri && (
                                        <FastImage
                                            priority={FastImage.priority.high}
                                            source={{ uri: background.uri, cache: FastImage.cacheControl.immutable }}
                                            className="self-center rounded-2xl bg-slate-200/70 border border-slate-200"
                                            style={{
                                                width: normalizeHeight(115),
                                                height: normalizeHeight(115),
                                                alignSelf: "center",
                                                borderCurve: "continuous"
                                            }}
                                            alt='FOOD IMAGE'
                                        />
                                    )
                                )}

                                {(!background ||
                                    (Array.isArray(background) && background.length === 0) ||
                                    (!Array.isArray(background) && !background.uri)) && (
                                        <View className="self-center rounded-2xl bg-slate-200/50 border-2 border-slate-200 justify-center items-center space-y-1.5"
                                            style={{
                                                width: normalizeHeight(115),
                                                height: normalizeHeight(115),
                                                alignSelf: "center",
                                                borderCurve: "continuous"
                                            }}>
                                            <CameraAdd01Icon size={RFValue(22)} color={COLORS.black} />
                                            <CustomText className="font-lex text-black capitalize tracking-normal" variant={"h7"}>
                                                Add photo
                                            </CustomText>
                                        </View>
                                    )}
                            </>}
                    </>
                </TouchableOpacity>
                :
                <TouchableOpacity className='flex-row items-center space-x-1.5' activeOpacity={0.8} onPress={selectModel}>
                    <View className='bg-white flex-1 justify-center items-start rounded-lg px-3' style={{ borderCurve: 'continuous', height: normalizeHeight(45) }}>
                        <CustomText
                            className={`${(Array.isArray(background) && background[0]?.uri) ||
                                (!Array.isArray(background) && background?.uri ?
                                    "font-lex text-black" : "font-lex text-slate-400"
                                )} capitalize tracking-tighter font-lexMed`}
                            style={{ fontSize: RFValue(13) }}
                            numberOfLines={1}
                        >
                            {Array.isArray(background) ?
                                (background[0]?.uri || "Choose file") :
                                (background?.uri || "Choose file")
                            }
                        </CustomText>
                    </View>
                    <TouchableOpacity activeOpacity={0.8} className="p-2" onPress={selectModel}>
                        <Image02Icon size={RFValue(22)} color={COLORS.primary} />
                    </TouchableOpacity>
                    {edit && <TouchableOpacity activeOpacity={0.8} className="" onPress={() => setVisible(!visible)}>
                        <ViewIcon size={RFValue(22)} color={COLORS.primary} />
                    </TouchableOpacity>}
                </TouchableOpacity>
            }

            <ImageModalView
                visible={visible}
                setVisible={setVisible}
                background={Array.isArray(background) ? background[0]?.uri : background?.uri}
            />
        </>
    );
};

const ImageModalView = ({ visible, setVisible, background }) => {
    return (
        <Modal
            visible={visible}
            transparent={true}
            statusBarTranslucent={true}
            animationType="fade"
            onRequestClose={() => setVisible(false)}
            presentationStyle="overFullScreen"
            style={{ flex: 1 }}
        >
            <TouchableOpacity onPress={() => setVisible(false)} className='flex-1' >
                <BlurView
                    style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
                    blurType="light"
                    blurAmount={Platform.OS === 'ios' ? 2 : 4}
                    reducedTransparencyFallbackColor="white"
                />
                <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/10" />
                <View className='flex-1 justify-center items-center rounded-xl' >
                    <FastImage
                        priority={FastImage.priority.high}
                        source={{ uri: background }}
                        style={{ width: "85%", height: normalizeHeight(300), borderRadius: 20 }}
                        resizeMode={FastImage.resizeMode.contain}
                    />
                </View>
            </TouchableOpacity>

        </Modal>
    )
}

export default UploadImage;
