import { useEffect, useCallback } from 'react';
import { StatusBar } from 'react-native';
import { normalizeModerately } from '../../../constants/theme';
import { useNavigation } from '@react-navigation/native';
import images from '../../../constants/images';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, ZoomIn, ZoomOut } from 'react-native-reanimated';
import Storage from '../../../redux/storage';
import FastImage from 'react-native-fast-image';
export default function SplashScreen() {
    const navigation = useNavigation();

    const loginInCheck = useCallback(async () => {
        try {
            const data = await Storage.getItem('@storage_refresh');
            const onBoarding = await Storage.getItem('@onBoarding');

            if (data) {
                navigation.replace('tabs');
            } else {
                if (onBoarding) {
                    navigation.replace('login');
                } else {
                    navigation.replace('welcome');
                }
            }
        } catch (error) {
            console.error('Error checking login:', error);
        }
    }, [navigation]);

    useEffect(() => {
        const timeout = setTimeout(loginInCheck, 2000);
        return () => clearTimeout(timeout);
    }, [loginInCheck]);

    return (
        <Animated.View entering={FadeIn.duration(800)} className="flex-1 ">
            <SafeAreaView className="flex-1 bg-primary justify-center items-center">
                <StatusBar barStyle={"light-content"} showHideTransition={"fade"} translucent backgroundColor={'transparent'} />
                <Animated.View entering={ZoomIn.duration(800)} exiting={ZoomOut.duration(800)} className='justify-center items-center '>
                    <FastImage source={images.logo} style={{ width: normalizeModerately(200), height: normalizeModerately(200) }} resizeMode='contain' />
                </Animated.View>
            </SafeAreaView>
        </Animated.View>
    );
}
