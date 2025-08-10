import uaxios from 'axios';
import config from '../env';
import axios from '../customAxios';

// ==================== Upload to Cloudinary Api===================

const uriToBlob = (uri) => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.onload = function () {
            resolve(xhr.response);
        };
        xhr.onerror = function () {
            reject(new Error('Failed to load file'));
        };
        xhr.responseType = 'blob';
        xhr.open('GET', uri, true);
        xhr.send(null);
    });
};

export const uploadToCloudinary = async (file) => {
    if (!file) {
        throw new Error('No file provided');
    }

    const cloudName = 'hamax';
    const apiKey = '567326273964993';
    const uploadPreset = 'ml_default';

    try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);
        formData.append('api_key', apiKey);

        if (config?.Production) {
            formData.append('folder', 'prod_uploads');
        } else {
            formData.append('folder', 'dev_uploads');
        }

        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
            {
                method: 'POST',
                body: formData,
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Upload failed');
        }

        const data = await response.json();
        return data.secure_url;
    } catch (err) {
        console.error('Upload failed:', err);
        throw err;
    }
};



export const registerUser = async (data) => {
    const url = `${config.API_URL}user/add-user`;
    try {
        const response = await uaxios.post(url, data)
        return response.data
    }
    catch (err) {
        console.log("==========error in Register User api file", err);
        return err?.response?.data
    }
};

export const loginUser = async data => {
    const LoginURL = `${config.API_URL}user/login`;
    try {
        const loginResponse = await uaxios.post(LoginURL, data);
        return loginResponse?.data;
    } catch (error) {
        console.log("error api file======", error);
        return error?.response?.data

    }
};

export const getProfileDetails = async (id) => {
    try {
        const url = `${config.API_URL}user/user-details/${id}`
        const response = await uaxios.get(url)
        return response.data.data
    } catch (err) {
        console.log('error in get Profile Details api file', err)
        return err?.response?.data
    }
}

export const userContactUs = async (data) => {
    const url = `${config.API_URL}user/contact-us`;
    try {
        const response = await axios.post(url, data)
        return response.data
    }
    catch (err) {
        console.log("==========error in userContactUs api file", err);
        return err?.response?.data
    }
};

/* =============== Payment API ================= */

export const paymentOrderId = async (id, data) => {
    const url = `${config.API_URL}user/create-orderId/${id}`;
    try {
        const response = await axios.put(url, data)
        return response.data
    }
    catch (err) {
        console.log("⚡️🤯 ~ index.jsx:415 ~ paymentOrderId ~ err:", err)
        return err?.response?.data
    }
};


export const verifyPayment = async (id) => {
    const url = `${config.API_URL}payment/payment-status/${id}`;
    try {
        const response = await uaxios.get(url)
        return response.data
    }
    catch (err) {
        console.log("Api file error get Orders Details ===========>", err);
    }
};

// ========================== After Login User actors page apis ===================

export const getLatestLeadActors = async () => {
    try {
        const url = `${config.API_URL}user/latest-lead-actors`
        const response = await uaxios.get(url)
        return response.data.data
    } catch (err) {
        console.log('error in get Latest Lead Actors api file', err)
        return err?.response?.data
    }
}

export const getRandomActors = async () => {
    try {
        const url = `${config.API_URL}user/random-actors`
        const response = await uaxios.get(url)
        return response.data.data
    } catch (err) {
        console.log('error in get Random Actors api file', err)
        return err?.response?.data
    }
}
export const getFilterLeadActors = async (data, page) => {
    try {
        const url = `${config.API_URL}user/filtered-leadActors?age=${data?.age || ""}&role=${data?.role || ""}&gender=${data?.gender || ""}&page=${page || 1}`
        const response = await uaxios.get(url)
        return response?.data
    } catch (err) {
        console.log('error in get Filtered Lead Actors api file', err)
        return err?.response?.data
    }
}
export const getblacklistedActors = async (data, page) => {
    try {
        const url = `${config.API_URL}user/blacklisted-user?role=${data?.role || ""}&page=${page || 1}`
        const response = await uaxios.get(url)
        return response?.data
    } catch (err) {
        console.log('error in get Filtered Lead Actors api file', err)
        return err?.response?.data
    }
}


// ============================== casting page apis =========================


export const getLetestCasting = async () => {
    try {
        const url = `${config.API_URL}user/lastest-casting`
        const response = await uaxios.get(url)
        return response.data.data
    } catch (err) {
        console.log('error in get latest casting api file', err)
        return err?.response?.data
    }
}

export const getFilterCasting = async (role) => {
    try {
        const url = `${config.API_URL}user/filtered-casting?role=${role || ""}`
        const response = await uaxios.get(url)
        return response.data.data
    } catch (err) {
        console.log('error in get Filtered casting api file', err)
        return err?.response?.data
    }
}


