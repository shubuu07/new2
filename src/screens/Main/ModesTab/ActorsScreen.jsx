import {
    View,
    StatusBar,
    Platform,
    RefreshControl,
    TouchableOpacity,
    FlatList,
    SectionList,
    ToastAndroid,
} from 'react-native';
import { normalizeHeight, normalizeWidth } from '../../../constants/theme';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import React, { useCallback, useState, useMemo, useEffect, useRef } from 'react';
import { Star1 } from 'iconsax-react-native';
import FastImage from "react-native-fast-image";
import Banners from '../../../components/Sliders/Banners';
import { MagnifyingGlass } from 'phosphor-react-native';
import { images } from '../../../constants';
import { RFValue } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import CustomText from '../../../Helper/CustomText';
import ActorsCard from '../../../components/Cards/ActorsCard';
import ActorsCircleCard from '../../../components/Cards/ActorsCircleCard';
import { ageGroupOptions, allCategories, reviews } from '../../../data/DummyData';
import { getAllActors, getblacklistedActors, getFilterCasting, getFilterLeadActors, getLatestLeadActors, getLetestCasting, getLetestProduction, getRandomActors } from '../../../utils/api';
import { setBlacklistedActors, setcastingAgency, setCastingDirector, setFilteredActors, setKnownActors, setLeadActor, setLetestCasting, setLetestProduction, setRandomActors, setSemiKnownActors } from '../../../redux/slice/actorsSlice';
import VideoPlayer from 'react-native-video-player';
import { formatRole } from '../../../utils/helper/validateFunction';
import { navigate } from '../../../utils/customAxios/RootNavigation';
import BottomFooter from '../../../components/Footer/BottomFooter';
import { SafeAreaView } from 'react-native-safe-area-context';
const ActorsScreen = () => {
    return (
        <View className="flex-1 bg-slate1">
            <StatusBar backgroundColor="transparent" translucent barStyle='dark-content' />
            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 0, y: 0.6 }} colors={['#2c9ee8', '#93d4fe', '#f4f4f4', '#eff2fa']} style={{
                flex: 1,
                width: "100%",
                backgroundColor: "#2c9ee8",
            }} >
                <SafeAreaView edges={['top', 'left', 'right']} className='flex-1' >
                    <View className='px-3 space-y-1' >
                        <View className='' >
                            <LocationHeader />
                        </View>
                        <View className='' >
                            <SearchBarSection />
                        </View>
                    </View>
                    <MainList />
                </SafeAreaView>
            </LinearGradient>
        </View>
    )
}



const LocationHeader = React.memo(() => {
    const navigation = useNavigation();
    const user = useSelector(state => state.user.details);
    return (
        <View>
            <View className='flex-row items-center  px-1.5 space-x-2' >
                <View className='flex-row items-center  ' >
                    <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Profile')} className="rounded-full bg-slate-100 ">
                        {user?.profilePicture === null || user?.profilePicture === "" ? <FastImage
                            resizeMode={FastImage.resizeMode.cover}
                            priority={FastImage.priority.high}
                            source={{ uri: images.profile }}
                            style={{ width: normalizeHeight(40), height: normalizeHeight(40) }}
                            className="rounded-full bg-slate-100 border border-white"
                        /> : <FastImage width={normalizeHeight(40)} height={normalizeHeight(40)} source={{ uri: user?.profilePicture }}
                            resizeMode={FastImage.resizeMode.cover}
                            priority={FastImage.priority.high}
                            style={{ width: normalizeHeight(40), height: normalizeHeight(40) }}
                            className="rounded-full bg-slate-100 border border-white"
                        />}
                    </TouchableOpacity>
                </View>
                <View className='' >
                    <View className='space-y-0.5' >
                        <View className='flex-row items-center space-x-0.5' >
                            <CustomText numberOfLines={1} className='font-lexSemi capitalize  text-black' variant={"h5"}>{user?.fullName || "----- -----"}</CustomText>
                        </View>
                        <CustomText numberOfLines={1} className="font-lexMed capitalize text-slate-800" fontSize={10}>{formatRole(user?.role == "primary" ? "Primary Actor" : user?.role == "secondary" ? "Secondary Actor" : user?.role == "castingTeam" ? "Casting Team" : "Production Team")}
                        </CustomText>
                    </View>
                </View>
            </View>
        </View>
    )
})



