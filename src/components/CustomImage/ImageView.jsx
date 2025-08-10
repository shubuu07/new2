import { View, TouchableOpacity, Dimensions } from 'react-native';
import ImageViewer from 'react-native-image-zoom-viewer';
import FastImage from "react-native-fast-image";
import Modal from 'react-native-modal';
import { createImageProgress } from 'react-native-image-progress';
import { COLORS } from '../../constants/theme';
import CenterLoader from '../Loaders/CenterLoader';
import { Add } from 'iconsax-react-native';
import { RFValue } from 'react-native-responsive-fontsize';

const ImageProgress = createImageProgress(FastImage);

const ImageView = ({ image, visible, setVisible, currentIndex }) => {
    const closeModal = () => {
        setVisible(false);
    };

    const renderImage = (props) => <ImageProgress {...props} />;

    return (
        <Modal
            onBackButtonPress={closeModal}
            onBackdropPress={closeModal}
            isVisible={visible}
            animationIn={'fadeInUp'}
            animationOut={'fadeOutDown'}
            animationInTiming={500}
            animationOutTiming={500}
            backdropOpacity={0.3}
            deviceWidth={Dimensions.get('window').width}
            deviceHeight={Dimensions.get('window').height}
            className="m-0 flex-1">
            <TouchableOpacity onPress={closeModal} activeOpacity={.8} className=' bg-slate1 rounded-full self-center absolute top-24 right-8 z-50' >
                <Add color={COLORS.primary} size={RFValue(35)} style={{ zIndex: 2, transform: [{ rotate: '45deg' }] }} />
            </TouchableOpacity>
            <View className="flex-1 w-full">
                <ImageViewer
                    style={{ width: "100%", height: "100%" }}
                    enablePreload
                    index={currentIndex}
                    imageUrls={image}
                    backgroundColor='#fff'
                    enableSwipeDown
                    onSwipeDown={closeModal}
                    renderImage={renderImage}
                    loadingRender={() => <CenterLoader text={true} bg={"bg-white"} />}
                />
            </View>
        </Modal>
    );
};

export default ImageView;