// ============================== production page apis =========================


export const getLetestProduction = async () => {
    try {
        const url = `${config.API_URL}user/lastest-production`
        const response = await uaxios.get(url)
        return response.data.data
    } catch (err) {
        console.log('error in get latest production api file', err)
        return err?.response?.data
    }
}

export const getFilterProduction = async (data, page) => {
    try {
        const url = `${config.API_URL}user/production-pagination?subRole=${data?.subRole || ""}&page=${page || 1}`
        const response = await uaxios.get(url)
        return response.data
    } catch (err) {
        console.log('error in get Filtered production api file', err)
        return err?.response?.data
    }
}
export const getDubbingProductionActors = async (data, page) => {
    try {
        const url = `${config.API_URL}user/getdubbing-actors?gender=${data?.gender || ""}&page=${page || 1}`
        const response = await uaxios.get(url)
        return response.data
    } catch (err) {
        console.log('error in get Filtered production api file', err)
        return err?.response?.data
    }
}
export const getAllActors = async (data, page) => {
    const url = `${config.API_URL}user/actors-pagination?role=${data?.role || ""}&actorType=${data?.actorType || ""}&page=${page || 1}`;
    try {
        const response = await uaxios.get(url)
        return response?.data
    }
    catch (err) {
        console.log('error in get all Actors  api file', err)
        return err?.response?.data
    }
};

export const getAllCategoriesList = async (data, page) => {
    const url = `${config.API_URL}user/users-by-category?title=${data?.title || ""}&page=${page || 1}`;
    try {
        const response = await uaxios.get(url)
        return response?.data
    }
    catch (err) {
        console.log('error in get all Actors  api file', err)
        return err?.response?.data
    }
};


// ==================== get filtered actors api ====================
export const adminGetFilteredActors = async (data) => {
    try {
        const url = `${config.API_URL}admin/filtered-actors?role=${data?.role || ""}&email=${data?.email || ""}&page=${data?.p || 1}&limit=${data?.records || 10}`;
        const response = await uaxios.get(url)
        return response.data
    }
    catch (err) {
        console.log("==========error in adminGetFilteredActors api file", err);
        return err?.response?.data
    }
}

// ==================== get filtered casting api ====================
export const adminGetFilteredCasting = async (data) => {
    try {
        const url = `${config.API_URL}admin/filtered-casting-production?role=castingTeam&subRole=${data?.subRole || ""}&email=${data?.email || ""}&page=${data?.p || 1}&limit=${data?.records || 10}`;
        const response = await uaxios.get(url)
        return response.data
    }
    catch (err) {
        console.log("==========error in adminGetFilteredActors api file", err);
        return err?.response?.data
    }
}

// ==================== get filtered production api ====================
export const adminGetFilteredProduction = async (data) => {
    try {
        const url = `${config.API_URL}admin/filtered-casting-production?role=productionTeam&subRole=${data?.subRole || ""}&email=${data?.email || ""}&page=${data?.p || 1}&limit=${data?.records || 10}`;
        const response = await uaxios.get(url)
        return response.data
    }
    catch (err) {
        console.log("==========error in adminGetFilteredActors api file", err);
        return err?.response?.data
    }
}

export const adminTransactionPagination = async (data) => {
    const url = `${config.API_URL}admin/transaction-pagination?status=${data?.status}&email=${data?.email}&orderID=${data?.orderId}&page=${data?.page || 1}&limit=${data?.limit || 14}`;
    try {
        const response = await uaxios.get(url)
        return response.data
    }
    catch (err) {
        console.log("==========error in adminTransactionPagination api file", err);
        return err?.response?.data
    }
}

// ====================Get All User Api===================
export const getAllRejectedUser = async (data) => {
    try {
        const url = `${config.API_URL}admin/rejected-pagination?&role=${data?.role == 'castingDirector' || data?.role == 'castingAgency' ? 'castingTeam' : data?.role}&subRole=${data?.role == 'castingDirector' || data?.role == 'castingAgency' ? data?.role : ''}&email=${data?.email}&page=${data?.p}&limit=${data?.records}`;
        const response = await uaxios.get(url)
        return response.data
    }
    catch (err) {
        console.log(err);
        return err?.response?.data
    }
}


export const globalSearchFilter = async (data, page) => {
    try {
        const url = `${config.API_URL}user/search?fullname=${data?.search || ""}&role=${data?.role || ""}&page=${page || 1}`
        const response = await uaxios.get(url)
        return response.data
    } catch (err) {
        console.log('error in get Filtered production api file', err)
        return err?.response?.data
    }
}
