import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { Alert } from 'react-native';
import { Platform } from 'react-native';
import { PermissionsAndroid } from 'react-native';
import { ArrowRight2, TickCircle } from 'iconsax-react-native';
import { Hp, Wp } from '../../constants/theme';
import FastImage from 'react-native-fast-image';
import { showSnackbar } from '../ErrorComponents/GlobalSnackbar';


const FileUploader = ({ onChange, url, image, title, video }) => {
    const [background, setBackground] = useState(url ?? '')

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

    // ======================= capture video by camera  =======================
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
            mediaType: type,
            quality: 1,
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
            } else {
                console.log("else");
            }

            if (type.includes('video')) {
                const isLt500MB = isLessThanTheMB(fileSize, 50)
                if (!isLt500MB) {
                    Alert.alert(`Video size must be smaller than 25MB or Video duration less than 1 min!`)
                    return
                } else {
                    setBackground(uri)
                    onChange(uri);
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
            {
                text: video ? "Video" : "Camera",
                onPress: () => video ? captureVideo('video') : captureImage('photo'),
            },
        ])
    }

    useEffect(() => {
        requestCameraPermission();
        requestExternalWritePermission();
    }, []);

    return (
        <TouchableOpacity onPress={selectModel} activeOpacity={0.8} className={` rounded-2xl items-center flex-row p-4 py-6 space-x-3  ${background.includes('https://') == true || background.includes('file://') == true ? "bg-primary" : "bg-white"}`} >
            {
                background.includes('https://') == true || background.includes('file://') == true ?
                    <TickCircle variant='Bold' size={Hp(3)} className={`${background.includes('https://') == true || background.includes('file://') == true ? "text-white" : "text-slate-400"}`} /> : <FastImage priority={FastImage.priority.high} source={image} style={{ width: Wp(8), height: Wp(8) }} />
            }
            <View className='flex-1 ios:space-y-0.5' >
                <Text style={{ fontSize: Hp(2) }} className={`${background.includes('https://') == true || background.includes('file://') == true ? "text-white" : "text-black"} font-lexSemi tracking-tight`} >{title}<Text className="text-red-400">*</Text>
                </Text>
            </View>
            <ArrowRight2 size={Hp(3)} className={`${background.includes('https://') == true || background.includes('file://') == true ? "text-white" : "text-slate-300"}`} variant='Bold' />
        </TouchableOpacity>
    );
};

export default FileUploader;
