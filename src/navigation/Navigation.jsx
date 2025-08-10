import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from '../screens/Auth/Splash/SplashScreen';
import { navigationRef } from "../utils/customAxios/RootNavigation";
import WelcomeScreen from "../screens/Auth/Welcome/WelcomeScreen";
import RegistrationUser from "../screens/Auth/RegistrationUser/RegistrationUser";
import LoginScreen from "../screens/Auth/Login/LoginScreen";
import { ForgotPasswordScreen } from "../screens/Auth/ForgotPassword/ForgotPasswordScreen";
import Tabbar from "./Tabs";
import RegisterScreen from "../screens/Auth/RegistrationUser/RegisterScreen";
import KnowSemiViewPage from "../screens/Main/ModesTab/KnowSemiViewPage";
import ActorDetailsPage from "../screens/Main/ModesTab/ActorDetailsPage";
import AgeActorsViewPage from "../screens/Main/ModesTab/AgeActorsViewPage";
import ProductionViewPage from "../screens/Main/ModesTab/ProductionViewPage";
import CastingDetailsPage from "../screens/Main/ModesTab/CastingDetailsPage";
import PrivacyPolicy from "../screens/Main/ProfileTab/PrivacyPolicy";
import HelpCenter from "../screens/Main/ProfileTab/HelpCenter";
import TermsConditions from "../screens/Main/ProfileTab/TermsConditions";
import GlobalSearchScreen from "../screens/Main/ModesTab/GlobalSearchScreen";
import DubbingViewScreen from "../screens/Main/ModesTab/DubbingViewScreen";

const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        border: "transparent",
        color: 'black'
    },
};

const Stack = createNativeStackNavigator();
const Navigation = () => {

    return (
        <NavigationContainer theme={theme} ref={navigationRef}>
            <Stack.Navigator screenOptions={{
                headerShown: false,
                animationEnabled: true,
                animation: 'slide_from_right',
            }} initialRouteName="splash">

                {/* ================ Auth Screens ================= */}

                <Stack.Screen name="splash" component={SplashScreen} />
                <Stack.Screen name="welcome" component={WelcomeScreen} options={{ gestureEnabled: false, animation: 'fade' }} />
                <Stack.Screen name="register" component={RegisterScreen} options={{ gestureEnabled: false }} />
                <Stack.Screen name="login" component={LoginScreen} options={{ gestureEnabled: false }} />
                <Stack.Screen name="registration" component={RegistrationUser} />
                <Stack.Screen name="forgotpassword" component={ForgotPasswordScreen} />
                <Stack.Screen name="globalSearch" component={GlobalSearchScreen} />

                {/* ==================== Home Screens ================= */}

                <Stack.Screen name="tabs" component={Tabbar} options={{ gestureEnabled: false, animation: 'fade' }} />

                <Stack.Screen name="knowSemiView" component={KnowSemiViewPage} />
                <Stack.Screen name="dubbingView" component={DubbingViewScreen} />
                <Stack.Screen name="castingView" component={CastingDetailsPage} />
                <Stack.Screen name="productionView" component={ProductionViewPage} />
                <Stack.Screen name="ageActorsView" component={AgeActorsViewPage} />
                <Stack.Screen name="actorDetails" component={ActorDetailsPage} />

                {/* <Stack.Screen name="editProfile" component={EditProfile} /> */}
                <Stack.Screen name="privacyPolicy" component={PrivacyPolicy} />
                <Stack.Screen name="helpCenter" component={HelpCenter} />
                <Stack.Screen name="termsConditions" component={TermsConditions} />

            </Stack.Navigator>
        </NavigationContainer >
    );
};

export default Navigation
