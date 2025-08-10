import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { View, Modal, Platform } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { normalizeModerately } from '../../constants/theme';
import ButtonFill from '../Button/ButtonFill';
import { CloseCircle, InfoCircle, TickCircle } from 'iconsax-react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import CustomText from '../../Helper/CustomText';

const MessageModal = forwardRef(({ title, message, buttonTitle, onPress, type }, ref) => {
    const [visible, setVisible] = useState(false);

    useImperativeHandle(ref, () => ({
        open: () => setVisible(true),
        close: () => setVisible(false),
    }));

    const buttonPress = () => {
        if (onPress) {
            onPress()
            setVisible(false)
        } else {
            setVisible(false)
        }
    }
    return (
        <Modal
            visible={visible}
            transparent={true}
            statusBarTranslucent={true}
            animationType="fade"
            presentationStyle="overFullScreen"
            style={{ flex: 1 }}
        >
            <BlurView
                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
                blurType="light"
                blurAmount={Platform.OS === 'ios' ? 2 : 4}
                reducedTransparencyFallbackColor="white"
            />
            <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/10" />
            <View className="flex-1 justify-center items-center">
                <View
                    className="rounded-2xl overflow-hidden bg-white  p-5 py-8"
                    style={{ width: '85%', rowGap: normalizeModerately(25) }}
                >
                    <View className="space-y-5">
                        <View className='self-center' >
                            {type === 'success' ?
                                <TickCircle size={RFValue(70)} className="text-green-500" variant='Bold' /> : type === 'error' ?
                                    <CloseCircle size={RFValue(70)} className="text-red-500" variant='Bold' /> : type === 'warning' && <InfoCircle size={RFValue(70)} className="text-yellow-500" variant='Bold' />}
                        </View>
                        <View className='space-y-3' >
                            <CustomText variant="h4" className="font-lexMed text-black text-center">
                                {title || "Registration Successful! 🎉"}
                            </CustomText>
                            {message ? <CustomText fontSize={10} className="font-lex text-slate-700 text-center tracking-normal">
                                {message}
                            </CustomText> : <CustomText fontSize={10} className="font-lex text-slate-700 text-center tracking-normal">
                                Thanks for joining Max Bazaar Partner. Your request is under review, and we’ll email you as soon as you’re approved. <CustomText className={"text-red-500 font-lexMed"} fontSize={11}>Check Your Email</CustomText>
                            </CustomText>}
                        </View>


                    </View>
                    <View className=''>
                        <ButtonFill title={buttonTitle || "Thanks, go back "} onPress={buttonPress} iosStyle={true} />
                    </View>
                </View>
            </View>
        </Modal>
    );
});
export default React.memo(MessageModal);
