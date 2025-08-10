import { forwardRef, useRef, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Controller } from 'react-hook-form';
import { COLORS, FONTS, normalizeHeight, normalizeWidth } from '../../constants/theme';
import TextError from '../ErrorComponents/TextError';
import { X } from 'phosphor-react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { MultiSelect } from 'react-native-element-dropdown';
import { ArrowDown01Icon } from 'hugeicons-react-native';
import CustomText from '../../Helper/CustomText';

const MultiSelectDropdown = forwardRef(({
    control,
    name,
    errors,
    placeholder,
    rules,
    data,
    className,
    viewStyle,
    numberOfLines,
    viewClassName,
    rightOnpress,
    mainClassName,
    mainViewStyle,
    search,
    ...props
}, ref) => {
    const localRef = useRef(null);
    const [selectedItems, setSelectedItems] = useState(control._formValues[name] || []);

    return (
        <View className={`${mainClassName}`} style={mainViewStyle}>
            <View
                className={`flex-row items-center rounded-lg ${viewClassName}`}
                style={[{ borderCurve: 'continuous', height: normalizeHeight(47) }, viewStyle]}
            >
                <Controller
                    control={control}
                    name={name}
                    rules={rules}
                    render={({ field: { onChange } }) => (
                        <MultiSelect
                            containerStyle={{ borderRadius: 12, overflow: 'hidden', shadowColor: "#f3f3f3", elevation: 5, marginTop: 3 }}
                            style={[{ borderCurve: 'continuous', height: normalizeHeight(50), paddingHorizontal: normalizeWidth(12) }, viewStyle]}
                            showsVerticalScrollIndicator={false}
                            itemContainerStyle={{ height: normalizeHeight(47), width: "100%", borderBottomWidth: 1, borderColor: "#f2f2f2", }}
                            flatListProps={{
                                showsVerticalScrollIndicator: false,
                                keyboardShouldPersistTaps: 'always',
                                keyboardDismissMode: 'on-drag'
                            }}
                            placeholderStyle={{ fontSize: RFValue(13), ...FONTS.lex, color: COLORS.slateGray500 }}
                            selectedTextStyle={{
                                fontSize: RFValue(13),
                                ...FONTS.lex,
                                color: selectedItems?.length > 0 ? COLORS.black : COLORS.slateGray500
                            }}
                            selectedTextProps={
                                {
                                    numberOfLines: numberOfLines,
                                    ellipsizeMode: 'tail',
                                    style: { fontSize: RFValue(13), ...FONTS.lex, color: selectedItems?.length > 0 ? COLORS.black : COLORS.slateGray500 }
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
                            labelField="label"
                            className={`text-black font-lex flex-1 rounded-lg ${className}`}
                            valueField="value"
                            search={search}
                            maxHeight={300}
                            placeholder={placeholder}
                            value={selectedItems}
                            onChange={(newItems) => {
                                setSelectedItems(newItems);
                                onChange(newItems);
                            }}
                            outlineColor={"#f4f4f4"}
                            activeColor={COLORS.primaryLight}
                            visibleSelectedItem={false}
                            renderRightIcon={() => (
                                <TouchableOpacity onPress={rightOnpress}>
                                    <ArrowDown01Icon size={RFValue(20)} color={COLORS.slateGray400} />
                                </TouchableOpacity>
                            )}
                            ref={ref || localRef}
                            {...props}
                        />
                    )}
                />
            </View>
            {selectedItems?.length > 0 && (
                <View className="flex-row items-center flex-wrap mt-1.5 space-x-2 space-y-2" >
                    {selectedItems?.map((item) => (
                        <Controller
                            control={control}
                            name={name}
                            key={item}
                            render={({ field: { onChange } }) => (
                                <TouchableOpacity
                                    activeOpacity={0.9}
                                    onPress={() => {
                                        const newItems = selectedItems.filter(i => i !== item);
                                        setSelectedItems(newItems);
                                        onChange(newItems);
                                    }}
                                    className="flex-row items-center bg-white p-2.5 rounded-md space-x-1 mr-2"
                                >
                                    <CustomText fontSize={11} className="text-black font-lex">{item}</CustomText>
                                    <X color={COLORS.slateGray500} size={RFValue(13)} weight='bold' />
                                </TouchableOpacity>
                            )}
                        />
                    ))}
                </View>
            )}
            {errors && errors[name] && <TextError title={errors[name]?.message} />}
        </View>
    );
});

export default MultiSelectDropdown;
