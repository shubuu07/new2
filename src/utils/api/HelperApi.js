import { CaretRight, Power } from "phosphor-react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { CustomerService01Icon, PolicyIcon, Settings02Icon, UserAccountIcon } from "hugeicons-react-native";
import { ShieldSecurity } from "iconsax-react-native";

export const userProfileTabs = [
    {
        id: 1,
        leftIcon: <UserAccountIcon size={RFValue(18)} className="text-black" />,
        tabTitle: 'Edit Profile',
        rightIcon: <CaretRight size={RFValue(16)} className="text-slate-300" weight='bold' />,
        onPress: "basicDetails"
    },
    {
        id: 2,
        leftIcon: <PolicyIcon size={RFValue(18)} className="text-black" />,
        tabTitle: 'Privacy Policy',
        rightIcon: <CaretRight size={RFValue(16)} className="text-slate-300" weight='bold' />,
        onPress: "privacyPolicy"
    },
    {
        id: 3,
        leftIcon: <ShieldSecurity size={RFValue(18)} className="text-black" />,
        tabTitle: 'Terms & Conditions',
        rightIcon: <CaretRight size={RFValue(16)} className="text-slate-300" weight='bold' />,
        onPress: "termsConditions"
    },
    {
        id: 4,
        leftIcon: <CustomerService01Icon size={RFValue(18)} className="text-black" />,
        tabTitle: 'Customer Support',
        rightIcon: <CaretRight size={RFValue(16)} className="text-slate-300" weight='bold' />,
        onPress: "helpCenter"
    },
    // {
    //     id: 5,
    //     leftIcon: <Settings02Icon size={RFValue(18)} className="text-black" />,
    //     tabTitle: 'Settings',
    //     rightIcon: <CaretRight size={RFValue(16)} className="text-slate-300" weight='bold' />,
    //     onPress: "settings"
    // },
    {
        id: 6,
        leftIcon: <Power size={RFValue(18)} className="text-red-500" weight="regular" />,
        tabTitle: 'Log Out',
        rightIcon: <CaretRight size={RFValue(16)} className="text-slate-300" weight='bold' />,
        onPress: "logout"
    },
]
