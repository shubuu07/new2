import React, { useMemo, useState } from 'react';
import { Dimensions, StyleSheet, TouchableOpacity } from 'react-native';
import Carousel, { Pagination } from 'react-native-snap-carousel-new';
import FastImage from "react-native-fast-image"
import { COLORS } from '../../constants';
import { normalizeHeight, normalizeModerately } from '../../constants/theme';

const Banners = ({ banners, loader, title }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const renderItem = ({ item }) => {
        return (
            <TouchableOpacity activeOpacity={1} style={styles.carouselImageBackground}
            // onPress={() => navigateBannner(item)}
            >
                <FastImage source={{
                    uri: item,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable,
                }}
                    style={styles.image} />
            </TouchableOpacity>
        )
    }

    const pagination = useMemo(() => (
        <Pagination
            dotsLength={banners?.length || 0}
            activeDotIndex={activeIndex}
            containerStyle={styles.paginationContainer}
            dotStyle={styles.inactiveDot}
            dotContainerStyle={styles.dotContainer}
            dotColor={COLORS.black}
            inactiveDotStyle={styles.dot}
            inactiveDotColor={COLORS.slateGray300}
            inactiveDotScale={0.8}
            inactiveDotOpacity={1}
            animatedDuration={300}
            animatedFriction={30}
            animatedTension={30}
        />
    ), [banners?.length, activeIndex]);

    return (
        <>
            <Carousel
                layout='default'
                data={loader ? [1, 2] : banners}
                renderItem={renderItem}
                containerCustomStyle={styles.carouselContainer}
                sliderWidth={Dimensions.get('window').width}
                itemWidth={Dimensions.get('window').width - 40}
                activeSlideAlignment='start'
                inactiveSlideShift={0}
                inactiveSlideScale={1}
                inactiveSlideOpacity={1}
                loop
                autoplay
                autoplayDelay={3000}
                autoplayInterval={3000}
                onSnapToItem={(index) => setActiveIndex(index)}
                gap={8}
            />
            {pagination}
        </>
    );
};



export default React.memo(Banners);

const styles = StyleSheet.create({
    carouselImageBackground: {
        flex: 1,
        resizeMode: 'contain',
        height: normalizeHeight(120),
        borderRadius: 14,
        overflow: 'hidden',
        borderCurve: 'continuous',
        marginHorizontal: 8,
        backgroundColor: COLORS.slateGray100
    },
    carouselContainer: {
        paddingHorizontal: 6,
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
        backgroundColor: COLORS.slateGray200,
        width: normalizeModerately(8),
        height: normalizeModerately(8),
    },
    inactiveDot: {
        backgroundColor: COLORS.black,
        width: normalizeModerately(8),
        height: normalizeModerately(8),
        borderRadius: 50,
    },
});
