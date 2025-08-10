import { memo, useCallback, useRef } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { normalizeHeight } from '../../constants/theme';
import LottieView from 'lottie-react-native';
import images from '../../constants/images';
import CustomText from '../../Helper/CustomText';

const ButtonFill = ({ onPress, title, iosStyle, loader, disabled, viewStyle, rightIcon, textStyle, buttonStyle, fontSize }) => {
    const lastPress = useRef(0);
    const handlePress = useCallback(() => {
        if (disabled || loader) return;

        const now = Date.now();
        if (now - lastPress?.current > 500) {
            lastPress.current = now;
            onPress();
        }
    }, [disabled, loader, onPress]);


    return (
        <TouchableOpacity
            onPress={handlePress}
            activeOpacity={disabled ? 1 : 0.95}
            className={`w-full overflow-hidden rounded-lg justify-center items-center ${!iosStyle ? "ios:mb-5" : ""
                } ${disabled ? "bg-slate-400" : "bg-primary"} ${viewStyle}`}
            style={[styles.button, buttonStyle]}
        >
            {loader ? (
                <LottieView
                    source={images.loaders}
                    autoPlay
                    loop
                    speed={2.5}
                    hardwareAccelerationAndroid={true}
                    style={{ width: normalizeHeight(40), height: normalizeHeight(45) }}
                />
            ) : (
                <View className="flex-row items-center space-x-0.5">
                    <CustomText fontSize={fontSize || 14} className={`font-lexSemi text-white capitalize ${textStyle}`}>{title}</CustomText>
                    {rightIcon && rightIcon}
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: normalizeHeight(45),
        justifyContent: 'center',
        alignItems: 'center',
        borderCurve: "continuous"
    },
});

export default memo(ButtonFill);
