import { Provider } from 'react-redux';
import persistStore from "redux-persist/es/persistStore";
import { PersistGate } from "redux-persist/integration/react";
import { store } from './src/redux/store';
import Navigation from './src/navigation/Navigation'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { LogBox, StatusBar } from 'react-native';
import { injectStore } from './src/utils/customAxios';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import GlobalSnackbar from './src/components/ErrorComponents/GlobalSnackbar';
let persistor = persistStore(store);

const App = () => {
    injectStore(store);
    LogBox.ignoreLogs(['VirtualizedLists should never be nested inside plain ScrollViews with the same orientation because it can break windowing and other functionality - use another VirtualizedList-backed container instead.'])

    return (
        <SafeAreaProvider>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <PaperProvider>
                    <Provider store={store}>
                        <PersistGate persistor={persistor}>
                            <StatusBar barStyle="dark-content" backgroundColor="white" />
                            <Navigation />
                            <GlobalSnackbar />
                        </PersistGate>
                    </Provider>
                </PaperProvider>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    )
}

export default App
