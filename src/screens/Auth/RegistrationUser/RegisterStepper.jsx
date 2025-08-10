import { FlatList, Platform, RefreshControl, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../../components/Header/Header'
import CustomText from '../../../Helper/CustomText';
import React, { useEffect, useMemo, useState } from 'react';
import * as Animatable from 'react-native-animatable';
import { Image } from 'react-native';
import { COLORS, normalizeHeight } from '../../../constants/theme';
import icons from '../../../constants/icons';
import FastImage from 'react-native-fast-image';
import { useDispatch, useSelector } from 'react-redux';
import { showSnackbar } from '../../../components/ErrorComponents/TextError';
import { setLoggedUserDetails, setRegisterFormDetails, setUserDetails } from '../../../redux/slice/userSlice';
import { getProfileDetails, paymentOrderId } from '../../../utils/api';
import { resetAndNavigate } from '../../../utils/customAxios/RootNavigation';
import {
    CFPaymentGatewayService,
    CFErrorResponse,
} from 'react-native-cashfree-pg-sdk';
import {
    CFEnvironment,
    CFSession,
} from 'cashfree-pg-api-contract';
import config from '../../../utils/env';

const RegisterStepper = () => {
    const trackOrderStatus = useMemo(() => [
        { id: 0, title: "Registration Complete", sub_title: "Your account has been successfully created." },
        { id: 1, title: "Payment for subscription", sub_title: "Pay Subscription fees for the next 12 months of service." },
        { id: 2, title: "Verification pending", sub_title: "Upload documents for identity verification." },
    ], []);


    const loginDetails = useSelector((state) => state.user.loggedUserDetails);
    const formFillCheck = useSelector((state) => state.user.registerFormDetails);
    const [isEditNew, setIsEditNew] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const dispatch = useDispatch();

    const getInitialActiveStep = () => {
        if (loginDetails?.role === "castingTeam") {
            return 2;
        }
        if (loginDetails?.paymentStatus === "success") {
            return 2;
        }
        if (loginDetails?.isVerified) {
            return 3;
        }
        return 1;
    };

    const [activeStep, setActiveStep] = useState(getInitialActiveStep());

    const initiatePayment = async () => {
        if (formFillCheck?.reApply) {
            try {
                setIsLoading(true);
                const payload = {
                    ...formFillCheck
                };
                await paymentOrderId(loginDetails?._id, payload);
                setActiveStep(2);
                getProfileDetailsApi();
                showSnackbar("Registration completed successfully");
            } catch (error) {
                showSnackbar(error?.message || "Registration process failed");
                console.log("Registration error:", error);
            } finally {
                setIsLoading(false);
            }
            return;
        }

        if (loginDetails?.paymentStatus == "unpaid") {
            const payload = {
                ...formFillCheck,
                order_amount: "199",
                order_currency: "INR",
                customer_id: loginDetails?._id,
                customer_name: formFillCheck?.fullName,
                customer_email: loginDetails?.email,
                customer_phone: loginDetails?.phoneNumber
            };

            try {
                setIsLoading(true);
                const orderResponse = await paymentOrderId(loginDetails?._id, payload);
                console.log("orderResponse", orderResponse)
                if (orderResponse?.orderDetails?.payment_session_id) {
                    const session = new CFSession(orderResponse?.orderDetails?.payment_session_id, orderResponse?.orderDetails?.order_id, config?.Production ? CFEnvironment.PRODUCTION : CFEnvironment.SANDBOX
                    );

                    CFPaymentGatewayService.doWebPayment(session).catch((error) => {
                        setIsEditNew(true);
                        console.error("Payment error:", error);
                        showSnackbar("Payment process was interrupted");
                    });
                } else {
                    setIsEditNew(true);
                    showSnackbar(orderResponse.message || "Payment initiation failed");
                }
            } catch (error) {
                showSnackbar(error?.message || "Payment initiation failed");
                console.log("Payment error:", error);
            } finally {
                setIsLoading(false);
            }
        }
    };

    const castingTeamForm = async () => {
        try {
            setIsLoading(true);
            const payload = {
                ...formFillCheck,
                order_amount: "0",
                order_currency: "INR",
                paymentStatus: "success",
                customer_id: loginDetails?._id,
                customer_name: formFillCheck?.fullName,
                customer_email: loginDetails?.email,
                customer_phone: loginDetails?.phoneNumber
            };

            await paymentOrderId(loginDetails?._id, payload).then((res) => {
                if (res) {
                    setActiveStep(2);
                    getProfileDetailsApi();
                    showSnackbar("Registration completed successfully");
                }
            });
        } catch (error) {
            showSnackbar(error?.message || "Registration process failed");
            console.log("Registration error:", error);
        } finally {
            setIsLoading(false);
        }
    }

    const getProfileDetailsApi = async () => {
        try {
            await getProfileDetails(loginDetails?._id).then((res) => {
                console.log("⚡️🤯 ~ RegisterStepper.jsx:151 ~ awaitgetProfileDetails ~ res:", res)
                if (res?.isVerified) {
                    setActiveStep((prevActiveStep) => prevActiveStep + 1);
                    dispatch(setLoggedUserDetails({}));
                    dispatch(setUserDetails({}));
                    dispatch(setRegisterFormDetails({}));
                    showSnackbar("Verified successfully");
                    resetAndNavigate('login');
                } else {
                    dispatch(setLoggedUserDetails(res));
                }
            });
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const editCallBack = () => {
        dispatch(setRegisterFormDetails({ ...formFillCheck, formFill: false, reApply: true }));
    };

    useEffect(() => {
        getProfileDetailsApi();
    }, []);

    useEffect(() => {
        CFPaymentGatewayService.setCallback({
            onVerify: (orderID) => {
                console.log('Payment verified for order:', orderID);
                if (orderID) {
                    setIsEditNew(false);
                    getProfileDetailsApi();
                    setActiveStep(prev => prev + 1);
                    showSnackbar("Registered successfully");
                }
            },
            onError: (error, orderID) => {
                console.error('Payment error:', error, 'for order:', orderID);
            },
        });

        return () => {
            CFPaymentGatewayService.removeCallback();
        };
    }, []);


    useEffect(() => {
        if ((loginDetails?.role === "castingTeam")) {
            castingTeamForm();
        }
        if (loginDetails?.reApply && loginDetails?.isRejected) {
            initiatePayment();
        }
    }, [activeStep, loginDetails?.reApply]);



    // ===================== Refresh Data =================
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            getProfileDetailsApi();
            if (Platform.OS === "android") {
                ToastAndroid.show("Refreshing...", ToastAndroid.SHORT);
            }
            setRefreshing(false);
        }, 1000);

    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className='flex-1 bg-slate1'>
                <Header name="Register Stepper" shadow={true} backBtn={true} />
                <View className='flex-1 p-4' >
                    <FlatList
                        refreshControl={
                            <RefreshControl title="Pull to refresh"
                                tintColor={COLORS.primary} colors={[COLORS.primary]} refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        data={trackOrderStatus}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(_, index) => index.toString()}
                        contentContainerStyle={{ paddingVertical: normalizeHeight(10) }}
                        renderItem={({ item, index }) => {
                            const completed = index < activeStep;
                            return (
                                <TrackingCard item={item} index={index} currentStep={activeStep} track_order_status={trackOrderStatus} completed={completed} isEditNew={isEditNew} activeStep={activeStep} isLoading={isLoading} initiatePayment={initiatePayment} editCallBack={editCallBack} />
                            )
                        }}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}


// ===================== Tracking Card =================

const TrackingCard = React.memo(({ item, index, currentStep, track_order_status, completed, isEditNew, activeStep, isLoading, initiatePayment, editCallBack }) => {
    const loginDetails = useSelector((state) => state.user.loggedUserDetails);

    return (
        <View className=''>
            <View className='flex-row items-center justify-between space-x-12' >
                <View className='flex-1 flex-row items-center space-x-2.5' >
                    <Image source={icons.checkCircle} style={{ height: normalizeHeight(35), width: normalizeHeight(35) }} resizeMode='contain' tintColor={index <= currentStep ? '#256fef' : '#cbd5e1'} />
                    <View className='ios:space-y-0.5' >
                        <CustomText numberOfLines={2} className="text-black font-lexMed" variant={"h6"}>{item.title == "Registration Complete" && loginDetails?.isRejected ? "Your application has been rejected" : item.title}</CustomText>
                        <CustomText numberOfLines={3} className="text-slate-500 font-lex" fontSize={9}>{item.sub_title == "Your account has been successfully created." && loginDetails?.isRejected ? loginDetails.rejectionReason : item.sub_title}</CustomText>
                    </View>
                </View>
                <View className="">
                    {completed ? (
                        <>
                            {(index === 0 && loginDetails.isRejected && loginDetails?.paymentStatus === "success") || isEditNew ? (
                                <TouchableOpacity activeOpacity={0.8} onPress={editCallBack} className="py-3.5 px-3 bg-primary rounded-lg " >
                                    <CustomText className="text-white font-lexSemi" variant={"h6"}>Edit</CustomText>
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity disabled activeOpacity={0.8} className="py-3.5 px-3 bg-primary rounded-lg " >
                                    <CustomText className="text-white font-lexSemi" variant={"h6"}>Completed</CustomText>
                                </TouchableOpacity>
                            )}
                        </>
                    ) : index === 1 && activeStep === 1 && loginDetails?.paymentStatus === "unpaid" && loginDetails?.role !== "castingTeam" ? (
                        <TouchableOpacity activeOpacity={0.8} onPress={initiatePayment} className="py-3.5 px-3 bg-primary rounded-lg" >
                            <CustomText className="text-white font-lexSemi" variant={"h6"}>{isLoading ? 'Processing...' : 'Proceed Payment'}</CustomText>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity activeOpacity={0.8} disabled className="py-3.5 px-5 bg-slate-400 rounded-lg " >
                            <CustomText className="text-white font-lexSemi" variant={"h6"}>Pending</CustomText>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
            <View className='' >
                {
                    index < track_order_status.length - 1 && <View className=' px-0.5 ' >
                        <View className='px-4 ios:px-5 overflow-hidden' >
                            {
                                index < currentStep && <Animatable.View animation="slideInDown" iterationCount={1} easing="ease-in-out"
                                    delay={index * 500}
                                    duration={1000} className='w-1  bg-primary -z-10 ' style={{ height: normalizeHeight(50) }} >
                                </Animatable.View>
                            }
                        </View>
                        {
                            index >= currentStep && <FastImage source={icons.dottedLine} style={{ height: normalizeHeight(50), width: normalizeHeight(30) }} resizeMode='contain' />
                        }
                    </View>

                }
            </View>
        </View>
    )
})
export default RegisterStepper
