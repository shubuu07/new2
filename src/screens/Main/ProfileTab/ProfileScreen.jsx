import { useRef, memo } from 'react';
import { View, TouchableOpacity, ScrollView, Platform, StatusBar } from 'react-native';
import { useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';
import { useNavigation, useScrollToTop } from '@react-navigation/native';
import ConfirmLogoutSheet from '../../../components/BottomSheets/ConfirmLogoutSheet';
import { userProfileTabs } from '../../../utils/api/HelperApi';
import { normalizeHeight } from '../../../constants/theme';
import CustomText from '../../../Helper/CustomText';
import LinearGradient from 'react-native-linear-gradient';
import { profile } from '../../../constants/images';

const ProfileScreen = () => {
    const user = useSelector((state) => state.user.details);
    const navigation = useNavigation();
    const refRBSheet = useRef(null);
    const refRBSheet2 = useRef(null);
    const scroller = useRef(null);

    useScrollToTop(scroller);


    const renderUserProfileTabs = () =>
        userProfileTabs.map((item, index) => (
            <View className=' mb-2 rounded-xl py-1.5 px-6 border-b-2 border-slate-200/30' key={index} style={{ borderCurve: "continuous" }}>
                <TouchableOpacity key={index} activeOpacity={0.9} className="flex-row items-center  space-x-2 "
                    onPress={() => item.onPress == "logout" ? refRBSheet?.current?.open() : item.onPress == "deleteAccount" ? refRBSheet2.current.open() : navigation.navigate(item.onPress)}
                >
                    <View className='p-2 px-0.5 rounded-full justify-center items-center ' >
                        {item.leftIcon}
                    </View>
                    <CustomText className={"font-lexSemi ios:font-lexMed text-slate-800 flex-1 capitalize tracking-tight"} fontSize={12}>{item.tabTitle}</CustomText>
                    {item.tabTitle == "My Profile" && <View className={user?.profile == "" ? "bg-red-100 px-3 py-1 rounded-full" : "bg-green-100 p-1.5 ios px-3 py-1 rounded-full"} >
                        <CustomText className={user?.profile == "" ? "text-red-500 font-lex tracking-normal" : "text-green-500 font-lex tracking-normal"} fontSize={11}>{user?.last_name == "" ? user?.email == null ? "40%" : "60%" : user.gender == null ? "60%" : "90%" && user?.profile == "" ? "90%" : ""} Completed</CustomText>
                    </View>}
                    <View className="flex-row space-x-2">
                        {item.rightIcon}
                    </View>
                </TouchableOpacity>
            </View>
        ));

    return (
        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 0, y: 0.6 }} colors={['#2c9ee8', '#93d4fe', '#f4f4f4', '#eff2fa']} style={{
            flex: 1,
            width: "100%",
            backgroundColor: "#2c9ee8",
        }} >
            <StatusBar barStyle={"light-content"} showHideTransition={"fade"} translucent backgroundColor={'transparent'} />
            <SafeAreaView edges={['top', 'left', 'right']} className="flex-1">
                <ScrollView
                    ref={scroller}
                    className="flex-1"
                    showsVerticalScrollIndicator={false}
                >
                    <View className='pt-16'>
                        <View className="self-center border-[4px] relative border-slate-50 rounded-full bg-slate-100">
                            <FastImage
                                priority={FastImage.priority.high}
                                source={{ uri: user?.profilePicture || profile }}
                                style={{
                                    width: normalizeHeight(90),
                                    height: normalizeHeight(90),
                                }}
                                className="rounded-full bg-slate-100"
                            />
                        </View>
                        <CustomText className="text-center font-lexSemi text-slate-800 mt-2" variant="h4" >{user?.fullName || "Guest User"}</CustomText>
                        <CustomText className="text-center font-lexMed text-slate-500 mt-1.5" variant="h6" >{user?.email}</CustomText>
                        <View className='flex-row justify-center items-center space-x-2 space-y-1' >
                            <CustomText className="text-center font-lexMed text-slate-500" variant="h6" >{user?.phoneNumber}</CustomText>
                            <CustomText className="text-center font-lexMed text-slate-500" variant="h6" >|</CustomText>
                            <CustomText className="text-center font-lexMed text-slate-500 capitalize" variant="h6" >{user?.role} Actors</CustomText>
                        </View>

                    </View>

                    <View className='mt-10' >
                        {renderUserProfileTabs()}
                    </View>

                    {/* Bottom Sheets */}
                    <ConfirmLogoutSheet refRBSheet={refRBSheet} />
                    {/* <AccountDeleteSheet refRBSheet={refRBSheet2} /> */}

                    <View className='space-y-1 ios:space-y-1 px-4 pt-10' >
                        <CustomText className="text-black uppercase   font-lexMed android:font-lexSemi  text-center pt-4" variant={Platform.OS == "ios" && "h7"} fontSize={Platform.OS !== "ios" && 11}>Copyright {new Date().getFullYear()} © Hamax : Talent</CustomText>
                        <CustomText className="text-slate-500 font-lexMed ios:font-lex text-center" variant={"h8"}>VERSION 1.0.0</CustomText>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
};

export default memo(ProfileScreen);
