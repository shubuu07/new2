import { FlatList, Linking, ScrollView, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'
import CenterLoader from '../../../components/Loaders/CenterLoader';
import Header from '../../../components/Header/Header';
import FastImage from 'react-native-fast-image';
import CustomText from '../../../Helper/CustomText';
import { formatRole, getYouTubeVideoId } from '../../../utils/helper/validateFunction';
import { useSelector } from 'react-redux';
import { COLORS } from '../../../constants';
import { normalizeHeight, normalizeWidth } from '../../../constants/theme';
import ImageView from '../../../components/CustomImage/ImageView';
import Swiper from 'react-native-swiper';
import { getProfileDetails } from '../../../utils/api';
import YoutubePlayer from "react-native-youtube-iframe";
import { Facebook, Instagram, VideoPlay, Whatsapp } from 'iconsax-react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { TwitterLogo } from 'phosphor-react-native';

const CastingDetailsPage = (props) => {
    const payload = props.route.params
    const [details, setDetails] = useState({});
    const user = useSelector(state => state?.user?.details)
    const [loading, setLoading] = useState(false);
    const [show, setShow] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true)
                await getProfileDetails(payload?.item?._id || payload?._id).then((res) => {
                    console.log("⚡️🤯 ~ CastingDetailsPage.jsx:25 ~ CastingDetailsPage ~ res:", res)
                    setDetails(res);
                    setLoading(false)
                })
            } catch (error) {
                setLoading(false)
                console.error('Error fetching data:', error);
            }
        })();
    }, [payload]);
    return (
        <SafeAreaView className='flex-1 bg-white'>
            {/* header */}
            <Header name={details?.fullName || "----- -----"} shadow={true} />



            {
                loading ? <CenterLoader style={"flex-1 justify-center items-center bg-slate1"} text={true} /> : <ScrollView className=" flex-1 bg-slate1 py-5 px-4" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                    <View className='items-center space-y-4' >
                        <FastImage source={{ uri: details?.profilePicture || "https://mighty.tools/mockmind-api/content/human/80.jpg" }} className='w-44 h-44  rounded-2xl border-2 border-white' />
                        <View className='justify-center items-center' >
                            <CustomText className='font-lexSemi  text-black' variant={"h5"}>{details?.fullName || "----- -----"}</CustomText>
                            <CustomText className='font-lexMed text-primary  pt-1 capitalize' variant={"h6"}>{details?.subRole == "castingAgency" ? "Casting Agencies" : formatRole(details?.subRole) || "----- -----"}</CustomText>
                        </View>
                    </View>
                    <View className='space-y-2 py-2'>
                        <View className=' text-slate-500 font-lexMed'>
                            <CustomText className=' text-slate-500 font-lexMed' variant={"h7"}>
                                {details?.extraDetails?.shortDescription || "No description available"}
                            </CustomText>
                            <View className=''>
                                {!show && details?.extraDetails?.longDescription && (
                                    <TouchableOpacity activeOpacity={0.8} onPress={() => setShow(true)}>
                                        <CustomText className='text-primary font-lexMed underline' variant={"h7"}> Read More</CustomText>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                        {show && details?.extraDetails?.longDescription && (
                            <CustomText className=' text-slate-500 font-lexMed' variant={"h7"}>
                                {details?.extraDetails?.longDescription}
                            </CustomText>
                        )}
                    </View>
                    <View className='border border-slate-100 bg-white mt-4 p-4 rounded-xl'>
                        <View className='space-y-3 py-2'>
                            <CustomText className=' font-lexMed text-slate-500'>• Personal Details</CustomText>
                            {details?.subRole == "castingAgency" && <View className='flex-row justify-between '>
                                <CustomText className='font-lexMed text-black ' variant={"h7"}>Casting Agency Person</CustomText>
                                <CustomText className='font-lexMed text-slate-500 '>{details.extraDetails?.castingPersonName ? details.extraDetails.castingPersonName : "N/A"}</CustomText>
                            </View>}
                            <View className='flex-row justify-between '>
                                <CustomText className='font-lexMed text-black ' variant={"h7"}>Team Size</CustomText>
                                <CustomText className='font-lexMed text-slate-500 '>{details.extraDetails?.teamSize ? details.extraDetails.teamSize : "0"} Members</CustomText>
                            </View>
                            <View className='flex-row justify-between '>
                                <CustomText className='font-lexMed text-black ' variant={"h7"}>Current Project</CustomText>
                                <CustomText className='font-lexMed text-slate-500 '>{details.extraDetails?.currentProCasting ? details.extraDetails.currentProCasting : "N/A"}</CustomText>
                            </View>
                            <View className='flex-row justify-between '>
                                <CustomText className='font-lexMed text-black ' variant={"h7"}>Recent Project</CustomText>
                                <CustomText className='font-lexMed text-slate-500 '>{details.extraDetails?.recentProDirector ? details.extraDetails.recentProDirector : "N/A"}</CustomText>
                            </View>
                            <View className='flex-row justify-between '>
                                <CustomText className='font-lexMed text-black ' variant={"h7"}>Payment Status</CustomText>
                                <CustomText className='font-lexMed text-slate-500  capitalize'>{formatRole(details.paymentStatus) || "N/A"}</CustomText>
                            </View>
                            <View className='flex-row justify-between'>
                                <CustomText className='font-lexMed text-black ' variant={"h7"}>Phone Number:</CustomText>
                                <CustomText className='font-lexMed text-slate-500 '>{user?.role == "castingTeam" ? `+91 ${details.phoneNumber || "9594120953"}` : "+91 9594120953"}</CustomText>
                            </View>
                            <View className='flex-row justify-between'>
                                <CustomText className='font-lexMed text-black ' variant={"h7"}>Email:</CustomText>
                                <CustomText className='font-lexMed text-slate-500 '>{user?.role == "castingTeam" ? details?.email : "hamax.online@gmail.com"}</CustomText>
                            </View>
                            {details?.currentAddress && <View className='space-y-1.5'>
                                <CustomText className=' font-lexMed text-slate-700' variant={"h7"}>• Current Address</CustomText>
                                <CustomText className='font-lex text-slate-500 ' variant={"h7"}>
                                    {details?.currentAddress?.address}, {details?.currentAddress?.landmark}, {details?.currentAddress?.city}, {details?.currentAddress?.state} - {details?.currentAddress?.pincode}
                                </CustomText>
                            </View>}
                            {details?.permanentAddress && <View className='space-y-1.5 '>
                                <CustomText className=' font-lexMed text-slate-700' variant={"h7"}>• Permanent Address</CustomText>
                                <CustomText className='font-lex text-slate-500 ' variant={"h7"}>
                                    {details?.permanentAddress?.address}, {details?.permanentAddress?.landmark}, {details?.permanentAddress?.city}, {details?.permanentAddress?.state} - {details?.extraDetails?.permanentsPincode}
                                </CustomText>
                            </View>}
                        </View>
                    </View>
                    <View className='' >
                        <SocialMediaLinks details={details} />
                    </View>
                    <View className='mt-3' >
                        <HeadCardWithImage
                            items={details}
                        />
                    </View>
                </ScrollView>
            }
        </SafeAreaView>
    )
}


const HeadCardWithImage = React.memo(({ items }) => {
    const [visible, setVisible] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const user = useSelector(state => state.user.details);
    const [videofiles, setVideofiles] = useState([]);
    const [files, setFiles] = useState([]);
    const openModal = (index) => {
        setCurrentIndex(index);
        setVisible(true);
    };

    useEffect(() => {
        const mergedFiles = [];
        const mergedVideoFiles = [];
        console.log("⚡️🤯 ~ CastingDetailsPage.jsx:174 ~ mergedVideoFiles:", mergedVideoFiles)

        if (items?.profilePicture) {
            mergedFiles.push(items?.profilePicture);
        }
        if (items?.extraitems?.workRelatedLinksArray?.length) {
            mergedVideoFiles.push(items?.extraitems.workRelatedLinksArray?.map(link => link?.link));
        }
        if (items?.extraitems?.sideActorRole?.length) {
            mergedVideoFiles.push(items?.extraitems.sideActorRole?.map(link => link?.link));
        }
        if (items?.extraitems?.auditionLinksArray?.length) {
            mergedVideoFiles.push(items?.extraitems.auditionLinksArray?.map(link => link?.link));
        }

        if (items?.extraitems?.recentPhotos?.length) {
            mergedFiles.push(...items?.extraitems.recentPhotos);
        }
        if (items?.adhar_doc && user?.role == "admin") {
            mergedFiles.push(items?.adhar_doc)
        }
        setVideofiles(mergedVideoFiles[0]);
        setFiles(mergedFiles);
    }, []);


    return (
        <View className='' >
            <View className=' space-y-4 ' >
                <CustomText className='font-lexSemi text-black' variant={"h6"}>Photo Gallery</CustomText>
                <View className='bg-white rounded-2xl p-2 ' style={{ borderCurve: 'continuous' }}>
                    <Swiper
                        height={"100%"}
                        loop
                        autoplay
                        alwaysBounceHorizontal
                        activeDot={
                            <View
                                style={{
                                    backgroundColor: COLORS.black,
                                    width: normalizeHeight(1.3),
                                    height: normalizeHeight(1.3),
                                    borderRadius: 50,
                                }}
                            />}

                        dotStyle={{
                            backgroundColor: COLORS.slateGray300,
                            width: normalizeHeight(1),
                            height: normalizeHeight(1),
                            borderRadius: 50,
                        }}
                        paginationStyle={{
                            bottom: normalizeHeight(-3),
                            columnGap: 1
                        }}
                    >
                        {
                            files?.map((item, index) => (
                                <TouchableOpacity onPress={() => openModal(index)} key={index} activeOpacity={0.8} className='relative  border border-slate-200/70 bg-slate-100 rounded-2xl self-baseline w-full' style={{ borderCurve: 'continuous' }} >
                                    <FastImage
                                        source={{ uri: item ? item : "https://png.pngtree.com/png-vector/20230808/ourmid/pngtree-grocery-bag-clipart-grocery-bag-with-vegetables-cartoon-vector-png-image_6866175.png", cache: "immutable" }}
                                        resizeMode="contain"
                                        className="bg-slate-100  "
                                        style={{
                                            width: normalizeHeight(180),
                                            height: normalizeHeight(180),
                                            alignSelf: "center",
                                            aspectRatio: 1,
                                            borderCurve: "continuous"
                                        }}
                                    />
                                </TouchableOpacity>


                            ))
                        }
                    </Swiper>

                    <ImageView currentIndex={currentIndex} setCurrentIndex={setCurrentIndex} visible={visible} setVisible={setVisible} image={files?.map((image) => ({ url: image }))} />
                </View>
            </View>
            <VideoSection video={videofiles} />
        </View>

    )
})


const VideoSection = React.memo(({ video }) => {
    console.log("⚡️🤯 ~ CastingDetailsPage.jsx:257 ~ video:", video)
    return (
        <View className=' space-y-4 mt-4' >
            <CustomText className='font-lexSemi text-black' variant={"h6"}>Videos</CustomText>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                contentContainerStyle={{ rowGap: normalizeHeight(6), columnGap: normalizeWidth(12) }}
                data={[1, 2, 3]}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => <View className='bg-white p-2 rounded-2xl overflow-hidden' style={{
                    width: normalizeWidth(280),
                    height: normalizeHeight(160),
                }} >
                    <View className='rounded-2xl overflow-hidden' >
                        <YoutubePlayer
                            height={340}
                            videoId={getYouTubeVideoId("https://www.youtube.com/watch?v=Oo5tqEWm-jM")}
                            style={{ borderRadius: 14, overflow: 'hidden' }}
                        />
                    </View>
                </View>}
            />
        </View>
    )
})

