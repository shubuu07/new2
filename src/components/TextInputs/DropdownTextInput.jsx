import { useRef } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Controller } from 'react-hook-form';
import { COLORS, FONTS, normalizeHeight, normalizeWidth } from '../../constants/theme';
import TextError from '../ErrorComponents/TextError';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import { RFValue } from 'react-native-responsive-fontsize';
import { Dropdown } from 'react-native-element-dropdown';
import { ArrowDown01Icon } from 'hugeicons-react-native';

const DropdownTextInput = ({
    control,
    name,
    errors,
    placeholder,
    rules,
    className,
    leftIcon,
    rightIcon,
    numberOfLines,
    max,
    data,
    keyboardType,
    viewStyle,
    viewClassName,
    rightOnpress,
    mainClassName,
    mainViewStyle,
    clearButton,
    search,
    ...props
}, ref) => {
    const localRef = useRef(null);

    const handleTextChange = (text, onChange) => {
        onChange(text?.value)
    };

    return (
        <TouchableWithoutFeedback onPress={() => localRef?.current?.open()} className={`${mainClassName}`} style={mainViewStyle}>
            <View
                className={`flex-row items-center  rounded-lg  ${viewClassName}`}
                style={[{ borderCurve: 'continuous', height: normalizeHeight(47) }, viewStyle]}
            >
                {leftIcon}
                <Controller
                    control={control}
                    name={name}
                    rules={rules}
                    render={({ field: { onChange, value } }) => (
                        <>
                            <Dropdown
                                keyboardShouldPersistTaps="always"
                                containerStyle={{ borderRadius: 12, overflow: 'hidden', shadowColor: "#f3f3f3", elevation: 5, marginTop: 3 }}
                                style={[{ borderCurve: 'continuous', height: normalizeHeight(50), paddingHorizontal: normalizeWidth(12) }, viewStyle]}
                                showsVerticalScrollIndicator={false}
                                itemContainerStyle={{ height: normalizeHeight(50), width: "100%", borderBottomWidth: 1, borderColor: "#f2f2f2", }}
                                flatListProps={{
                                    showsVerticalScrollIndicator: false,
                                    keyboardShouldPersistTaps: 'handled',
                                    keyboardDismissMode: 'on-drag'
                                }}
                                placeholderStyle={{ fontSize: RFValue(13), ...FONTS.lex, color: COLORS.slateGray400 }}
                                selectedTextStyle={{
                                    fontSize: RFValue(13),
                                    ...FONTS.lex,
                                    color: value ? COLORS.black : COLORS.slateGray400
                                }}
                                selectedTextProps={
                                    {
                                        numberOfLines: numberOfLines,
                                        ellipsizeMode: 'tail',
                                        style: { fontSize: RFValue(13), ...FONTS.lex, color: value ? COLORS.black : COLORS.slateGray400 }
                                    }
                                }
                                itemTextStyle={{
                                    color: COLORS.black,
                                    ...FONTS.lex,
                                    letterSpacing: 0,
                                    fontSize: RFValue(13)
                                }}
                                inputSearchStyle={{
                                    fontSize: RFValue(13),
                                    ...FONTS.lex
                                }}
                                data={data}
                                search={search}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                searchPlaceholder="Search..."
                                autoScroll={false}
                                outlineColor={"#f4f4f4"}
                                activeColor={COLORS.primaryLight}
                                onChange={(text) => handleTextChange(text, onChange)}
                                ref={ref || localRef}
                                className={`text-black font-lex flex-1 rounded-lg ${className}`}
                                placeholder={placeholder}
                                keyboardType={keyboardType}
                                placeholderTextColor={COLORS.gray}
                                selectionColor={COLORS.primary}
                                renderRightIcon={() => (
                                    <TouchableOpacity onPress={rightOnpress}>
                                        <ArrowDown01Icon size={RFValue(20)} color={COLORS.slateGray400} />
                                    </TouchableOpacity>
                                )}
                                underlineColorAndroid="transparent"
                                cursorColor={COLORS.primary}
                                autoCapitalize="none"
                                autoCorrect={false}
                                value={value}
                                maxLength={max}
                                numberOfLines={numberOfLines}
                                {...props}
                            />
                        </>
                    )}
                />
            </View>
            {errors && errors[name] && <TextError title={errors[name]?.message} />}
        </TouchableWithoutFeedback>
    );
};

export default DropdownTextInput;
