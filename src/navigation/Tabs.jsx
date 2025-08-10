import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Platform, TouchableOpacity } from 'react-native';
import { COLORS, normalizeHeight, normalizeModerately, normalizeWidth } from '../constants/theme';
import { RFValue } from 'react-native-responsive-fontsize';
import {
    CameraVideoIcon,
    DashboardSquare01Icon,
    FlimSlateIcon,
    JudgeIcon,
    ShoppingBag02Icon,
    UserIcon,
} from 'hugeicons-react-native';
import CustomText from '../Helper/CustomText';
import { useState, useCallback, useMemo } from 'react';
import ProfileScreen from '../screens/Main/ProfileTab/ProfileScreen';
import JobScreen from '../screens/Main/JobTab/JobScreen';
import ActorsScreen from '../screens/Main/ModesTab/ActorsScreen';
import CastingScreen from '../screens/Main/ModesTab/CastingScreen';
import ProductionScreen from '../screens/Main/ModesTab/ProductionScreen';

const Tab = createBottomTabNavigator();

const Tabbar = () => {
    const [toggle, setToggle] = useState(false);
    const [activeCard, setActiveCard] = useState(1);

    // ---------------- Tab Bar Options ----------------
    const tabBarOptions = {
        headerShown: false,
        tabBarHideOnKeyboard: true,
        lazy: true,
        safeAreaInsets: { bottom: 0, top: 0 },
        unmountOnBlur: true,
        tabBarStyle: {
            height: normalizeHeight(Platform.OS === 'android' ? 58 : 70),
            paddingBottom: normalizeHeight(Platform.OS === 'android' ? 10 : 24),
            paddingHorizontal: normalizeWidth(13),
            backgroundColor: "#fff",
            paddingTop: normalizeHeight(6),
            borderTopWidth: 0.3,
            borderTopColor: COLORS.white,
            shadowColor: "#444",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 15,
        },
    };

    const openBottomSheet = useCallback(() => {
        setToggle(prev => !prev);
    }, []);

    const handleTabPress = useCallback((routeName) => {
        if (routeName === 'Modes') {
            setToggle(true);
        } else {
            setToggle(false);
        }
    }, []);

    const ModesTab = () => {
        switch (activeCard) {
            case 1:
                return <ActorsScreen />;
            case 2:
                return <CastingScreen />;
            case 3:
                return <ProductionScreen />;
            default:
                return <ActorsScreen />;
        }
    };

    useMemo(() => {
        if (toggle) {
            setTimeout(() => {
                openBottomSheet();
            }, 3000);
        }
    }, [toggle]);

    return (
        <>
            {toggle && (
                <View className='absolute w-full flex-row justify-between items-center p-3 px-4 z-10 bg-white space-x-3 border-b border-slate-100'
                    style={{ bottom: normalizeHeight(Platform.OS === 'android' ? 58 : 70) }}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        className={`flex-1 border rounded-lg p-3.5 items-center justify-center space-y-1.5 ${activeCard === 1 ? 'bg-primary border-primary/40' : 'bg-primary/5 border-primary/40'
                            }`}
                        onPress={() => setActiveCard(1)}>
                        <View>
                            <JudgeIcon size={RFValue(20)} color={activeCard === 1 ? 'white' : COLORS.primary} />
                        </View>
                        <CustomText className={`${activeCard === 1 ? 'text-white' : 'text-slate-500'} font-lexMed`} variant={"h7"}>
                            Actors
                        </CustomText>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        className={`flex-1 border rounded-lg p-3.5 items-center justify-center space-y-1.5 ${activeCard === 2 ? 'bg-primary border-primary/40' : 'bg-primary/5 border-primary/40'
                            }`}
                        onPress={() => setActiveCard(2)}>
                        <View>
                            <CameraVideoIcon size={RFValue(20)} color={activeCard === 2 ? 'white' : COLORS.primary} />
                        </View>
                        <CustomText className={`${activeCard === 2 ? 'text-white' : 'text-slate-500'} font-lexMed`} variant={"h7"}>
                            Casting
                        </CustomText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        className={`flex-1 border rounded-lg p-3.5 items-center justify-center space-y-1.5 ${activeCard === 3 ? 'bg-primary border-primary/40' : 'bg-primary/5 border-primary/40'
                            }`}
                        onPress={() => setActiveCard(3)}>
                        <View>
                            <FlimSlateIcon size={RFValue(20)} color={activeCard === 3 ? 'white' : COLORS.primary} />
                        </View>
                        <CustomText className={`${activeCard === 3 ? 'text-white' : 'text-slate-500'} font-lexMed`} variant={"h7"}>
                            Production
                        </CustomText>
                    </TouchableOpacity>
                </View>
            )}
            <Tab.Navigator screenOptions={tabBarOptions}>
                <Tab.Screen
                    name={"Modes"}
                    component={ModesTab}
                    listeners={{
                        tabPress: () => handleTabPress('Modes'),
                    }}
                    options={{
                        headerShown: false,
                        tabBarIcon: ({ focused }) => (
                            <View>
                                <DashboardSquare01Icon size={RFValue(21.50)} color={focused ? COLORS.primary : COLORS.slateGray500} />
                            </View>
                        ),
                        tabBarLabel: ({ focused }) => (
                            <CustomText className={focused ? "font-lexSemi tracking-tight capitalize text-primary" : "font-lexSemi tracking-tight capitalize  text-slate-500"} fontSize={9} style={{ paddingTop: Platform.OS === 'android' ? normalizeModerately(0) : normalizeModerately(4) }}>
                                Modes
                            </CustomText>
                        )
                    }}
                />

                {/* Other tabs */}
                <Tab.Screen
                    name="Jobs"
                    component={JobScreen}
                    options={{
                        headerShown: false,
                        tabBarIcon: ({ focused }) => (
                            <View >
                                <ShoppingBag02Icon size={RFValue(21.50)} color={focused ? COLORS.primary : COLORS.slateGray500} />
                            </View>
                        ),
                        tabBarLabel: ({ focused }) => (
                            <CustomText className={focused ? "font-lexSemi tracking-tight capitalize text-primary" : "font-lexSemi tracking-tight capitalize  text-slate-500"} fontSize={9} style={{ paddingTop: Platform.OS === 'android' ? normalizeModerately(0) : normalizeModerately(4) }}>
                                Jobs
                            </CustomText>
                        )
                    }}
                />
                <Tab.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{
                        headerShown: false,
                        tabBarIcon: ({ focused }) => (
                            <View >
                                <UserIcon size={RFValue(21.50)} color={focused ? COLORS.primary : COLORS.slateGray500} />
                            </View>
                        ),
                        tabBarLabel: ({ focused }) => (
                            <CustomText className={focused ? "font-lexSemi tracking-tight capitalize text-primary" : "font-lexSemi tracking-tight capitalize  text-slate-500"} fontSize={9} style={{ paddingTop: Platform.OS === 'android' ? normalizeModerately(0) : normalizeModerately(4) }}>
                                Profile
                            </CustomText>
                        )
                    }}
                />
            </Tab.Navigator>
        </>
    );
};

export default Tabbar;
