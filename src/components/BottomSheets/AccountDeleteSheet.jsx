import { useState, useEffect, useRef, memo, useCallback } from "react";
import { View, Text, Keyboard, TouchableOpacity, Platform, Alert } from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import { BlurView } from "@react-native-community/blur";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import OTPInputView from "@twotalltotems/react-native-otp-input";
import { COLORS, FONTS, themeBorderRadius } from "../../constants/theme";
import { otpResendApi, otpVerifyApi, userDeleteAccount } from '../../utils/api';
import ButtonFill from "../Button/ButtonFill";
import { Hp } from "../../constants";
import { showSnackbar } from "../ErrorComponents/TextError";
import { setUserDetails } from "../../redux/slice/userSlice";
import { otpSendApi } from "../../utils/helper/Constants";
import { setToken } from "../../redux/slice/authSlice";
import Storage from "../../redux/storage";

const AccountDeleteSheet = ({ refRBSheet }) => {
    const dispatch = useDispatch();
    const DeliveryIsactive = useSelector(state => state.user.orderStatus)
    const otpInput = useRef();
    const navigation = useNavigation();

    const [otp, setOtp] = useState('');
    const [resendTimer, setResendTimer] = useState(60);
    const [otpBoxShow, setOtpBoxShow] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [loader, setLoader] = useState(false);
    const intervalRef = useRef(null);

    const userPhone = useSelector((state) => state.user.details?.phone_no, shallowEqual);


    const handleDeleteAccount = useCallback(async () => {
        if (!otpBoxShow) {
            if (DeliveryIsactive) {
                Alert.alert('Your order is now active. We apologize, but log out is currently unavailable.');
                return;
            }
            setOtpBoxShow(true);
            const response = await otpSendApi(userPhone, process.env.DELETE_TEMPLATE_ID);
            response?.type === "success"
                ? showSnackbar('OTP sent successfully', COLORS.green)
                : showSnackbar('Failed to send OTP. Please try again', COLORS.red);
            startResendCountdown();
        } else {
            handleOtpVerification();
        }
    }, []);

    const handleOtpVerification = useCallback(async () => {
        if (otp.length !== 4) {
            showSnackbar("Please enter the verification code.", COLORS.red);
            return;
        }
        setLoader(true);
        try {
            const verifyResponse = await otpVerifyApi(userPhone, otp);
            if (verifyResponse?.status === 'success') {
                const payload = { phone_no: userPhone, role: "customer" };
                const deleteResponse = await userDeleteAccount(payload);
                if (deleteResponse?.status === 'success') {
                    Storage.multiRemove(['@storage_refresh', '@storage_Key']);
                    const authSlicePayload = {
                        refreshToken: undefined,
                        accessToken: undefined,
                        isLogged: false,
                    };
                    dispatch(setUserDetails({}));
                    dispatch(setToken(authSlicePayload));
                    if (Platform.OS === "android") {
                        await navigation.replace('login');
                    } else {
                        navigation.navigate('login');
                    }
                    showSnackbar('Account deleted successfully', COLORS.green);
                    refRBSheet?.current?.close();
                } else {
                    showSnackbar('Unable to delete account. Please try again', COLORS.red);
                }
            } else {
                showSnackbar("Invalid OTP", COLORS.red);
            }
        } catch (error) {
            showSnackbar('Verification failed. Please try again', COLORS.red);
        } finally {
            setLoader(false);
        }
    }, [otp]);

    const resendOtp = useCallback(async () => {
        try {
            const resendResponse = await otpResendApi(userPhone, 'text');
            if (resendResponse?.status === "success") {
                startResendCountdown();
                showSnackbar('OTP resent successfully', COLORS.green);
            } else {
                showSnackbar('Failed to resend OTP', COLORS.red);
            }
        } catch {
            showSnackbar('Failed to resend OTP', COLORS.red);
        }
    }, []);

    const startResendCountdown = useCallback(() => {
        if (intervalRef?.current) clearInterval(intervalRef?.current);
        let countdown = 60;
        intervalRef.current = setInterval(() => {
            countdown--;
            setResendTimer(countdown);
            if (countdown <= 0) clearInterval(intervalRef?.current);
        }, 1000);
    }, []);

    useEffect(() => {
        if (otp?.length === 4) Keyboard.dismiss();
    }, [otp.length]);

    useEffect(() => {
        if (!isSheetOpen) return;
        otpInput?.current?.focusField(0);
        startResendCountdown();
        return () => intervalRef?.current && clearInterval(intervalRef?.current);
    }, []);

    return (
        <>
            {isSheetOpen && (
                <BlurView
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        zIndex: 10,
                    }}
                    blurType="light"
                    blurAmount={1}
                />
            )}
            <RBSheet
                ref={refRBSheet}
                closeOnDragDown={true}
                closeOnPressMask={true}
                animationType="fade"
                openDuration={350}
                closeDuration={100}
                closeOnPressBack={true}
                onClose={() => { setIsSheetOpen(false), setOtpBoxShow(false) }}
                onOpen={() => setIsSheetOpen(true)}
                customStyles={{
                    container: {
                        height: otpBoxShow ? Hp(45) : Hp(32),
                        backgroundColor: '#fff',
                        borderTopLeftRadius: 25,
                        borderTopRightRadius: 25,
                        borderCurve: "continuous",
                    },
                    wrapper: {
                        backgroundColor: "rgba(0,0,0,0.15)",
                    },
                    draggableIcon: {
                        width: "20%",
                        borderRadius: 100,
                        backgroundColor: "#e2e8f0",
                    },
                }}
            >
                <View className="flex-1">
                    <View className="flex-row items-center justify-center bg-white px-3 py-4 ios:py-5 border-b border-slate-200"
                        style={{ shadowColor: '#bbb', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 5, elevation: 10 }}>
                        <Text className="text-black text-center font-lexSemi" style={{ fontSize: Hp(2.4) }}>Account Delete</Text>
                    </View>
                    <View className={`bg-white flex-1 justify-center items-center px-5 ${otpBoxShow && "space-y-3"}`}>
                        <Text className="text-black text-center font-lexSemi leading-6" style={{ fontSize: Hp(2) }}>
                            This action will delete your account. Are you sure you want to continue?
                        </Text>
                        {otpBoxShow &&
                            <View className="space-y-2 justify-center items-center px-4">
                                <OTPInputView
                                    style={{ width: "100%", height: Hp(8), alignSelf: "center", justifyContent: "center", alignItems: "center" }}
                                    pinCount={4}
                                    ref={otpInput}
                                    autoFocusOnLoad={false}
                                    onCodeChanged={e => setOtp(e)}
                                    codeInputFieldStyle={{
                                        width: Hp(8),
                                        height: Hp(8),
                                        textAlign: "center",
                                        borderRadius: themeBorderRadius.values,
                                        borderCurve: "continuous",
                                        borderColor: COLORS.slate1,
                                        borderWidth: 1.5,
                                        backgroundColor: COLORS.slate1,
                                        color: COLORS.primary,
                                        ...FONTS.lexBold,
                                        fontSize: Hp(3.2),
                                    }}
                                    keyboardType="number-pad"
                                    placeholderTextColor={COLORS.slateGray400}
                                    placeholderCharacter="0"
                                    selectionColor='#000'
                                    codeInputHighlightStyle={{
                                        backgroundColor: COLORS.slate1,
                                        color: COLORS.primary,
                                    }}
                                />
                                {resendTimer ? <Text className=" font-lexBold text-blue-500 text-center py-1 pt-3 " style={{ fontSize: Hp(2) }}><Text className="font-lexMed text-black" style={{ fontSize: Hp(1.8) }}>Resend code</Text> 00:{resendTimer}</Text> : <TouchableOpacity onPress={resendOtp} activeOpacity={0.9} className=" self-center py-1 pt-3">
                                    <Text className=" text-primary font-lexSemi text-center tracking-tight underline" style={{ fontSize: Hp(2) }}>Resend code</Text>
                                </TouchableOpacity>}
                            </View>
                        }
                    </View>

                    <View className="bg-white p-3 w-full flex-row items-center space-x-2">
                        <ButtonFill viewStyle="flex-1 bg-slate-400 mr-1" title="Cancel" onPress={() => refRBSheet?.current?.close()} />
                        <ButtonFill loader={loader} viewStyle="flex-1 ml-1" title={otpBoxShow ? "Verify, Delete" : "Yes, Delete"} onPress={() => handleDeleteAccount()} />
                    </View>
                </View>
            </RBSheet>
        </>
    );
};

export default memo(AccountDeleteSheet);
