import axios from "axios";
import moment from "moment";
import { Linking } from "react-native";


export const getTravelTime = async (origin, destination) => {
    const apiKey = process.env.GOOGLE_API_KEY;
    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&mode=driving&optimize=true&key=${apiKey}`;
    try {
        const res = await axios.get(url);
        if (res.status !== 200) {
            console.error("Error fetching directions");
            return;
        }
        const datas = res?.data?.routes[0]?.legs[0];
        return {
            distance: datas?.distance?.text,
            duration: datas?.duration?.text,
        };
    } catch (error) {
        console.error(error);
    }
};



export const openMaps = (latitude, longitude) => {
    const url = `https://www.google.com/maps/dir/?api=1&&destination=${latitude
        ? parseFloat(latitude)
        : 13.0068027
        },${longitude
            ? parseFloat(longitude)
            : 77.5820948
        }&travelmode=driving`;
    Linking.openURL(url);
};


export const onPressMobileNumberClick = (number) => {
    const phoneNumber = `tel:${number}`;
    Linking.openURL(phoneNumber).catch(err => console.error('Failed to open URL: ', err));
};

export const fetchDistance = async (startPoint, endPoint) => {
    try {
        const locationData = await getTravelTime(startPoint, endPoint);
        return parseFloat(locationData?.distance)
    } catch (error) {
        console.log(error)
        return 0
    }
}




// ===================== Custom validation function for a 6-digit PIN code ================
export const validatePIN = (pincode) => {
    return /^[1-9]\d{5}$/.test(pincode) && !/^(\d)\1{5}$/.test(pincode) && pincode >= 110001 && pincode <= 999999
        ? true
        : 'Invalid Pincode';
};


//============================ Custom validation function for a 10-digit US phone number ==============================
export const validatePhoneNumber = (value) => {
    const isValid = /^(\+91)?[6-9][0-9]{9}$/.test(value);
    if (!isValid) {
        return "Phone Number must be 10-digit";
    }
    return true;
};


// ==================== Custom validation function for email ========================
// export const validateEmail = (value) => {
//     // const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;
//     const emailPattern = /^[A-Z0-9._%+-]+@(gmail|yahoo|outlook|hotmail|rediffmail)\.[A-Z]{2,4}(\.[A-Z]{2,4})?$/i;
//     if (emailPattern.test(value)) {
//         return true;
//     }
//     return 'Invalid email address';
// };

export const fetchValidTLDs = async () => {
    const response = await fetch("https://data.iana.org/TLD/tlds-alpha-by-domain.txt");
    const data = await response.text();
    return data.split("\n").slice(1).map(tld => tld.toLowerCase());
};

export const validateEmail = async (value) => {
    const validTLDs = await fetchValidTLDs();

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(?<tld>[a-zA-Z]{2,63})$/;
    const match = value.match(emailPattern);

    if (!match) return 'Invalid email format';

    const extractedTLD = match.groups.tld.toLowerCase();
    return validTLDs.includes(extractedTLD) ? true : `Invalid email TLD: .${extractedTLD}`;
};

// ==================== Custom validation function for GST ========================
export const validateGST = (value) => {
    // GST pattern for India
    const gstPattern = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;

    if (gstPattern.test(value)) {
        return true;
    }

    return 'Invalid GST number*';
};

export const validateCommision = (value) => {
    if (isNaN(value) || value.toString().length > 2) {
        return "Please enter a number with maximum 2 digits";
    }
    return true;
};


export const validatePANCard = (value) => {
    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

    if (panPattern.test(value)) {
        return true;
    }

    return 'Invalid PAN number*';
};

export const validateAadharCard = (value) => {
    const aadharPattern = /^(?:\d{4}\s?\d{4}\s?\d{4}|^\d{12})$/;

    if (aadharPattern.test(value)) {
        return true;
    }
    return 'Invalid AadharCard number*';
};

export const validateIFSC = (value) => {
    const IFSCPattern = /^[A-Z]{4}0[A-Z0-9]{6}$/;

    if (IFSCPattern.test(value)) {
        return true;
    }
    return 'Invalid ISFC code*';
};

export const validateAccountNo = (value) => {
    const AccountPattern = /^\d{9,18}$/;

    if (AccountPattern.test(value)) {
        return true;
    }
    return 'Invalid Account Number*';
};

export const validatePassword = (value) => {
    const oldPattern = /^\d{6}$/; // Old: exactly 6 digits
    const newPattern = /^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[^a-zA-Z0-9]).{8,}$/; // New: 8+ characters, with number, letter, special char

    if (oldPattern.test(value) || newPattern.test(value)) {
        return true;
    }

    return 'Password must be either 6 digits (old format) or 8+ characters including a number, a letter, and a special character (new format)';
};




export const validateLatitude = (value) => {
    const isValid = /^-?([0-8]?[0-9](\.\d+)?|90(\.0+)?)$/.test(value);
    if (!isValid) {
        return "Latitude must be between -90 and 90";
    }
    return true;
};


export const validateLongitude = (value) => {
    const isValid = /^-?(1?[0-7]?[0-9](\.\d+)?|180(\.0+)?)$/.test(value);
    if (!isValid) {
        return "Longitude must be between -180 and 180";
    }
    return true;
};


// ===================== Bank Details Validation =================
export const validateBankName = (bankName) => {
    return /^[a-zA-Z\s]+$/.test(bankName.trim()) ? true : 'Invalid bank name*';
};


export const validateAlphabets = (value) => {
    const AlphabetsPattern = /^[A-Za-z ]+$/i;

    if (AlphabetsPattern.test(value)) {
        return true;
    }
    return 'Should Contain Alphabets Only*';
};

export const generateTimeSlots = () => {
    return Array.from({ length: 48 }, (_, i) => {
        const time = moment().startOf("day").add(i * 30, "minutes");
        return { label: time.format("hh:mm A"), value: time.format("hh:mm A") };
    });
};
