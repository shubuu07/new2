import { View } from 'react-native';
import LottieView from 'lottie-react-native'
import images from '../../constants/images'
import { normalizeModerately } from '../../constants/theme';
import CustomText from '../../Helper/CustomText';

const CenterLoader = ({ style, bg, text }) => {
    return (
        <View className={style ? style : `flex-1 items-center justify-center space-y-2 ${bg}`} >
            <LottieView
                style={{ height: normalizeModerately(80), width: normalizeModerately(80), alignSelf: "center" }}
                source={images.loaderBlue}
                autoPlay
                loop
                duration={2000}
                cacheComposition
                enableMergePathsAndroidForKitKatAndAbove
                hardwareAccelerationAndroid
            />
            {text && <CustomText className="text-slate-400 font-lexMed uppercase tracking-[4] " variant={"h6"}>Loading...</CustomText>}
        </View>
    )
}

export default CenterLoader
