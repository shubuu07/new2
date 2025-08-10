import { View } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import CustomText from '../../Helper/CustomText';
import { Mailbox01Icon } from 'hugeicons-react-native';

const EmptyList = ({ text, text2, style }) => {
    return (

        <View className={style ? style : 'flex-1  items-center justify-center space-y-5'} >
            <Mailbox01Icon size={RFValue(70)} className="text-slate-400/70" />
            <View className='space-y-1 ios:space-y-1.5 justify-center items-center px-12' >
                <CustomText variant="h5" className={"text-black font-lexSemi text-center tracking-tight"}>{text}</CustomText>
                <CustomText fontSize={11} className={"text-slate-500 font-lex text-center"}>{text2}</CustomText>
            </View>
        </View>
    )
}

export default EmptyList
