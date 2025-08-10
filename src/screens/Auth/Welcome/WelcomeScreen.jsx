import { View, StyleSheet, StatusBar, Platform } from 'react-native';
import React, { useState } from 'react';
import Carousel, { Pagination } from 'react-native-snap-carousel-new'
import { COLORS, normalizeHeight, normalizeModerately, screenWidth } from '../../../constants/theme';
import { sliderData } from '../../../data/DummyData'
import FastImage from 'react-native-fast-image'
import ButtonFill from '../../../components/Button/ButtonFill'
import LinearGradient from 'react-native-linear-gradient'
import Storage from '../../../redux/storage';
import CustomText from '../../../Helper/CustomText';
import { useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [loader, setloader] = React.useState(false);
    const _carousel = React.useRef(null);
    const loginDetails = useSelector((state) => state.user.loggedUserDetails)

    // ----------------- Handle Check Login ---------------------

    const handleCheckLogin = async () => {
        setloader(true)
        const data = await Storage.getItem('@onBoarding');
        if (data) {
            setloader(false)
            if (loginDetails) {
                navigation.replace('registration')
            } else {
                navigation.replace('login')
            }

        } else {
            setloader(false)
            Storage.setItem('@onBoarding', 'onBoardingLoginFirstTime');
            navigation.replace('login')
        }
    }
    return (
        <SafeAreaView edges={['bottom', 'left', 'right']} className="flex-1 bg-black" >

            <StatusBar barStyle={"light-content"} showHideTransition={"fade"} backgroundColor={"transparent"} translucent />
            <View className='flex-1 ' >

                {/*=========== images section ==============*/}

                <View className='flex-1' >
                    <Carousel
                        ref={_carousel}
                        layout='default'
                        data={sliderData}
                        renderItem={({ item, index }) => <RenderItem item={item} index={index} />}
                        sliderWidth={screenWidth}
                        itemWidth={screenWidth}
                        activeSlideAlignment='start'
                        inactiveSlideShift={0}
                        pagingEnabled
                        inactiveSlideScale={1}
                        inactiveSlideOpacity={1}
                        loop
                        autoplay
                        onSnapToItem={(index) => setActiveIndex(index)}
                        autoplayDelay={2000}
                        autoplayInterval={5000}
                    />
                    <View className='absolute bottom-0 left-0' style={{ paddingBottom: normalizeHeight(10) }}>
                        <Pagination
                            dotsLength={sliderData?.length || 0}
                            activeDotIndex={activeIndex}
                            containerStyle={styles.paginationContainer}
                            dotStyle={styles.inactiveDot}
                            dotContainerStyle={styles.dotContainer}
                            dotColor={COLORS.white}
                            inactiveDotStyle={styles.dot}
                            inactiveDotColor={COLORS.slateGray400}
                            inactiveDotScale={0.8}
                            inactiveDotOpacity={1}
                            animatedDuration={300}
                            animatedFriction={30}
                            animatedTension={30}
                        />
                    </View>
                </View>

                <View className="p-4 flex-row items-center space-x-3 " >
                    <ButtonFill title="Get Started" onPress={handleCheckLogin} iosStyle={true} />
                </View>
            </View>
        </SafeAreaView>
    )
}

const RenderItem = React.memo(({ item }) => {
    return (
        <View className="relative">
            <FastImage
                source={{ uri: item.image }}
                style={{ width: '100%', height: "100%", resizeMode: 'cover', zIndex: 1 }}
            />
            <View className='absolute  left-0 top-40 z-10' >
                <CustomText variant="h5" className="bg-primary/40 px-2.5 py-2.5 rounded-tr-lg rounded-br-lg font-lexMed tracking-tight backdrop-blur-xl text-white capitalize"   >
                    {item.title}
                </CustomText>
            </View>
            <LinearGradient style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 2 }} start={{ x: 0, y: 0.4 }} end={{ x: 0, y: 1 }} colors={['transparent', 'rgba(0, 0, 0, 0.4)', 'rgba(0, 0, 0, 0.7)', 'rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 1)', 'rgba(0, 0, 0, 1)']} />

            <View className='absolute  left-0 bottom-0 z-10' style={{ padding: normalizeModerately(15), marginBottom: normalizeModerately(25) }} >
                {item.id == 1 ?
                    <CustomText fontSize={28} className="font-lexBlack tracking-tight text-white"   >
                        Welcome to Hamax
                    </CustomText>
                    : item.id == 2 ? <CustomText variant="h1" className="font-lexBlack tracking-tight text-white"   >
                        Browse Thousands of Films & Series
                    </CustomText> : <CustomText variant="h1" className="font-lexBlack tracking-tight text-white"   >
                        Follow Actors, Directors & More
                    </CustomText>}
                <CustomText variant="h6" className="font-lex text-slate-300 py-2"  >
                    {item.description}
                </CustomText>
                <CustomText variant="h6" className="font-lex text-slate-300"  >
                    {item.description2}
                </CustomText>
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    carouselImageBackground: {
        flex: 1,
        resizeMode: 'contain',
        height: 150,
        borderRadius: 15,
        overflow: 'hidden',
        borderCurve: 'continuous',
        backgroundColor: COLORS.slateGray400
    },
    carouselContainer: {
        gap: 10
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 10
    },
    paginationContainer: {
        paddingTop: 10,
        paddingBottom: 0,
        margin: 0,
    },
    dotContainer: {
        marginHorizontal: 2.5,
    },
    dot: {
        backgroundColor: COLORS.slateGray400,
        width: 11,
        height: 11,
    },
    inactiveDot: {
        backgroundColor: COLORS.white,
        width: 30,
        height: Platform.OS === 'ios' ? 10 : 8,
        borderRadius: 50,
    },
});

export default WelcomeScreen
