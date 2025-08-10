import { View, StatusBar, TouchableOpacity } from 'react-native';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomText from '../../../Helper/CustomText'
import CustomTextInput from '../../../components/TextInputs/CustomTextInput'
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { COLORS, normalizeModerately } from '../../../constants/theme';
import ButtonFill from '../../../components/Button/ButtonFill'
import DropdownTextInput from '../../../components/TextInputs/DropdownTextInput'
import UploadImage from '../../../components/FileUploader/UploadImage';
import { validateAadharCard, validateAlphabets, validatePIN } from '../../../Helper/Constants';
import { navigate, resetAndNavigate } from '../../../utils/customAxios/RootNavigation';
import MultiSelectDropdown from '../../../components/TextInputs/MultiSelectDropdown';
import AuthHeader from '../../../components/Header/AuthHeader';
import TextError from '../../../components/ErrorComponents/TextError';
import MessageModal from '../../../components/Modals/MessageModal';
import {
    adultDropDown,
    ageGroupOptions,
    kidsDropDown,
    productionRoles,
    supportingActorOptions,
    workingLanguages,
} from '../../../data/DummyData';
import { useNavigation } from '@react-navigation/native';
import { validateFacebookUrl, validateImdbUrl, validateInstagramUrl, validateTwitterUrl, validateYoutubeUrl, validateYoutubeWatchUrl } from '../../../utils/helper/validateFunction';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import { CalendarBlank, CaretDown } from 'phosphor-react-native';
import { RFValue } from 'react-native-responsive-fontsize';


