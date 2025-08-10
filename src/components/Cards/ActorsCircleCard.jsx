import { View, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image'
import CustomText from '../../Helper/CustomText'
import { navigate } from '../../utils/customAxios/RootNavigation';
const ActorsCircleCard = ({ item }) => {
    return (
        <TouchableOpacity onPress={() => navigate("actorDetails", { ...item })} activeOpacity={.8} className="w-20 ">
            <View className='space-y-2 group text-center cursor-pointer'>
                <View className='w-20 h-20 self-center border-2 border-white rounded-full overflow-hidden'>
                    <FastImage
                        source={{ uri: item?.profilePicture || "https://mighty.tools/mockmind-api/content/human/80.jpg" }}
                        className='w-full h-full object-cover rounded-full'
                    />
                </View>
                <CustomText className='font-lexMed text-slate-800 capitalize  truncate text-center' numberOfLines={1} fontSize={9}>
                    {item?.fullName || "----- ------"}
                </CustomText>
            </View>
        </TouchableOpacity>
    )
}
export default ActorsCircleCard