const SearchBarSection = React.memo(() => {

    return (
        <>
            <View className='flex-row items-center py-2 px-1 '  >
                <TouchableOpacity activeOpacity={0.9} className=" " style={{
                    backgroundColor: '#fff',
                    shadowOffset: { width: 1, height: 1 },
                    shadowOpacity: 0.7,
                    elevation: 5,
                    shadowRadius: 6,
                    shadowColor: '#fff',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: 100,
                    width: '100%',
                    height: normalizeHeight(45),
                    borderCurve: "continuous"
                }} >
                    <TouchableOpacity activeOpacity={0.8} onPress={() => navigate('globalSearch')} className='flex-row items-center  px-4 rounded ' >
                        <MagnifyingGlass size={RFValue(22)} className="text-primary" weight='bold' />
                        <View className='p-3.5 px-2 bg-white rounded-full flex-1' >
                            <CustomText fontSize={13} className={'font-lex text-slate-400 tracking-wide'} >Search actors by name...</CustomText>
                        </View>
                    </TouchableOpacity>
                </TouchableOpacity>
            </View>

        </>
    )
})



const MainList = React.memo(() => {
    const dispatch = useDispatch();
    const [refreshing, setRefreshing] = useState(false);
    const [loader, setLoader] = useState(false);
    const { leadActor, randomActors, filteredActors, blacklistedActors, knownActors, semiKnownActors } = useSelector((state) => state.actors)


    const fetchData = useCallback(async () => {
        setLoader(true);
        try {
            const [
                letestLeadActors,
                randomActors,
                filteredActorsData,
                letestCastingData,
                castingDirectorData,
                castingAgencyData,
                letestProductionData,
                blacklistedActorsData,
                knownActorsData,
                semiKnownActorsData
            ] = await Promise.all([
                getLatestLeadActors(),
                getRandomActors(),
                getFilterLeadActors(),
                getLetestCasting(),
                getFilterCasting("castingDirector"),
                getFilterCasting("castingAgency"),
                getLetestProduction(),
                getblacklistedActors({ role: "actors" }),
                getAllActors({ actorType: "known" }),
                getAllActors({ actorType: "semiKnown" })
            ]);

            dispatch(setLeadActor(letestLeadActors));
            dispatch(setRandomActors(randomActors));
            dispatch(setFilteredActors(filteredActorsData?.data));
            dispatch(setLetestCasting(letestCastingData));
            dispatch(setCastingDirector(castingDirectorData));
            dispatch(setcastingAgency(castingAgencyData));
            dispatch(setLetestProduction(letestProductionData));
            dispatch(setBlacklistedActors(blacklistedActorsData?.data));
            dispatch(setKnownActors(knownActorsData?.data));
            dispatch(setSemiKnownActors(semiKnownActorsData?.data));

            setLoader(false);

        } catch (error) {
            setLoader(false);
            console.error(error);
        } finally {
            setLoader(false);
        }
    }, [dispatch]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchData().finally(() => {
            setRefreshing(false);
            setLoading(false);
            Platform.OS === 'android' && ToastAndroid.show("Refreshing...", ToastAndroid.SHORT);
        });
    }, []);



    const sectionList = useMemo(() => [
        { title: 'Stories', data: [{ id: 1 }], renderItem: () => <TopActorsProfile data={leadActor} loader={loader} /> },
        { title: 'Banners', data: [{ id: 1 }], renderItem: () => <Banners banners={['https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-3_o3yptx.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-4_hvvify.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-5_q0fjzh.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-2_pqifpz.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better_3_uwtgkx.png']} /> },
        { title: 'New', data: [{ id: 1 }], renderItem: () => <CategoryTabs data={allCategories} /> },
        { title: 'New', data: [{ id: 1 }], renderItem: () => <NewlyAdded data={randomActors} /> },
        { title: 'Known Actors', data: [{ id: 1 }], renderItem: () => <ActorsKnowSemiKnow data={knownActors} title={"Known Actors"} /> },
        { title: 'Semi known Actors', data: [{ id: 1 }], renderItem: () => <ActorsKnowSemiKnow data={semiKnownActors} title={"Semi Known Actors"} /> },
        {
            title: 'Supporting Actors', data: [{ id: 1 }], renderItem: () => <AgeActorsComponent gender={"male"} data={(ageGroupOptions?.filter(option =>
                !['0-5', '6-10', '11-15']?.includes(option?.value)))} title="Male Actors" />
        },
        {
            title: 'Supporting Actors', data: [{ id: 1 }], renderItem: () => <AgeActorsComponent gender={"female"} data={(ageGroupOptions?.filter(option =>
                !['0-5', '6-10', '11-15']?.includes(option?.value)))} title="Female Actors" />
        },
        {
            title: 'Supporting Actors', data: [{ id: 1 }], renderItem: () => <AgeActorsComponent gender={"kids-boy"} data={(ageGroupOptions?.filter(option =>
                ['0-5', '6-10', '11-15']?.includes(option?.value)))} title="Kid Boy Actors" />
        },
        {
            title: 'Supporting Actors', data: [{ id: 1 }], renderItem: () => <AgeActorsComponent gender={"kids-girl"} data={(ageGroupOptions?.filter(option =>
                ['0-5', '6-10', '11-15']?.includes(option?.value)))} title="Kid Girl Actors" />
        },
        {
            title: 'Dubbing Actors', data: [{ id: 1 }], renderItem: () => <AgeActorsComponent data={[
                { value: 'Dubbing', label: 'Age Male' },
                { value: 'Dubbing', label: 'Age Female' },
                { value: 'Dubbing', label: 'Age Kids Girl' },
                { value: 'Dubbing', label: 'Age Kids Boy' },
            ]} title={"Dubbing Actors"} dubbing={true} />
        },
        { title: 'Black listed artists', data: [{ id: 1 }], renderItem: () => blacklistedActors?.length > 0 && <ActorsKnowSemiKnow data={blacklistedActors} title={"Black listed artists"} /> },
        { title: 'Rating Actors', data: [{ id: 1 }], renderItem: () => <VideoSection /> },
        { title: 'bottom footer', data: [{ id: 1 }], renderItem: () => <BottomFooter padding={"py-5 pb-10"} /> }
    ], []);

    const renderItem = ({ item, index }) => {
        return item?.renderItem();
    };



    return (
        <SectionList
            sections={sectionList}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            stickySectionHeadersEnabled={true}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            contentContainerStyle={{ rowGap: normalizeHeight(7), paddingTop: normalizeHeight(5), backgroundColor: 'transparent', paddingBottom: normalizeHeight(10), overflow: 'hidden' }}
            renderItem={renderItem}
        />
    )
})

