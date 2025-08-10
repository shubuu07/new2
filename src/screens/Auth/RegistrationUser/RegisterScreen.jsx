import { View, StatusBar, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomText from '../../../Helper/CustomText'
import { useForm } from 'react-hook-form'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { COLORS, normalizeModerately } from '../../../constants/theme';
import CustomTextInput from '../../../components/TextInputs/CustomTextInput'
import { Eye, EyeSlash } from 'iconsax-react-native';
import { RFValue } from 'react-native-responsive-fontsize'
import { useState } from 'react';
import ButtonFill from '../../../components/Button/ButtonFill'
import { validateEmail, validatePassword, validatePhoneNumber } from '../../../Helper/Constants'
import AuthHeader from '../../../components/Header/AuthHeader';
import { navigate, resetAndNavigate } from '../../../utils/customAxios/RootNavigation';
import { showSnackbar } from '../../../components/ErrorComponents/GlobalSnackbar';
import DropdownTextInput from '../../../components/TextInputs/DropdownTextInput';
import { registerUser } from '../../../utils/api';
import { setLoggedUserDetails } from '../../../redux/slice/userSlice';
import { useDispatch } from 'react-redux';


const RegisterScreen = () => {
    const { handleSubmit, control, reset, setError, formState: { errors } } = useForm();
    const [secureText, setSecureText] = useState(true);
    const [loader, setLoader] = useState(false);
    const dispatch = useDispatch()
    const onSubmit = async (data) => {
        try {
            setLoader(true)
            await registerUser(data).then((res) => {
                if (res?.message == "User created successfully") {
                    setTimeout(() => {
                        dispatch(setLoggedUserDetails(res?.data || {}))
                        setLoader(false)
                        reset();
                        showSnackbar("Account created!");
                        navigate('registration');
                    }, 100);
                } else {
                    setLoader(false)
                    showSnackbar(res?.message || "Something went wrong")
                }
            }).catch((err) => {
                setLoader(false)
                showSnackbar(err?.message || "Something went wrong")
            })
        } catch (error) {
            setLoader(false)
            console.log(error?.message || "Something went wrong")
        }
    }


    return (
        <SafeAreaView className='flex-1 bg-slate1' edges={["top", "left", "right"]}>
            <StatusBar barStyle={'dark-content'} backgroundColor={"#fff"} translucent />
            <View className='flex-1 p-4 bg-slate1 justify-center'>
                <AuthHeader title={`Create an account`} subtitle={"We’re loading your personalized dashboard. Track progress, and explore features."} />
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
                            placeholder="Enter Your Email"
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
                            placeholder="Enter Your Password"
                            keyboardType="default"
                            returnKeyType='next'
                            textContentType="password"
                            autoComplete="password"
                        />
                    </View>

                    <View className="flex-1">
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Phone Number*</CustomText>
                        <CustomTextInput
                            name="phoneNumber"
                            control={control}
                            rules={{
                                required: "Phone Number is required*",
                                validate: validatePhoneNumber
                            }}
                            errors={errors}
                            viewClassName="bg-white  "
                            placeholder="Enter Your Phone Number"
                            returnKeyType='next'
                            minLength={10}
                            keyboardType="phone-pad"
                            placeholderTextColor={COLORS.gray}
                            selectionColor={COLORS.primary}
                            underlineColorAndroid="transparent"
                            cursorColor={COLORS.primary}
                            autoCapitalize="none"
                            autoCorrect={false}
                            maxLength={10}
                        />
                    </View>
                    <View className="flex-1">
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Your Role* </CustomText>
                        <DropdownTextInput
                            name="role"
                            control={control}
                            rules={{
                                required: "Role type is required*",
                            }}
                            data={[
                                { label: 'Primary Actor', value: 'primary', },
                                { label: 'Secondary Actor', value: 'secondary', },
                                { label: 'Casting Team', value: 'castingTeam' },
                                { label: 'Production Team', value: 'productionTeam' },
                            ]}
                            errors={errors}
                            placeholderTextColor={COLORS.gray}
                            selectionColor={COLORS.primary}
                            viewClassName="bg-white"
                            placeholder="Enter Your role"
                            returnKeyType='next'
                        />
                    </View>
                    <View className='pt-5' >
                        <ButtonFill title="Register Now" loader={loader} onPress={handleSubmit(onSubmit)} iosStyle={true} />
                    </View>

                    <TouchableOpacity onPress={() => resetAndNavigate('login')} activeOpacity={.8}>
                        <CustomText className="self-center  text-center text-black font-lexMed " fontSize={12}  >
                            Already have an account?<CustomText fontSize={11} className="text-primary font-lexSemi underline" onPress={() => Platform.OS === "android" ? resetAndNavigate('login') : navigate('login')} > Sign In</CustomText>
                        </CustomText>
                    </TouchableOpacity>


                </KeyboardAwareScrollView>
            </View>
        </SafeAreaView>
    )
}

export default RegisterScreen
