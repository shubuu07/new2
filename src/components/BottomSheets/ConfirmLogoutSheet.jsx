import { View, Platform } from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import { normalizeHeight } from "../../constants/theme";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { setUserDetails } from "../../redux/slice/userSlice";
import { setToken } from "../../redux/slice/authSlice";
import ButtonFill from "../Button/ButtonFill";
import Storage from "../../redux/storage";
import CustomText from "../../Helper/CustomText";

const ConfirmLogoutSheet = ({ refRBSheet }) => {
    const navigation = useNavigation()
    const dispatch = useDispatch()

    // ===================== Logout Handler =================
    const onLogout = async () => {
        try {
            if (refRBSheet?.current) {
                refRBSheet?.current?.close();
            }
            dispatch(setUserDetails({}));
            Storage.multiRemove(['@storage_refresh', '@storage_Key', '@isverified_byadmin']);
            const authSlicePayload = {
                refreshToken: undefined,
                accessToken: undefined,
                isLogged: false,
            };
            dispatch(setToken(authSlicePayload));
            if (Platform.OS === "android") {
                await navigation.replace('login');
            } else {
                navigation.navigate('login');
            }
        } catch (error) {
            console.error("Error during logout process:", error);
        }
    };


    return (
        <RBSheet
            ref={refRBSheet}
            closeOnDragDown={true}
            closeOnPressMask={true}
            animationType="fade"
            openDuration={350}
            closeDuration={100}
            closeOnPressBack={true}
            customStyles={{
                container: {
                    height: normalizeHeight(200),
                    backgroundColor: '#fff',
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                },
                wrapper: {
                    backgroundColor: "rgba(0,0,0,0.3)"

                },
                draggableIcon: {
                    width: "15%",
                    borderRadius: 100,
                    backgroundColor: "#e2e8f0"
                }
            }}
        >
            <View className='flex-1 ' >
                <View className='flex-row items-center justify-center bg-white px-3 py-4 ios:py-5 border-b border-slate-200' style={{ shadowColor: '#bbb', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 5, elevation: 10 }}>
                    <CustomText className="text-black text-center font-lexSemi" variant={"h4"}>Logout</CustomText>
                </View>
                <View className='p-3 bg-white flex-1 justify-center items-center' >
                    <CustomText className="text-black text-center font-lex" variant={"h5"}> Are you sure you want to logout? </CustomText>
                </View>
                <View className='bg-white p-3 w-full flex-row items-center space-x-2 px-5' >
                    <ButtonFill viewStyle="flex-1 bg-slate-400 mr-1" title="Cancel" onPress={() => refRBSheet?.current?.close()} />
                    <ButtonFill viewStyle="flex-1 ml-1" title="Yes, Logout" onPress={onLogout} />
                </View>
            </View>
        </RBSheet>
    );
}

export default ConfirmLogoutSheet
