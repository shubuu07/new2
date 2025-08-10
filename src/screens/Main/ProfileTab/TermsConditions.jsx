import { View, Platform } from 'react-native';
import React, { useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../../components/Header/Header'
import { WebView } from 'react-native-webview';
import { useFocusEffect } from '@react-navigation/native';
import { goBack } from '../../../utils/customAxios/RootNavigation';
const staticUrl = 'https://www.hamax.in/privacy-policy';


const TermsConditions = () => {
    const webViewRef = useRef();
    const [url, setUrl] = useState(staticUrl);

    useFocusEffect(
        React.useCallback(() => {
            setUrl(staticUrl);
            return () => {
                setUrl(undefined);
            };
        }, [url]),
    );

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className='flex-1 bg-slate1' >
                <Header name="Privacy Policy" shadow={true} onBackPress={() => goBack()} />
                <WebView
                    originWhitelist={['*']}
                    startInLoadingState={true}
                    ref={webViewRef}
                    style={{ marginTop: Platform.OS === 'android' ? 0 : 0 }}
                    source={{ uri: staticUrl }}
                />
            </View>
        </SafeAreaView>
    )
}

export default TermsConditions
