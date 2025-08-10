import { forwardRef, useRef } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Controller } from 'react-hook-form';
import { COLORS, normalizeHeight } from '../../constants/theme';
import TextError from '../ErrorComponents/TextError';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import { RFValue } from 'react-native-responsive-fontsize';
import DatePicker from 'react-native-date-picker';
import { Clock04Icon } from 'hugeicons-react-native';

const TimeSelectSlot = forwardRef(({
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
    mainViewStyle,
    clearButton,
    ...props
}, ref) => {
    const localRef = useRef(null);

    return (
        <TouchableWithoutFeedback onPress={() => localRef?.current?.focus()}>
            <View className={`${mainClassName}`} style={mainViewStyle}>
                <View
                    className={`flex-row items-center  rounded-lg space-x-2 pr-3  overflow-hidden ${viewClassName}`}
                    style={[{ borderCurve: 'continuous', height: normalizeHeight(47) }, viewStyle]}
                >
                    {leftIcon}
                    <Controller
                        control={control}
                        name={name}
                        rules={rules}
                        render={({ field }) => (
                            <DatePicker
                                textColor={COLORS.black}
                                theme="light"
                                date={new Date()}
                                open={true}
                                cancelText='Cancel'
                                dividerHeight={0}
                                onConfirm={(time) => {
                                    field.onChange(time);
                                }}
                                style={{
                                    flex: 1,
                                    borderWidth: 0,
                                    height: normalizeHeight(47),
                                    padding: 0,
                                    margin: 0,
                                }}
                                mode='time'
                            />
                        )}
                    />
                    <TouchableOpacity activeOpacity={0.7} onPress={rightOnpress}>
                        <Clock04Icon color={COLORS.slateGray400} size={RFValue(18)} />
                    </TouchableOpacity>
                </View>
                {errors && errors[name] && <TextError title={errors[name]?.message} />}
            </View>
        </TouchableWithoutFeedback>

    );
});

export default TimeSelectSlot;
