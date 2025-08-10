import { View, FlatList, RefreshControl, ToastAndroid, Platform } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { COLORS, normalizeHeight, normalizeWidth } from '../../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context'
import EmptyList from '../../../components/EmptyComponent/EmptyList';
import ActorsCard from '../../../components/Cards/ActorsCard';
import CenterLoader from '../../../components/Loaders/CenterLoader';
import Header from '../../../components/Header/Header';
import { useSelector } from 'react-redux';
import { getFilterProduction } from '../../../utils/api';
import BottomLoader from '../../../components/Loaders/BottomLoader';
import CastingCard from '../../../components/Cards/CastingCard';

const ProductionViewPage = (props) => {
    const payload = props.route.params
    console.log("⚡️🤯 ~ ProductionViewPage.jsx:15 ~ payload:", payload)
    const [actorsList, setActorsList] = React.useState([]);
    const user = useSelector(state => state?.user?.details)
    console.log("⚡️🤯 ~ ProductionViewPage.jsx:18 ~ ProductionViewPage ~ user:", user)
    const [refreshing, setRefreshing] = React.useState(false);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const fetchActorsList = useCallback(async (pageNum = 1, append = false) => {
        if (!user?._id) return;
        setLoading(true);
        const payloadDatas = {
            subRole: payload?.type,
        }
        try {
            const response = await getFilterProduction(payloadDatas, pageNum);
            console.log("⚡️🤯 ~ ProductionViewPage.jsx:31 ~ response:", response)
            const fetchedOrders = response?.data || [];
            const meta = response?.meta || {};
            setActorsList((prev) => (append ? [...prev, ...fetchedOrders] : fetchedOrders));
            setHasMore(Boolean(pageNum < meta?.totalPages));
            setPage(pageNum + 1);
        } catch (error) {
            console.error("Error fetching orders:", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [user?._id, payload]);

    useEffect(() => {
        fetchActorsList(1, false);
    }, [fetchActorsList]);

    const handleLoadMore = () => {
        if (loading || !hasMore) return;
        fetchActorsList(page, true);
    };

    const onRefresh = () => {
        setRefreshing(true);
        setPage(1);
        setHasMore(true);
        setTimeout(() => {
            fetchActorsList(1, false);
            setRefreshing(false);
            if (Platform.OS === "android") {
                ToastAndroid.show("Refreshing...", ToastAndroid.SHORT);
            }
        }, 1000);

    };

    const renderFooter = () => (loading && hasMore ? <BottomLoader style="py-4 self-center" /> : null);

    return (
        <SafeAreaView className='flex-1 bg-white'>
            {/* header */}
            <Header name="Production Team List" shadow={true} />

            {
                loading ? <CenterLoader style={"flex-1 justify-center items-center bg-slate1"} text={true} /> : <View className=" flex-1 bg-slate1">
                    {
                        actorsList?.length == 0 ? <EmptyList text={'No Actors Found'} text2={'Please try with another keyword'} /> :
                            <FlatList
                                refreshControl={
                                    <RefreshControl title="Pull to refresh"
                                        tintColor={COLORS.primary} colors={[COLORS.primary]} refreshing={refreshing} onRefresh={onRefresh} />
                                }
                                data={actorsList}
                                initialNumToRender={10}
                                numColumns={2}
                                keyExtractor={(_, index) => index.toString()}
                                showsVerticalScrollIndicator={false}
                                columnWrapperStyle={{
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: normalizeWidth(10),
                                }}
                                contentContainerStyle={{
                                    paddingHorizontal: normalizeWidth(15),
                                    paddingTop: normalizeHeight(15),
                                    paddingVertical: normalizeHeight(5),
                                    rowGap: normalizeWidth(10),
                                    paddingBottom: normalizeHeight(10),
                                }}
                                renderItem={({ item }) => <CastingCard item={item} width={normalizeWidth(152)} prod={true} />}
                                ListFooterComponent={renderFooter}
                                onEndReached={handleLoadMore}
                                onEndReachedThreshold={0.2}
                            />
                    }
                </View>
            }
        </SafeAreaView>
    )
}

export default ProductionViewPage
