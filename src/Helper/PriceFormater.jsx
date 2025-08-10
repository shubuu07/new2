const PriceFormater = ({ price, digit }) => {
    return Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: digit || 0,
    }).format(price / 1)
}

export default PriceFormater


export const formatPhoneNumber = (phone) => {
    if (!phone) return "";
    let cleaned = phone.replace(/\D/g, "");
    if (cleaned?.startsWith("0")) {
        cleaned = cleaned?.substring(1);
    }
    if (cleaned?.length === 10) {
        return cleaned;
    } else {
        console.error("❌ Invalid phone number:", phone);
        return "";
    }
};

export const extractPhotoUrls = (photos) => {
    if (!photos || photos?.length === 0) return [];

    return photos?.slice(0, 5)?.map(photo =>
        `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${photo.photo_reference}&key=${process.env.GOOGLE_API_KEY}`
    );
};


export const formatTime = (time) => time ? `${time.slice(0, 2)}:${time.slice(2)}` : "";

export const extractAddress = (components) => {
    let pincode = "", state = "", city = "";
    components?.forEach(c => {
        if (c.types.includes("postal_code")) pincode = c.long_name;
        else if (c.types.includes("administrative_area_level_1")) state = c.long_name;
        else if (c.types.includes("locality") || "") city = c.long_name;
    });
    return [pincode, state, city];
};
