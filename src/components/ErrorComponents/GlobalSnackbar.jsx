import { Snackbar } from 'react-native-paper';
import { useState } from 'react';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomText from '../../Helper/CustomText';
import { normalizeHeight } from '../../constants/theme';

let snackbarTrigger;

const GlobalSnackbar = () => {
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState('');

    snackbarTrigger = (msg) => {
        setMessage(msg);
        setVisible(true);
    };

    const { bottom } = useSafeAreaInsets();

    return (
        <Snackbar
            visible={visible}
            style={{ backgroundColor: "#000", borderRadius: 9, paddingVertical: Platform.OS === 'ios' ? 5 : 3, borderCurve: "continuous", marginBottom: Platform.OS === 'ios' ? normalizeHeight(5) : bottom + normalizeHeight(8), shadowColor: '#666', zIndex: 10000000000000 }}
            duration={2000}
            onDismiss={() => setVisible(false)}>
            <CustomText type="error" variant={"h6"} className="text-white font-lexMed capitalize" numberOfLines={2}>{message}</CustomText>
        </Snackbar>
    );
};

export const showSnackbar = (message) => {
    if (snackbarTrigger) {
        snackbarTrigger(message);
    } else {
        console.warn('Snackbar function is not initialized.');
    }
};

export default GlobalSnackbar;
