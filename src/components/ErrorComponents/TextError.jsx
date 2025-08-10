import { COLORS, FONTS } from "../../constants/theme";
import Snackbar from "react-native-snackbar";
import { Info } from "phosphor-react-native";
import * as Animatable from 'react-native-animatable';
import CustomText from "../../Helper/CustomText";
import { RFValue } from "react-native-responsive-fontsize";
export default function TextError({ title }) {

    return (
        <Animatable.View animation={'shake'} useNativeDriver={true} duration={1200} iterationCount={1} className='flex-row items-center px-0.5 py-1 ios:pt-1.5  space-x-1' >
            <Info size={RFValue(10)} color={COLORS.red} weight="fill" />
            <CustomText type="error" className="text-red-500  font-lexMed  ios:font-lex tracking-tight" fontSize={9}>{title}</CustomText>
        </Animatable.View>

    )
}


export const showSnackbar = (message, backgroundColor) => {
    Snackbar.show({
        text: message,
        duration: Snackbar.LENGTH_SHORT,
        ...FONTS.lexMed,
        textColor: "#fff",
        backgroundColor: backgroundColor
    });
};
