import { Text, Platform } from 'react-native';
import { RFValue } from "react-native-responsive-fontsize";

const fontSizeMap = {
    h1: { android: 24, ios: 22 },
    h2: { android: 22, ios: 20 },
    h3: { android: 20, ios: 18 },
    h4: { android: 18, ios: 16 },
    h5: { android: 16, ios: 14 },
    h6: { android: 14, ios: 12 },
    h7: { android: 13, ios: 10 },
    h8: { android: 10, ios: 9 },
};

const CustomText = ({
    variant,
    fontFamily,
    fontSize,
    color,
    style,
    onLayout,
    className,
    children,
    numberOfLines,
    ...props
}) => {

    const defaultFontSize = variant && fontSizeMap[variant]
        ? fontSizeMap[variant][Platform.OS]
        : 12;

    const computedFontSize = RFValue(fontSize || defaultFontSize);

    return (
        <Text
            onLayout={onLayout}
            style={[
                { fontSize: computedFontSize },
                style,
            ]}
            className={`tracking-tight ${className}`}
            numberOfLines={numberOfLines}
            {...props}
        >
            {children}
        </Text>
    );
};
export default CustomText;