const TopActorsProfile = React.memo(({ data }) => {
    return (
        <View className='' >
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                data={data}
                contentContainerStyle={{ columnGap: normalizeWidth(8), paddingHorizontal: normalizeWidth(15) }}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => <ActorsCircleCard item={item} index={index} />}
            />
        </View>
    )
})

const NewlyAdded = React.memo(({ data }) => {
    return (
        <View className=' space-y-4 ' >
            <View className='space-y-1 px-4' >
                <CustomText className='font-lexSemi text-black' variant={"h6"}>Top Primary and Secondary Actors</CustomText>
                <CustomText className='font-lex text-slate-500' variant={"h7"}>Top Verified Actors in the Industry</CustomText>
            </View>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                contentContainerStyle={{ columnGap: normalizeWidth(6), paddingHorizontal: normalizeWidth(13) }}
                data={data}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => <ActorsCard item={item} index={index} />}
            />
        </View>
    )
})

const ActorsKnowSemiKnow = React.memo(({ data, title }) => {
    return (
        <View className=' space-y-3' >
            <View className='px-4' >
                <CustomText className='font-lexSemi text-black' variant={"h6"}>{title}</CustomText>
            </View>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                contentContainerStyle={{ columnGap: normalizeWidth(6), paddingHorizontal: normalizeWidth(13) }}
                data={data}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => {
                    return (
                        <ActorsCard item={item} index={index} />
                    )
                }}
            />
        </View >

    )
})

