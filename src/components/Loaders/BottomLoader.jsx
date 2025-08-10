import { View } from 'react-native';
import { normalizeModerately } from '../../constants/theme';
import LottieView from 'lottie-react-native';
import images from '../../constants/images';

const BottomLoader = ({ style, bg }) => {
    return (
        <View className={style ? style : 'flex-1 items-center justify-center' + bg}>
            <LottieView
                style={{ height: normalizeModerately(65), width: normalizeModerately(65) }}
                source={images.loaderBlue}
                autoPlay
                loop
                duration={2000}
                cacheComposition
                enableMergePathsAndroidForKitKatAndAbove
                hardwareAccelerationAndroid
            />
        </View>
    )
}

export default BottomLoader
