import { StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomText from '../../../Helper/CustomText'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { COLORS, normalizeModerately } from '../../../constants/theme';
import CustomTextInput from '../../../components/TextInputs/CustomTextInput'
import { memo, useState } from 'react';
import ButtonFill from '../../../components/Button/ButtonFill'
import { validateAlphabets, validateEmail, validatePhoneNumber } from '../../../Helper/Constants';
import { goBack } from '../../../utils/customAxios/RootNavigation';
import DropdownTextInput from '../../../components/TextInputs/DropdownTextInput';
import { useForm } from 'react-hook-form';
import { showSnackbar } from '../../../components/ErrorComponents/GlobalSnackbar';
import Header from '../../../components/Header/Header';
import { userContactUs } from '../../../utils/api';


const HelpCenter = () => {
    const { handleSubmit, control, reset, watch, formState: { errors } } = useForm();
    const [loader, setLoader] = useState(false);

    const onSubmit = async (data) => {
        try {
            setLoader(true)
            await userContactUs(data).then((res) => {
                if (res?.message === "Contact us created successfully") {
                    setTimeout(() => {
                        setLoader(false)
                        reset();
                        showSnackbar("Your information has been submitted!");
                        goBack();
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
        <SafeAreaView className="flex-1 bg-white">
            <View className='flex-1 bg-slate1'>
                <Header name="Customer Support" onBackPress={() => goBack()} />
                <StatusBar backgroundColor={"#fff"} barStyle='dark-content' />
                <KeyboardAwareScrollView
                    showsVerticalScrollIndicator={false}
                    enableOnAndroid={true}
                    scrollEnabled={true}
                    enableAutomaticScroll={true}
                    contentContainerStyle={{ rowGap: normalizeModerately(10), paddingHorizontal: normalizeModerately(20), paddingVertical: normalizeModerately(13) }}
                    keyboardShouldPersistTaps="handled"
                >
                    <View className="flex-1">
                        <View className="">
                            <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Full Name</CustomText>
                            <CustomTextInput
                                name="fullName"
                                control={control}
                                rules={{
                                    required: "Full name is required*",
                                    validate: validateAlphabets
                                }}
                                errors={errors}
                                viewClassName="bg-white"
                                placeholder="Enter First Name"
                                returnKeyType='next'
                                minLength={3}
                            />
                        </View>
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Email Address</CustomText>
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
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Phone Number</CustomText>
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
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Select reason for contact</CustomText>
                        <DropdownTextInput
                            name="reasonType"
                            control={control}
                            rules={{
                                required: "Role type is required*",
                            }}
                            data={[
                                { value: "Audition", label: "Audition" },
                                { value: "Job", label: "Job" },
                                { value: "Collaboration", label: "Collaboration" },
                                { value: "Query", label: "Query" },
                            ]}
                            errors={errors}
                            placeholderTextColor={COLORS.gray}
                            selectionColor={COLORS.primary}
                            viewClassName="bg-white"
                            placeholder="Enter Your role"
                            returnKeyType='next'
                        />
                    </View>
                    {watch("reasonType") === "Audition" && <View className='' >
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Enter Your age</CustomText>
                        <CustomTextInput
                            control={control}
                            name="age"
                            errors={errors}
                            viewClassName={'bg-white border-0'}
                            placeholder="Enter Your Age"
                            returnKeyType='next'
                            keyboardType="number-pad"
                            autoCapitalize="none"
                            autoComplete='off'
                            autoCorrect={false}
                        />
                    </View>}
                    <View className="">
                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Leave a message</CustomText>
                        <CustomTextInput
                            name="message"
                            control={control}
                            rules={{
                                required: "message is required",
                                minLength: {
                                    value: 10,
                                    message: "message must be at least 10 characters"
                                },
                                maxLength: {
                                    value: 2000,
                                    message: "message cannot exceed 150 characters"
                                }
                            }}
                            errors={errors}
                            viewClassName="bg-white  "
                            placeholder="Leave a messag..."
                            returnKeyType='next'
                            minLength={10}
                            placeholderTextColor={COLORS.gray}
                            selectionColor={COLORS.primary}
                            underlineColorAndroid="transparent"
                            cursorColor={COLORS.primary}
                            autoCapitalize="none"
                            autoCorrect={false}
                            // onFocus={isNumber}
                            maxLength={100}
                        />
                    </View>
                    <View className='pt-5' >
                        <ButtonFill title="Submit" loader={loader} onPress={handleSubmit(onSubmit)} iosStyle={true} />
                    </View>
                </KeyboardAwareScrollView>
            </View>
        </SafeAreaView>
    );
};

export default memo(HelpCenter)
