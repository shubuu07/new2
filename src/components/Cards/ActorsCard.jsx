import { View, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image'
import CustomText from '../../Helper/CustomText'
import { navigate } from '../../utils/customAxios/RootNavigation';
const ActorsCard = ({ item, width }) => {
    return (
        <TouchableOpacity onPress={() => navigate("actorDetails", { item })} activeOpacity={0.8} className='space-y-2 bg-white p-1 rounded-xl' style={{ width: width ? width : '100%', flex: !width ? 1 : 0 }}>
            <View className={`h-32 ${width ? "w-40" : "w-36"} self-center overflow-hidden`}>
                <FastImage
                    source={{ uri: item?.profilePicture || "https://mighty.tools/mockmind-api/content/human/80.jpg" }}
                    className='w-full h-full object-cover rounded-xl'
                />
            </View>
            <View className='space-y-1 px-1.5 pb-2 w-36' >
                <CustomText numberOfLines={1} className='font-lexMed  text-black capitalize' variant={"h7"}>{item.fullName || "Guest User"}</CustomText>
                <CustomText numberOfLines={1} className='font-lex font-normal text-slate-500 capitalize' variant={"h7"}>{item?.extraDetails?.ageGroup} | {item?.extraDetails?.gender?.split("-")?.join(" ")} | {`${item?.extraDetails?.height} ft` || 0}</CustomText>
                <CustomText numberOfLines={1} className='font-lex font-normal text-slate-500 capitalize text-[10px] truncate '>{`${item?.extraDetails?.yearOfExperience || 1}+`} Years Experience</CustomText>
            </View>
        </TouchableOpacity>
    )
}
export default ActorsCard
