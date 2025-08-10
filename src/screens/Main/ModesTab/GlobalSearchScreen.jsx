import { View, FlatList, Keyboard, StatusBar } from 'react-native';
import React, { useCallback, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'
import { MagnifyingGlass } from 'phosphor-react-native';
import _ from "lodash";
import { useForm } from 'react-hook-form';
import CenterLoader from '../../../components/Loaders/CenterLoader';
import CustomTextInput from '../../../components/TextInputs/CustomTextInput';
import { COLORS } from '../../../constants';
import { RFValue } from 'react-native-responsive-fontsize';
import ActorsCard from '../../../components/Cards/ActorsCard';
import Header from '../../../components/Header/Header';
import { normalizeHeight, normalizeWidth } from '../../../constants/theme';
import { globalSearchFilter } from '../../../utils/api';
import EmptyList from '../../../components/EmptyComponent/EmptyList';
import BottomLoader from '../../../components/Loaders/BottomLoader';
import CastingCard from '../../../components/Cards/CastingCard';

const GlobalSearchScreen = () => {
    const { control } = useForm();
    const [searchData, setSearchData] = React.useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const handleSearch = (data) => {
        debounce(data);
    };
    const debounce = React.useCallback(
        _.debounce((_searchVal) => {
            Search(_searchVal);
        }, 1000),
        []
    );

    const Search = useCallback(async (query, pageNum = 1, append = false) => {
        try {
            if (query?.length > 0 && query?.trim() !== '') {
                setLoading(true)
                Keyboard.dismiss();
                const payload = { search: query, role: "" }
                const response = await globalSearchFilter(payload, pageNum);
                const fetchedOrders = response?.data || [];
                const meta = response?.meta || {};
                setSearchData((prev) => (append ? [...prev, ...fetchedOrders] : fetchedOrders));
                setHasMore(Boolean(pageNum < meta?.totalPages));
                setPage(pageNum + 1);
            } else {
                setSearchData([]);
            }
        } catch (error) {
            setLoading(false)
            console.error("Error fetching orders:", error);
        } finally {
            setLoading(false);
        }
    }, []);


    const handleLoadMore = () => {
        if (loading || !hasMore) return;
        Search(page, true);
    };

    const renderFooter = () => (loading && hasMore ? <BottomLoader style="py-4 self-center" /> : null);


    return (
        <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-white">
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />
            <Header name="Search New actors" />
            <View className='flex-1 bg-white ' >
                <RestaurantSearchHeader
                    control={control}
                    handleSearch={handleSearch}
                />
                <View className='flex-1 bg-slate1 space-y-2 rounded-t-3xl' >
                    <View className="flex-1 bg-slate1 rounded-t-3xl">

                        <View className='flex-1  bg-slate1' >
                            {loading ?
                                <CenterLoader style={"flex-1 items-center justify-center space-y-2"} text={true} bg={"bg-slate1"} /> : searchData?.length > 0 ?
                                    <FlatList
                                        data={searchData}
                                        numColumns={2}
                                        keyExtractor={(_, i) => i?.toString()}
                                        initialNumToRender={10}
                                        showsVerticalScrollIndicator={false}
                                        columnWrapperStyle={{
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: normalizeWidth(10),
                                        }}
                                        contentContainerStyle={{
                                            paddingHorizontal: normalizeWidth(15),
                                            paddingTop: normalizeHeight(10),
                                            paddingVertical: normalizeHeight(5),
                                            rowGap: normalizeWidth(10),
                                            paddingBottom: normalizeHeight(10),
                                        }}
                                        ListFooterComponent={renderFooter}
                                        onEndReached={handleLoadMore}
                                        onEndReachedThreshold={0.2}
                                        renderItem={({ item }) => item?.role === "primary" || item?.role === "secondary" ? <ActorsCard
                                            item={item} width={normalizeWidth(153)} /> : <CastingCard
                                            item={item} width={normalizeWidth(153)} />}
                                    /> : <EmptyList text={"No actors found"} text2={"Try searching again with different keywords"} />}
                        </View>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}

const RestaurantSearchHeader = ({ handleSearch, control }) => {
    return (
        <View className='p-4 pt-0 bg-white' >
            <View activeOpacity={0.9} className="bg-white rounded-full  border border-slate-200" style={{ shadowColor: Platform.OS === "ios" ? "#000" : "#aaa", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.10, shadowRadius: 5, elevation: 10, borderCurve: 'continuous' }} >
                <CustomTextInput
                    control={control}
                    name="search"
                    leftIcon={
                        <View className='pr-2' >
                            <MagnifyingGlass size={RFValue(22)} className="text-primary" weight='bold' />
                        </View>
                    }
                    placeholder="Search actors by name...."
                    autoCapitalize="none"
                    autoComplete='off'
                    autoCorrect={false}
                    contentStyle={{ letterSpacing: 0 }}
                    returnKeyType='search'
                    cursorColor={COLORS.primary}
                    keyboardType='web-search'
                    onChangeText={handleSearch}
                    viewClassName={'bg-white border-0 rounded-full p-3 px-4 '}
                />
            </View>
        </View>

    )
}


export default GlobalSearchScreen
