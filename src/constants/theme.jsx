import { Dimensions, PixelRatio } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

export const COLORS = {
    primary: '#256fef',
    primaryLight: 'rgba(36,109,242,0.2)',
    secondary: '#FFEEE5',
    white: '#FFF',
    slateGray: '#efefef',
    slateRGBA: 'rgba(239, 242, 250, 1)',
    slate1: '#eff2fa',
    black: '#000',
    darkGray: '#A1A1AA',
    lightGray: '#EFF2F9',
    lightGray2: '#FAFBFF',
    red: '#e23744',
    green: '#10a400',
    blue: '#3b82f6',
    gray: '#94a3b8',
    orangeShade: '#FC7C3B29',
    slateGray100: '#f1f5f9',
    slateGray200: '#e2e8f0',
    slateGray300: '#cbd5e1',
    slateGray400: '#94a3b8',
    slateGray500: '#64748b',
    slateGray600: '#475569',
    slateGray700: '#334155',
    slateGray800: '#1e293b',
    slateGray900: '#0f172a',
};

export const Wp = wp
export const Hp = hp

export const FONTS = {
    lex: { fontFamily: 'Lexend-Regular' },
    lexMed: { fontFamily: 'Lexend-Medium' },
    lexSemi: { fontFamily: 'Lexend-SemiBold' },
    lexBold: { fontFamily: 'Lexend-Bold' },
    lexBlack: { fontFamily: 'Lexend-ExtraBold' },
};


export const normalizeModerately = (size, factor = 0.5) => {
    if (typeof size !== 'number' || typeof factor !== 'number') {
        console.warn('normalizeModerately expects numbers as input');
        return 0;
    }
    return PixelRatio.roundToNearestPixel(moderateScale(size, factor));
};


export const normalizeWidth = (size) => {
    return PixelRatio.roundToNearestPixel(scale(size));
};

export const normalizeHeight = (size) => {
    return PixelRatio.roundToNearestPixel(verticalScale(size));
};

export const screenWidth = Dimensions.get("window").width;
export const screenHeight = Dimensions.get("window").height;


export const borderRadiuses = [
    { name: 'none', values: 0 },
    { name: 'sm', values: 2 },
    { name: 'default', values: 4 },
    { name: 'md', values: 6 },
    { name: 'lg', values: 8 },
    { name: 'xl', values: 12 },
    { name: '2xl', values: 16 },
    { name: '3xl', values: 24 },
    { name: 'full', values: 9999 }
];

export const themeBorderRadius = {
    ...borderRadiuses[6]
};

const Width = Dimensions.get("window").width;
const Height = Dimensions.get("window").height;

const appTheme = { COLORS, FONTS, Wp, Hp, Width, Height };

export default appTheme;
