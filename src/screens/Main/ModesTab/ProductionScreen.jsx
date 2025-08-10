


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
import React, { useCallback, useState, useMemo, useEffect } from 'react';
import FastImage from "react-native-fast-image";
import Banners from '../../../components/Sliders/Banners';
import { MagnifyingGlass } from 'phosphor-react-native';
import { images } from '../../../constants';
import { RFValue } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import CustomText from '../../../Helper/CustomText';
import ActorsCard from '../../../components/Cards/ActorsCard';
import ActorsCircleCard from '../../../components/Cards/ActorsCircleCard';
import { productionRolesImage } from '../../../data/DummyData';
import { getAllActors, getblacklistedActors, getFilterCasting, getFilterLeadActors, getLatestLeadActors, getLetestCasting, getLetestProduction, getRandomActors } from '../../../utils/api';
import { setBlacklistedActors, setcastingAgency, setCastingDirector, setFilteredActors, setKnownActors, setLeadActor, setLetestCasting, setLetestProduction, setRandomActors, setSemiKnownActors } from '../../../redux/slice/actorsSlice';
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
            <View className='flex-row items-center  px-1.5 space-x-3' >
                <View className='flex-row items-center space-x-3 ' >
                    <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Profile')} className="rounded-full bg-slate-100 ">
                        {user?.profilePicture === null || user?.profilePicture === "" ? <FastImage
                            resizeMode={FastImage.resizeMode.cover}
                            priority={FastImage.priority.high}
                            source={{ uri: images.profile }}
                            style={{ width: normalizeHeight(40), height: normalizeHeight(40) }}
                            className="rounded-full bg-slate-100"
                        /> : <FastImage width={normalizeHeight(40)} height={normalizeHeight(40)} source={{ uri: user?.profilePicture }}
                            resizeMode={FastImage.resizeMode.cover}
                            priority={FastImage.priority.high}
                            style={{ width: normalizeHeight(40), height: normalizeHeight(40) }}
                            className="rounded-full bg-slate-100"
                        />}
                    </TouchableOpacity>
                </View>
                <View className='' >
                    <TouchableOpacity activeOpacity={0.8} className='space-y-0.5 ios:space-y-0.5'
                        onPress={() => navigation.navigate('enterlocation', { data: "Home" })}  >
                        <View className='flex-row items-center space-x-0.5' >
                            <CustomText numberOfLines={1} className='font-lexSemi capitalize  text-black' variant={"h5"}>{user?.fullName || "-----"}</CustomText>
                        </View>
                        <CustomText numberOfLines={1} className="font-lex capitalize text-slate-800" fontSize={10}>{formatRole(user?.role == "primary" ? "Primary Actor" : user?.role == "secondary" ? "Secondary Actor" : user?.role == "castingTeam" ? "Casting Team" : "Production Team")}
                        </CustomText>
                    </TouchableOpacity>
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
    const { letestProduction } = useSelector((state) => state.actors)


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

    const [blacklistedTeam, setBlacklistedTeam] = useState([]);
    console.log("⚡️🤯 ~ CastingTeamTab.jsx:14 ~ CastingTeamTab ~ blacklistedTeam:", blacklistedTeam)

    useEffect(() => {
        (async () => {
            try {
                await getblacklistedActors({ role: "castingTeam" }).then((res) => {
                    console.log("⚡️🤯 ~ CastingTeamTab.jsx:19 ~ awaitgetblacklistedActors ~ res:", res)
                    if (res) {
                        setBlacklistedTeam(res?.data);
                    }
                })
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        })();
    }, []);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchData().finally(() => {
            setRefreshing(false);
            setLoading(false);
            Platform.OS === 'android' && ToastAndroid.show("Refreshing...", ToastAndroid.SHORT);
        });
    }, []);



    const sectionList = useMemo(() => [
        { title: 'Stories', data: [{ id: 1 }], renderItem: () => <TopActorsProfile data={letestProduction} loader={loader} /> },
        { title: 'Banners', data: [{ id: 1 }], renderItem: () => <Banners banners={['https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-3_o3yptx.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-4_hvvify.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-5_q0fjzh.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better-2_pqifpz.png', 'https://res.cloudinary.com/hamax/image/upload/v1751521506/Cupcakes_Make_Everything_Better_3_uwtgkx.png']} /> },
        { title: 'New', data: [{ id: 1 }], renderItem: () => <CategoryTabs data={productionRolesImage} /> },
        { title: 'Semi known Actors', data: [{ id: 1 }], renderItem: () => { blacklistedTeam?.length > 0 && <ActorsKnowSemiKnow data={blacklistedTeam} title={"Blacklisted Actors"} /> } },
        { title: 'bottom footer', data: [{ id: 1 }], renderItem: () => <BottomFooter /> }
    ], []);

    const renderItem = ({ item, index }) => {
        return item?.renderItem();
    };



    return (
        <>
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
        </>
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

const CategoryTabs = React.memo(({ data }) => {
    return (

        <View className=' space-y-4 ' >
            <View className='space-y-1 px-4' >
                <CustomText className='font-lexSemi text-black' variant={"h6"}>Production Team Categories</CustomText>
                <CustomText className='font-lex text-slate-500' variant={"h7"}>Choose a category to get started with your production</CustomText>
            </View>
            <FlatList
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled={true}
                alwaysBounceVertical={false}
                bounces={false}
                data={data}
                numColumns={3}
                className="mx-3"
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => <TouchableOpacity onPress={() => navigate("productionView", { type: item?.value })} activeOpacity={.8} className='space-y-2  bg-white rounded-2xl flex-1 h-32 m-[5px]  p-1 ' style={{ borderCurve: "continuous" }}>
                    <View className='flex-row items-center justify-center  bg-slate1 rounded-2xl py-3' >
                        <FastImage source={item?.image || logoBlack} style={{ width: normalizeWidth(40), height: normalizeHeight(40) }} resizeMode='contain' />
                    </View>
                    <CustomText className='font-lexMed text-black text-center capitalize pb-2 px-1' fontSize={9}>{item?.title}</CustomText>
                </TouchableOpacity>}
            />
        </View >

    )
})

export default ActorsScreen
