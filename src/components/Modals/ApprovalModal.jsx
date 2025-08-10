import { View, Text, StatusBar } from 'react-native';
import Modal from 'react-native-modal'
import { COLORS, Hp, Wp } from '../../constants/theme'
import { Danger } from 'iconsax-react-native';
import ButtonFill from '../Button/ButtonFill';

const ApprovalModal = ({ title, toggleModal, isModalVisible, onDone, btn, icon }) => {
    return (
        <View>
            <StatusBar hidden={isModalVisible} />
            <Modal isVisible={isModalVisible} statusBarTranslucent={true} animationIn={'fadeInUp'} animationOut={'fadeOutDown'} animationInTiming={500} animationOutTiming={500} backdropOpacity={0.3} deviceWidth={Wp(100)} className="flex-1">
                <View className="rounded-3xl self-center p-4 ios:p-5 py-8  justify-center bg-white space-y-3 ios:space-y-4" style={{ width: Wp(90) }} >
                    <View className='justify-center items-center' >
                        {icon ? icon : <Danger size={Hp(8)} color={COLORS.primary} variant='Bulk' />}
                    </View>
                    <Text className="text-center font-lexSemi text-black  p-2" style={{ fontSize: Hp(2) }}>{title}</Text>
                    <View className="">
                        <ButtonFill viewStyle="mb-0" title={btn} onPress={onDone} iosStyle={false} />
                    </View>
                </View>

            </Modal>
        </View>
    )
}

export default ApprovalModal
