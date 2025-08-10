import { forwardRef, useRef, useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Controller } from 'react-hook-form';
import { COLORS, normalizeHeight } from '../../constants/theme';
import TextError from '../ErrorComponents/TextError';
import { XCircle } from 'phosphor-react-native';
import { RFValue } from 'react-native-responsive-fontsize';

const CustomTextInput = forwardRef(({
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
    keyboardType,
    viewStyle,
    viewClassName,
    rightOnpress,
    mainClassName,
    crossColor,
    mainViewStyle,
    clearButton,
    onChangeText,
    ...props
}, ref) => {
    const localRef = useRef(null);
    const [showClearButton, setShowClearButton] = useState(false);
    const [typingTimeout, setTypingTimeout] = useState(null);

    useEffect(() => {
        return () => {
            if (typingTimeout) {
                clearTimeout(typingTimeout);
            }
        };
    }, [typingTimeout]);

    const handleTextChange = (text, onChange) => {
        onChange(text);
        if (onChangeText) onChangeText(text);
        setShowClearButton(true);
        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }
        const timeoutId = setTimeout(() => {
            setShowClearButton(false);
        }, 5000);

        setTypingTimeout(timeoutId);
    };

    return (
        <View className={`${mainClassName}`} style={mainViewStyle}>
            <View
                className={`flex-row items-center  rounded-lg px-3 ${viewClassName}`}
                style={[{ borderCurve: 'continuous', height: normalizeHeight(47) }, viewStyle]}
            >
                {leftIcon}
                <Controller
                    control={control}
                    name={name}
                    rules={rules}
                    render={({ field: { onChange, value } }) => (
                        <>
                            <TextInput
                                ref={ref || localRef}
                                style={{ fontSize: RFValue(12.50) }}
                                className={`text-black font-lex flex-1 tracking-tight  ${className}`}
                                placeholder={placeholder}
                                keyboardType={keyboardType}
                                placeholderTextColor={COLORS.gray}
                                selectionColor={COLORS.primary}
                                underlineColorAndroid="transparent"
                                cursorColor={COLORS.primary}
                                autoCapitalize="none"
                                autoCorrect={false}
                                value={value}
                                maxLength={max}
                                numberOfLines={numberOfLines}
                                onChangeText={(text) => handleTextChange(text, onChange)}
                                {...props}
                            />
                            {value?.length > 0 && showClearButton && !rightIcon && (
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => {
                                        onChange('');
                                        localRef?.current?.clear();
                                        setShowClearButton(false);
                                    }}
                                    className="z-50"
                                >
                                    <XCircle color={crossColor ? crossColor : COLORS.slateGray400} size={RFValue(16)} weight="fill" />
                                </TouchableOpacity>
                            )}
                        </>
                    )}
                />
                {rightIcon && (
                    <TouchableOpacity activeOpacity={0.8} onPress={rightOnpress}>
                        {rightIcon}
                    </TouchableOpacity>
                )}
            </View>
            {errors && errors[name] && <TextError title={errors[name]?.message} />}
        </View>
    );
});

export default CustomTextInput;
