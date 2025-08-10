import { View, StatusBar, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomText from '../../../Helper/CustomText'
import { useForm } from 'react-hook-form'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { COLORS, normalizeModerately } from '../../../constants/theme';
import CustomTextInput from '../../../components/TextInputs/CustomTextInput'
import { Eye, EyeSlash } from 'iconsax-react-native';
import { RFValue } from 'react-native-responsive-fontsize'
import { useRef, useState } from 'react';
import ButtonFill from '../../../components/Button/ButtonFill'
import Storage from '../../../redux/storage'
import { validateEmail, validatePassword } from '../../../Helper/Constants'
import AuthHeader from '../../../components/Header/AuthHeader';
import { navigate, resetAndNavigate } from '../../../utils/customAxios/RootNavigation';
import { loginUser } from '../../../utils/api';
import { showSnackbar } from '../../../components/ErrorComponents/GlobalSnackbar';
import { setSessionStatus, setUserDetails } from '../../../redux/slice/userSlice';
import { useDispatch } from 'react-redux';
import { setToken } from '../../../redux/slice/authSlice';
import MessageModal from '../../../components/Modals/MessageModal';


const LoginScreen = () => {
    const { handleSubmit, control, reset, setError, formState: { errors } } = useForm();
    const [secureText, setSecureText] = useState(true);
    const [loader, setLoader] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [errorSubMessage, setSubErrorMessage] = useState("");
    const ref = useRef(null);
    const dispatch = useDispatch()

    const onSubmit = async (data) => {
        try {
            setLoader(true);
            await loginUser(data).then((res) => {
                console.log("⚡️🤯 ~ LoginScreen.jsx:40 ~ awaitloginUser ~ res:", res)
                if (res?.message == "Login successful") {
                    dispatch(setUserDetails(res?.user))
                    dispatch(setSessionStatus(true))
                    Storage.setItem('@storage_refresh', JSON.stringify(res?.user?.refreshToken || ""));
                    const authSlicePayload = {
                        refreshToken: res?.user?.refreshToken || "",
                        isLogged: true,
                    };
                    dispatch(setToken(authSlicePayload));
                    setLoader(false)
                    reset();
                    resetAndNavigate('tabs')
                } else {
                    setLoader(false)
                    showSnackbar(res?.message || "Something went wrong")
                    console.log("🚀🔥 ~ LoginScreen.jsx:49 ~ awaitloginUser ~ res:", res)
                }
            })
        } catch (err) {
            console.log("🚀🔥 ~ LoginScreen.jsx:70 ~ onSubmit ~ err:", err)
        } finally {
            setLoader(false)
        }
    }

    return (
        <SafeAreaView className='flex-1 bg-slate1' edges={["top", "left", "right"]}>
            <StatusBar barStyle={'dark-content'} backgroundColor={"#fff"} translucent />
            <View className='flex-1 p-4 bg-slate1 justify-center'>
                <AuthHeader title={`Welcome to Hamax 👋🏻`} subtitle={"We’re loading your personalized dashboard. Track progress, and explore features."} />
                <KeyboardAwareScrollView
                    showsVerticalScrollIndicator={false}
                    enableOnAndroid={true}
                    scrollEnabled={true}
                    enableAutomaticScroll={true}
                    contentContainerStyle={{ rowGap: normalizeModerately(10) }}
                    keyboardShouldPersistTaps="handled"
                >
                    <View className="flex-1">
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Email Address*</CustomText>
                        <CustomTextInput
                            name="email"
                            control={control}
                            rules={{
                                required: "Email is required*",
                                validate: validateEmail
                            }}
                            errors={errors}
                            viewClassName="bg-white border-0 "
                            placeholder="Enter Email"
                            keyboardType="email-address"
                            returnKeyType='next'
                            textContentType="username"
                            autoComplete="email"
                        />
                    </View>

                    <View className="flex-1">
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Password*</CustomText>
                        <CustomTextInput
                            name="password"
                            control={control}
                            rules={{
                                required: "Password is required*",
                                validate: validatePassword
                            }}
                            errors={errors}
                            secureTextEntry={secureText}
                            rightOnpress={() => setSecureText(!secureText)}
                            rightIcon={secureText ? <EyeSlash size={RFValue(18)} color={COLORS.slateGray500} /> : <Eye size={RFValue(18)} color={COLORS.slateGray500} />}
                            viewClassName="bg-white border-0 pr-4"
                            placeholder="Enter Password"
                            keyboardType="default"
                            returnKeyType='next'
                            textContentType="password"
                            autoComplete="password"
                        />
                    </View>

                    <TouchableOpacity activeOpacity={.8} className='items-end px-1 pb-2 mb-1' onPress={() => { navigate('forgotpassword') }}>
                        <CustomText fontSize={11} className="font-lexMed text-primary underline">Forgot password?</CustomText>
                    </TouchableOpacity>

                    <ButtonFill title="Login" loader={loader} onPress={handleSubmit(onSubmit)} iosStyle={true} />
                    <TouchableOpacity onPress={() => resetAndNavigate('register')} activeOpacity={.8}>
                        <CustomText className="self-center  text-center text-black font-lexMed " fontSize={12}  >
                            Don't have an account?<CustomText fontSize={11} className="text-primary font-lexSemi underline" onPress={() => Platform.OS === "android" ? resetAndNavigate('register') : navigate('register')} > Sign Up</CustomText>
                        </CustomText>
                    </TouchableOpacity>


                </KeyboardAwareScrollView>
            </View>

            {/* ----------------- Error Modal ----------------- */}
            <MessageModal ref={ref} {...{ title: errorMessage || "", message: errorSubMessage || "", type: errorMessage == "" ? "success" : errorMessage == "Verification Pending! 😟" ? "warning" : "error", buttonTitle: "Ok" }} />

        </SafeAreaView>
    )
}

export default LoginScreen
