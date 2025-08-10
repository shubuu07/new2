import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/core';
import { RFValue } from 'react-native-responsive-fontsize';
import { ArrowLeft01Icon } from 'hugeicons-react-native';
import CustomText from '../../Helper/CustomText';

const Header = ({ name, backBtn, RightBtn, shadow, upparcase, onBackPress, classNames }) => {
    const navigation = useNavigation()
    return (
        <View className={`flex-row  z-20 justify-center px-3 android:pt-2  pb-3 items-center  bg-white w-full space-x-3 ${classNames}`} style={shadow && { borderBottomColor: '#E5E5E5', borderBottomWidth: 1 }}>
            <View className='flex-row items-center  flex-1' >
                {backBtn ? <View activeOpacity={.8} className="p-1.5 px-1 " >
                    <View style={{ height: RFValue(23) }} />
                </View> :
                    <TouchableOpacity activeOpacity={.8} className=" p-1.5" onPress={() => onBackPress ? onBackPress() : navigation.goBack()}>
                        <ArrowLeft01Icon weight='bold' className="text-slate-800" size={RFValue(23)} />
                    </TouchableOpacity>}
                <TouchableOpacity activeOpacity={.8} onPress={() => onBackPress ? onBackPress() : navigation.goBack()}>
                    <CustomText numberOfLines={1} className={`font-lexMed text-slate-800 text-center capitalize  self-center tracking-tight ${upparcase ? "uppercase" : "capitalize"}`} fontSize={Platform.OS === 'ios' ? RFValue(11) : RFValue(13)} >{name}</CustomText>
                </TouchableOpacity>
            </View>

            {RightBtn ? RightBtn : <Text className="mx-10" />}
        </View>
    )
}

export default Header