const AgeActorsComponent = React.memo(({ gender, data, title, dubbing }) => {
    return (

        <View className=' space-y-2' >
            <View className='px-4' >
                <CustomText className='font-lexSemi text-black' variant={"h6"}>{title}</CustomText>
            </View>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                contentContainerStyle={{ columnGap: normalizeWidth(6), paddingHorizontal: normalizeWidth(13) }}
                data={[1]}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => {
                    return (
                        <FlatList
                            key={index}
                            data={data}
                            keyExtractor={(_, index) => index.toString()}
                            contentContainerStyle={{ paddingHorizontal: normalizeWidth(0), rowGap: normalizeHeight(8) }}
                            initialNumToRender={10}
                            alwaysBounceVertical={false}
                            numColumns={data?.length > 4 ? Math.ceil(data?.length / 2) : 4}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity activeOpacity={0.8} onPress={() => dubbing ? navigate("dubbingView", { ...item }) : navigate("ageActorsView", { data: item, gender })} className='' key={index} >
                                        <LinearGradient colors={['#08774C', '#DEFD88']} start={{ x: 0, y: 1 }} end={{ x: 1, y: 0 }} className=' h-24 w-40 rounded-2xl mr-2.5' style={{ overflow: 'hidden', borderCurve: 'continuous' }}>
                                            <View className='h-16 w-24 rounded-xl bg-white absolute -top-5 -right-10 z-10' style={{ overflow: 'hidden', borderCurve: 'continuous', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, shadowColor: "#000", transform: [{ rotate: '-45deg' }] }} >
                                                <CustomText key={new Date().getTime()} className='font-lex text-slate-500 absolute top-3 left-3  z-20' style={{ transform: [{ rotate: '45deg' }] }} variant={"h1"}>😺</CustomText>
                                            </View>
                                            <View className='absolute bottom-2 left-2 p-2' >
                                                <CustomText className='font-lex text-slate-100 capitalize' variant={"h6"}>{gender?.replace("-", " ") || item?.value}</CustomText>
                                                <CustomText className='font-lexBold capitalize text-white' variant={"h5"}>{item?.label?.slice(4, 20) || "Guest User"}</CustomText>
                                            </View>
                                        </LinearGradient>
                                    </TouchableOpacity>

                                )
                            }}

                        />
                    )
                }}
            />
        </View >

    )
})
const CategoryTabs = React.memo(({ data }) => {
    return (

        <View className=' space-y-4 ' >
            <View className='space-y-1 px-4' >
                <CustomText className='font-lexSemi text-black' variant={"h6"}>All Category</CustomText>
                <CustomText className='font-lex text-slate-500' variant={"h7"}>Top Verified Actors in the Industry</CustomText>
            </View>
            <FlatList
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                data={data}
                numColumns={4}
                className="mx-4"
                contentContainerStyle={{ paddingHorizontal: normalizeWidth(13), rowGap: normalizeHeight(6) }}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => <TouchableOpacity onPress={() => navigate("knowSemiView", { title: item?.title })} activeOpacity={.8} className='space-y-2  bg-white rounded-xl mr-2 justify-center items-center p-2 mb-3' style={{ borderCurve: "continuous", width: normalizeWidth(75), height: normalizeHeight(75) }}>
                    <FastImage source={item?.image} style={{ width: normalizeWidth(30), height: normalizeHeight(30) }} />
                    <CustomText className='font-lex text-black text-center capitalize' fontSize={9}>{item?.title}</CustomText>
                </TouchableOpacity>}
            />
        </View >

    )
})

const VideoSection = React.memo(() => {
    const playerRef = useRef(null);

    return (
        <View className=' space-y-4 ' >
            <View className='space-y-1 px-4' >
                <CustomText className='font-lexSemi text-black' variant={"h6"}>Stories from Our Talented Actors</CustomText>
                <CustomText className='font-lex text-slate-500' variant={"h7"}>Our actors share their experiences working with us and how we've helped grow their careers.</CustomText>
            </View>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                contentContainerStyle={{ paddingHorizontal: normalizeWidth(13), rowGap: normalizeHeight(6), columnGap: normalizeWidth(12) }}
                data={reviews}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => <View className='bg-white p-2 rounded-2xl' style={{
                    width: normalizeWidth(300),
                }} >
                    <VideoPlayer
                        ref={playerRef}
                        endWithThumbnail
                        thumbnail={{
                            uri: 'https://res.cloudinary.com/hamax/image/upload/v1753363882/Video_thumbnail_2x_brru0v.png',
                        }}
                        source={{
                            uri: item?.video_url || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                        }}
                        onError={(e) => console.log(e)}
                        showDuration={true}
                        style={{ borderRadius: 14, overflow: 'hidden' }}
                        controls={true}
                        customStyles={{
                            container: {
                                backgroundColor: 'transparent',
                                borderRadius: 14,
                            },
                            controls: {
                                backgroundColor: 'transparent',
                                borderRadius: 14,
                            },
                        }}
                    />
                    <View className='space-y-2 p-2' >
                        <View className="space-x-0.5 flex-row items-center">
                            {[...Array(item?.rating)].map((_, index) => <Star1 key={index} size={RFValue(13)} className='text-yellow-500' variant='Bulk' />)}
                        </View>
                        <CustomText className='font-lex text-black' variant={"h6"}>{item?.name}</CustomText>
                        <CustomText className='font-lex text-slate-700' variant={"h7"}>{item?.role}</CustomText>
                        <CustomText className='font-lex text-slate-500 pt-1' variant={"h7"}>" {item?.review} "</CustomText>
                    </View>
                </View>}
            />
        </View>
    )
})

export default ActorsScreen