const ProductionTeamForm = ({ type, isEdit }) => {
    const navigation = useNavigation()
    const methods = useForm({
        defaultValues: {
            // Step 1 fields
            fullName: '',
            subRole: '',
            castingPersonName: '',
            currentProCasting: '',
            teamSize: '',
            profilePicture: null,
            recentPhotos: null,
            adhar_card: '',
            adhar_url: null,
            shortDescription: '',
            longDescription: '',
            imdbLink: '',
            facebookLink: '',
            instagramLink: '',
            twitterLink: '',
            youtubeLink: '',
            shortDescription: '',
            longDescription: '',
            workRealtedToLanguage: [],

            // Step 2 fields
            currentAddress: '',
            currentLandmark: '',
            currentCity: '',
            currentState: '',
            currentPincode: '',
            permanentAddress: '',
            permanentLandmark: '',
            permanentCity: '',
            permanentState: '',
            permanentsPincode: '',

            ...(sideActorRole?.reduce((acc, role) => {
                acc[`link${role}`] = '';
                return acc;
            }, {})),

            ...(dynamicLinks?.reduce((acc, link, index) => {
                acc[`link${link?.value}${index + 1}`] = '';
                return acc;
            }, {}))
        }
    });
    const [inTime, setInTime] = useState(new Date())
    const { handleSubmit, trigger, formState: { errors }, setValue, watch, clearErrors, reset, setError } = methods;
    const ref = useRef(null);
    const [loader, setLoader] = useState(false);
    const [step, setStep] = useState(1);

    const watchRole = watch("subRole")
    const genderDropDown = [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
        { value: 'kids-girl', label: 'Kids Girl' },
        { value: 'Kids-Boy', label: 'Kids Boy' },
    ]


    const [dynamicLinks, setDynamicLinks] = useState([]);
    const [openInTime, setopenInTime] = useState(false)

    const sideActorRole = watch('sideActorRole') || [];
    const ageGroupWatch = watch('ageGroup');
    const genderWatch = watch('gender');
    const selectedLanguages = watch('workRealtedToLanguage') || [];
    const isKid = ['0-5', '6-10', '11-15'].includes(ageGroupWatch);

    const genderOptions = isKid
        ? kidsDropDown
        : adultDropDown;

    const supportingActorOptionsForGroup = isKid
        ? supportingActorOptions?.kids
        : supportingActorOptions[genderWatch] || [];



    const handleAddLink = () => {
        setDynamicLinks([...dynamicLinks, { id: Date.now(), value: '' }]);
    };

    const handleRemoveLink = (id) => {
        setDynamicLinks(dynamicLinks.filter(link => link.id !== id));
    };

    const transformResponse = (data) => {
        const workRelatedLinks = [];
        const auditionLinks = [];
        if (data.workRealtedToLanguage && Array.isArray(data.workRealtedToLanguage)) {
            data.workRealtedToLanguage.forEach(language => {
                const linkKey = `link${language}`;
                if (data[linkKey]) {
                    workRelatedLinks.push({
                        language,
                        link: data[linkKey]
                    });
                }
            });
        }
        if (data.sideActorRole && Array.isArray(data.sideActorRole)) {
            data.sideActorRole.forEach(language => {
                const linkKey = `link${language}`;
                if (data[linkKey]) {
                    workRelatedLinks.push({
                        language,
                        link: data[linkKey]
                    });
                }
            });
        }
        Object.keys(data).forEach(key => {
            if (key.startsWith('link') && !isNaN(key.replace('link', ''))) {
                auditionLinks.push({
                    id: key.replace('link', ''),
                    link: data[key]
                });
            }
        });

        if (data.auditionsLink) {
            auditionLinks.unshift({
                id: 'audition',
                link: data.auditionsLink
            });
        }

        return {
            ...data,
            workRelatedLinksArray: workRelatedLinks,
            auditionLinksArray: auditionLinks
        };
    };

    const stepFields = useMemo(() => ({
        1: [
            "fullName",
            "yearOfExperience",
            "dob",
            "subRole",
            "instagramLink",
            "profilePicture",
            "adharNumber",
        ],
        2: []
    }), [sideActorRole, dynamicLinks]);

    const steps = useMemo(() => [
        { id: "1", title: "Basic Information" },
        { id: "3", title: "Address & Contact" },
    ], []);

    const handleNext = async () => {
        if (await trigger(stepFields[step], { shouldFocus: true })) {
            setStep(prev => prev + 1);
        }
    };

    const handlePrevious = () => step > 1 && setStep(prev => prev - 1);

    const uploadToS3 = async (key, url) => {
        // if (!url || url.startsWith("https://")) return url || '';
        // const timeStamp = Date.now();
        // return (await RNS3.put({ uri: url, name: `${key}_${timeStamp}.jpg`, type: "image/jpg" }, s3options)).body.postResponse.location;
    };

    const onSubmit = async (data) => {
        console.log("⚡️🤯 ~ LeadActorForm.jsx:204 ~ onSubmit ~ data:", data)
        // try {
        //     setLoader(true);
        //     const fcm_token = await Storage.getItem('@fcm_token');

        //     // Validate Email
        //     const res = await checkEmailDB({ email: data.email?.trim()?.toLowerCase() });
        //     if (res?.status !== "success") {
        //         setError("email", { type: "manual", message: "Owner email already exists" });
        //         showSnackbar("Owner email already exists");
        //         setLoader(false);
        //         return;
        //     }

        //     // Upload Images
        //     const imageKeys = ["profile_pic", "pan_url", "adhar_url", "bank_passbook", "address_proof", "ambience_image", "food_image1", "food_image2", "food_image3", "gst_url", "shop_image"];
        //     const uploadedImages = Object.fromEntries(await Promise.all(imageKeys.map(async key => [key, await uploadToS3(key, data[key])])));

        //     // Payload

        //     const payload = {
        //         ...data,
        //         ...uploadedImages,
        //         type_of_cuisine: data.type_of_cuisine.map(cuisine => ({ value: cuisine, label: cuisine })),
        //         password: data?.password?.trim(),
        //         email: data?.email?.trim()?.toLowerCase(),
        //         shop_start_time: data.shop_start_time || "10:00",
        //         shop_end_time: data.shop_end_time || "23:00",
        //         fcm_token,
        //         is_registered: true,
        //     };

        //     // Register User
        //     const registerResponse = await ragisterNewUser(payload);
        //     console.log("🚀🔥 ~ LeadActorForm.jsx:163 ~ onSubmit ~ registerResponse:", registerResponse)
        //     setLoader(false);

        //     if (registerResponse?.status === "success") {
        //         reset({});
        //         ref.current?.open();
        //     } else {
        //         console.log("🚀 ~ registerResponse:", registerResponse);
        //         showSnackbar("Something went wrong");
        //     }
        // } catch (error) {
        //     setLoader(false);
        //     console.error("🚀 ~ onSubmit ~ error:", error);
        //     showSnackbar("Something went wrong");
        // }
    };

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (errors[name]) clearErrors(name);
        });
        return () => subscription.unsubscribe();
    }, [watch, errors, clearErrors]);

    return (
        <FormProvider {...methods}>
            <SafeAreaView className="flex-1 bg-slate1">
                <StatusBar backgroundColor={"#fff"} barStyle="dark-content" />
                <View className='flex-1 px-4 bg-slate1' >
                    <AuthHeader title={"Self Register"} subtitle={"Create your account for free and start your journey"} />
                    <KeyboardAwareScrollView
                        showsVerticalScrollIndicator={false}
                        enableOnAndroid={true}
                        scrollEnabled={true}
                        enableAutomaticScroll={true}
                        contentContainerStyle={{ rowGap: normalizeModerately(10), paddingBottom: normalizeModerately(20), paddingTop: normalizeModerately(20) }}
                        keyboardShouldPersistTaps="handled"
                    >

                        <View className='' >
                            <CustomText className='text-black font-lex' variant={"h6"}>{step == 1 ? "Basic Information" : step == 2 ? "User Address" : "Actor Information"}</CustomText>
                        </View>

                        {/* ---------------- Step 1: Registration Information ---------------- */}

                        {step == 1 ?
                            <View className='space-y-0.5 ios:space-y-1' key={step} >
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Full Name*</CustomText>
                                    <CustomTextInput
                                        name="fullName"
                                        control={methods.control}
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
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Profile Image</CustomText>
                                    <Controller
                                        name="profilePicture"
                                        control={methods.control}
                                        rules={{
                                            required: "Profile image is required*",
                                        }}
                                        errors={errors}
                                        defaultValue={null}
                                        render={({ field: { onChange, value } }) => (
                                            <UploadImage onChange={onChange} url={value} title='profilePicture' />
                                        )}
                                    />
                                    {errors && errors?.profilePicture && <TextError title={errors?.profilePicture?.message} />}
                                </View>
                                <View className='' >
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">
                                        Since when you started
                                    </CustomText>
                                    <View className='flex-row items-center bg-white  py-4 ios:py-[18px] px-4 rounded-lg' style={{ borderCurve: "continuous" }}>
                                        <TouchableOpacity activeOpacity={0.7}
                                            onPress={() => setopenInTime(true)} className="flex-row items-center">
                                            <View className='flex-row items-center space-x-3 flex-1' >
                                                <CalendarBlank color={COLORS.black} size={RFValue(20)} />
                                                <CustomText className='text-black font-lexSemi ios:font-lexMed ' variant={"h6"}>{inTime == "" ? "Select In Time" : moment(inTime).format("DD-MM-YYYY")}</CustomText>
                                            </View>
                                            <CaretDown size={RFValue(16)} className="text-slate-400" weight='bold' />
                                        </TouchableOpacity>
                                        <Controller
                                            control={methods.control}
                                            name='dob'
                                            render={({ field }) => (
                                                <DatePicker
                                                    textColor={COLORS.black}
                                                    title="Since when you started"
                                                    modal
                                                    theme="light"
                                                    maximumDate={new Date(new Date().setFullYear(new Date().getFullYear() - 10))}
                                                    minimumDate={new Date(1960, 0, 1)}
                                                    confirmText='Since when you started'
                                                    cancelText='Cancel'
                                                    open={openInTime}
                                                    date={inTime}
                                                    onConfirm={(time) => {
                                                        setopenInTime(false)
                                                        setInTime(time)
                                                        field.onChange(time);
                                                    }}
                                                    onCancel={() => {
                                                        setopenInTime(false)
                                                    }}
                                                    mode='date'
                                                />
                                            )}
                                        />
                                    </View>
                                </View>
                                {/* --------------------- Aadhar Details --------------  */}
                                <View className='' >
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Aadhar Number</CustomText>
                                    <CustomTextInput
                                        control={methods.control}
                                        name="adhar_card"
                                        rules={{
                                            required: 'Aadhar card number is required*',
                                            validate: validateAadharCard
                                        }}
                                        errors={errors}
                                        viewClassName={'bg-white border-0'}
                                        placeholder="Enter Aadhar Card Number*"
                                        returnKeyType='next'
                                        autoCapitalize='none'
                                        keyboardType="number-pad"
                                        maxLength={12}
                                        autoCorrect={false}
                                    />
                                </View>

                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Aadhar Card Photo</CustomText>
                                    <Controller
                                        name="adhar_url"
                                        control={methods.control}
                                        errors={errors}
                                        defaultValue={null}
                                        render={({ field: { onChange, value } }) => (
                                            <UploadImage onChange={onChange} url={value} title='adhar_url' />
                                        )}
                                    />
                                    {errors && errors?.adhar_url && <TextError title={errors?.adhar_url?.message} />}
                                </View>

                                <View className='' >
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Year of experience</CustomText>
                                    <CustomTextInput
                                        control={methods.control}
                                        name="yearOfExperience"
                                        rules={{
                                            required: "year of experience is required",
                                            pattern: {
                                                value: /^[0-9]*$/,
                                                message: "Please enter a valid year of experience (numbers only)",
                                                min: { value: 1, message: "Year of experience must be at least 1" },
                                                max: { value: 2, message: "Year of experience cannot exceed 2" }
                                            }
                                        }}
                                        errors={errors}
                                        viewClassName={'bg-white border-0'}
                                        placeholder="Enter year of experience (2,5,8)"
                                        returnKeyType='next'
                                        keyboardType="number-pad"
                                        autoCapitalize="none"
                                        maxLength={2}
                                        autoComplete='off'
                                        autoCorrect={false}
                                    />
                                </View>

                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Select production team role*</CustomText>
                                    <DropdownTextInput
                                        name="subRole"
                                        control={methods.control}
                                        rules={{
                                            required: "Production team role is required"
                                        }}
                                        data={productionRoles || []}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter production team role"
                                        returnKeyType='next'
                                    />
                                </View>

                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">IMDB link (optional)</CustomText>
                                    <CustomTextInput
                                        name="imdbLink"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white "
                                        placeholder="Enter IMDB link (optional)"
                                        returnKeyType='next'
                                        rules={{
                                            validate: validateImdbUrl
                                        }}
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Facebook link (optional)</CustomText>
                                    <CustomTextInput
                                        name="facebookLink"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white "
                                        placeholder="Enter facebook link (optional)"
                                        returnKeyType='next'
                                        rules={{
                                            validate: validateFacebookUrl
                                        }}
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Instagram link</CustomText>
                                    <CustomTextInput
                                        name="instagramLink"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white "
                                        placeholder="Enter instagram link"
                                        returnKeyType='next'
                                        rules={{
                                            validate: validateInstagramUrl,
                                            required: "Instagram link is required"
                                        }}
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Twitter link (optional)</CustomText>
                                    <CustomTextInput
                                        name="twitterLink"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white "
                                        placeholder="Enter twitter link (optional)"
                                        returnKeyType='next'
                                        rules={{
                                            validate: validateTwitterUrl
                                        }}
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Youtube link (optional)</CustomText>
                                    <CustomTextInput
                                        name="youtubeLink"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white "
                                        placeholder="Enter youtube link"
                                        returnKeyType='next'
                                        rules={{
                                            validate: validateYoutubeWatchUrl
                                        }}
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>

                                {watchRole == "dubbing_actor" && <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Gender</CustomText>
                                    <DropdownTextInput
                                        name="gender"
                                        control={methods.control}
                                        rules={{
                                            required: "Select gender is required*",
                                        }}
                                        data={genderOptions || []}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter gender"
                                        returnKeyType='next'
                                    />
                                </View>}

                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Work related language</CustomText>
                                    <MultiSelectDropdown
                                        name="workRealtedToLanguage"
                                        control={methods.control}
                                        multiselect={true}
                                        data={workingLanguages || []}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Select work related language"
                                        returnKeyType='next'
                                    />
                                </View>

                                {watchRole == "dubbing_actor" &&
                                    <View className='' >
                                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Youtube links</CustomText>
                                        {
                                            selectedLanguages?.map((selectedLanguage, index) => (
                                                <CustomTextInput
                                                    key={index}
                                                    name={`link${selectedLanguage}`}
                                                    control={methods.control}
                                                    errors={errors}
                                                    viewClassName="bg-white mb-3"
                                                    placeholder={`Enter ${selectedLanguage} youtube link (optional)`}
                                                    returnKeyType='next'
                                                    placeholderTextColor={COLORS.gray}
                                                    selectionColor={COLORS.primary}
                                                    underlineColorAndroid="transparent"
                                                    cursorColor={COLORS.primary}
                                                    autoCapitalize="none"
                                                    autoCorrect={false}
                                                />
                                            ))
                                        }
                                    </View>
                                }

                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Enter short bio</CustomText>
                                    <CustomTextInput
                                        name="shortDescription"
                                        control={methods.control}
                                        rules={{
                                            required: "Short bio is required",
                                            min: { value: 10, message: "Short bio must be at least 10 characters" },
                                            max: { value: 150, message: "Short bio cannot exceed 150 characters" },
                                            minLength: {
                                                value: 10,
                                                message: "Short bio must be at least 10 characters",
                                            },
                                            maxLength: {
                                                value: 150,
                                                message: "Short bio cannot exceed 150 characters",
                                            },
                                        }}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter short bio"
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

                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Enter Long bio</CustomText>
                                    <CustomTextInput
                                        name="longDescription"
                                        control={methods.control}
                                        rules={{
                                            required: "Long bio is required",
                                            min: { value: 10, message: "Long bio must be at least 10 characters" },
                                            max: { value: 10000, message: "Long bio cannot exceed 150 characters" },
                                            minLength: {
                                                value: 10,
                                                message: "Long bio must be at least 10 characters",
                                            },
                                            maxLength: {
                                                value: 20000,
                                                message: "Long bio cannot exceed 150 characters",
                                            },
                                        }}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter Long bio"
                                        returnKeyType='next'
                                        minLength={10}
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        // onFocus={isNumber}
                                        maxLength={1000}
                                    />
                                </View>



                            </View> :
                            step == 2 &&

                            <View className='space-y-0.5 ios:space-y-1' key={step} >
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Current house no, building name</CustomText>
                                    <CustomTextInput
                                        name="currentAddress"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white"
                                        placeholder="Enter current house no, building name"
                                        returnKeyType='next'
                                        minLength={10}
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    // onFocus={isNumber}
                                    />
                                </View>
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Current road name, street landmark</CustomText>
                                    <CustomTextInput
                                        name="currentLandmark"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter current house no, building name"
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
                                <View className="flex-row  space-x-2">
                                    <View className="flex-1">
                                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">City</CustomText>
                                        <CustomTextInput
                                            name="currentCity"
                                            control={methods.control}
                                            errors={errors}
                                            viewClassName="bg-white  "
                                            placeholder="Enter City"
                                            returnKeyType='next'
                                        />
                                    </View>
                                    <View className="flex-1">
                                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">State</CustomText>
                                        <CustomTextInput
                                            name="currentState"
                                            control={methods.control}
                                            errors={errors}
                                            viewClassName="bg-white  "
                                            placeholder="Enter State "
                                            returnKeyType='next'
                                            maxLength={30}
                                            minLength={2}
                                        />
                                    </View>
                                </View>
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Pincode</CustomText>
                                    <CustomTextInput
                                        name="currentPincode"
                                        control={methods.control}
                                        rules={{
                                            required: "Pincode is required*",
                                            validate: validatePIN
                                        }}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter pincode number"
                                        returnKeyType='next'
                                        minLength={6}
                                        keyboardType="phone-pad"
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        maxLength={6}
                                    />
                                </View>

                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Permanent house no, building name (optional)</CustomText>
                                    <CustomTextInput
                                        name="permanentAddress"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter permanent house no"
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
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Permanent road name, street landmark (optional)</CustomText>
                                    <CustomTextInput
                                        name="permanentLandmark"
                                        control={methods.control}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter permanent road name"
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
                                <View className="flex-row  space-x-2">
                                    <View className="flex-1">
                                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Permanent City (optional)</CustomText>
                                        <CustomTextInput
                                            name="permanentCity"
                                            control={methods.control}
                                            errors={errors}
                                            viewClassName="bg-white  "
                                            placeholder="Enter City"
                                            returnKeyType='next'
                                        />
                                    </View>
                                    <View className="flex-1">
                                        <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Permanent State (optional)</CustomText>
                                        <CustomTextInput
                                            name="permanentState"
                                            control={methods.control}
                                            errors={errors}
                                            viewClassName="bg-white  "
                                            placeholder="Enter State "
                                            returnKeyType='next'
                                            maxLength={30}
                                            minLength={2}
                                        />
                                    </View>
                                </View>
                                <View className="">
                                    <CustomText variant={"h7"} className="font-lex py-2 text-slate-500">Permanent Pincode (optional)</CustomText>
                                    <CustomTextInput
                                        name="permanentsPincode"
                                        control={methods.control}
                                        rules={{
                                            required: "Permanent Pincode is required*",
                                            validate: validatePIN
                                        }}
                                        errors={errors}
                                        viewClassName="bg-white  "
                                        placeholder="Enter pincode Number"
                                        returnKeyType='next'
                                        minLength={6}
                                        keyboardType="phone-pad"
                                        placeholderTextColor={COLORS.gray}
                                        selectionColor={COLORS.primary}
                                        underlineColorAndroid="transparent"
                                        cursorColor={COLORS.primary}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        maxLength={6}
                                    />
                                </View>
                            </View>
                        }
                    </KeyboardAwareScrollView>

                </View>

                <View className="bg-white p-4 py-3 ios:pb-0 w-full flex-row items-center">
                    {step == 1 ?
                        <ButtonFill onPress={() => navigation.navigate('register')} title="Back" viewStyle="flex-1 bg-primary/10 mr-2 border-[1.3px] border-primary/40" textStyle={"font-lexMed text-primary"} iosStyle={true} />
                        : <ButtonFill onPress={handlePrevious} title="Previous" viewStyle="flex-1 bg-primary/10 mr-2 border-[1.3px] border-primary/40" textStyle={"font-lexMed text-primary"} iosStyle={true} />}

                    {step < steps.length ? (
                        <ButtonFill title="Next" loader={loader} onPress={handleNext} iosStyle={true} viewStyle="flex-1 ml-1" />
                    ) : (
                        <ButtonFill title="Register" loader={loader} onPress={handleSubmit(onSubmit)} iosStyle={true} viewStyle="flex-1 ml-1" />
                    )}
                </View>
            </SafeAreaView>
            <MessageModal ref={ref} {...{
                title: "Registration Successful! 🎉" || "", type: "success", onPress: () => Platform.OS === "android" ? resetAndNavigate('login') : navigate('login')
            }} />
        </FormProvider>
    );
}


export default ProductionTeamForm