const SocialMediaLinks = ({ details }) => {
    const handleLinkPress = async (url) => {
        const formattedUrl = url.startsWith('http') ? url : `https://${url}`;

        try {
            const supported = await Linking.canOpenURL(formattedUrl);
            if (supported) {
                await Linking.openURL(formattedUrl);
            } else {
                console.log("Don't know how to open this URL: " + formattedUrl);
            }
        } catch (error) {
            console.error('An error occurred', error);
        }
    };

    const handleWhatsappPress = () => {
        const phoneNumber = details?.phoneNumber;
        if (!phoneNumber) return;

        const url = `whatsapp://send?phone=${phoneNumber}`;
        Linking.openURL(url).catch(() => {
            Linking.openURL(`https://wa.me/${phoneNumber}`);
        });
    };

    return (
        <View className='space-y-2 py-3'>
            <CustomText className='font-lexMed text-slate-500'>Social Media</CustomText>


            <View className='w-full flex-row justify-between space-x-3 items-center' >
                {details?.extraDetails?.imdbLink && <View className='bg-white p-3 rounded-lg flex-1 '>
                    <TouchableOpacity activeOpacity={.8} onPress={() => handleLinkPress(details?.extraDetails?.imdbLink)} className='flex-row items-center space-x-2'>
                        <VideoPlay size={RFValue(17)} color={COLORS.primary} />
                        <CustomText className='font-lexMed text-black' variant={"h7"}>IMDB</CustomText>
                    </TouchableOpacity>
                </View>}
                {details?.role == "castingTeam" && (
                    <View className='bg-white p-3 py-4 rounded-lg flex-1 '>
                        <TouchableOpacity activeOpacity={.8} onPress={handleWhatsappPress} className='flex-row items-center space-x-2'>
                            <Whatsapp size={RFValue(17)} color={COLORS.primary} />
                            <CustomText className='font-lexMed text-black' variant={"h7"}>Whatsapp</CustomText>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
            <View className='w-full flex-row justify-between space-x-3 items-center' >

                {details?.extraDetails?.facebookLink && (
                    <View className='bg-white p-3 py-4 rounded-lg flex-1 '>
                        <TouchableOpacity activeOpacity={.8} onPress={() => handleLinkPress(details?.extraDetails?.facebookLink)} className='flex-row items-center space-x-2'>
                            <Facebook size={RFValue(17)} color={COLORS.primary} />
                            <CustomText className='font-lexMed text-black' variant={"h7"}>Facebook</CustomText>
                        </TouchableOpacity>
                    </View>
                )}

                {details?.extraDetails?.instagramLink && (
                    <View className='bg-white p-3 py-4 rounded-lg flex-1 '>
                        <TouchableOpacity activeOpacity={.8} onPress={() => handleLinkPress(details?.extraDetails?.instagramLink)} className='flex-row items-center space-x-2'>
                            <Instagram size={RFValue(17)} color={COLORS.primary} />
                            <CustomText className='font-lexMed text-black' variant={"h7"}>Instagram</CustomText>
                        </TouchableOpacity>
                    </View>
                )}

                {details?.extraDetails?.twitterLink && (
                    <View className='bg-white p-3 py-4 rounded-lg flex-1'>
                        <TouchableOpacity activeOpacity={.8} onPress={() => handleLinkPress(details?.extraDetails?.twitterLink)} className='flex-row items-center space-x-2'>
                            <TwitterLogo size={RFValue(17)} color={COLORS.primary} />
                            <CustomText className='font-lexMed text-black' variant={"h7"}>Twitter</CustomText>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

        </View>
    );
};

export default CastingDetailsPage
