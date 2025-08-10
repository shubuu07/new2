import { View } from 'react-native';
import CustomText from '../../Helper/CustomText'

const BottomFooter = ({ padding }) => {
    return (
        <View className={`bg-slate1 px-4  space-y-2 ${padding && padding}`} >
            <CustomText className="text-slate-400/50 font-lexBlack tracking-tighter leading-[65px]" fontSize={45}>Talent Wins Always.</CustomText>
            <CustomText className="text-black/50 font-lex tracking-tighter" variant={"h6"}>Copyright 2025 © Hamax : Talent</CustomText>
        </View>
    )
}

export default BottomFooter
