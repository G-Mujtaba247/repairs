import axios from 'axios';

const PREFIX = "/api/v1";
const BASE_URL = import.meta.env.VITE_SERVER_BASE_PATH || "http://localhost:5000";
const API_BASE = BASE_URL + PREFIX;

// Create axios instance with default config
const adminApiClient = axios.create({
    baseURL: API_BASE,
    timeout: 10000,
});

// Response interceptor for standardized error handling
adminApiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message || error.message || 'An error occurred';
        const code = error.response?.data?.code || 'UNKNOWN_ERROR';
        
        console.error(`API Error [${code}]:`, message);
        
        return Promise.reject({
            message,
            code,
            status: error.response?.status || 500,
            data: error.response?.data
        });
    }
);

// Webpage APIs
export const LIST_WEBPAGES = `${API_BASE}/webpages`;
export const CREATE_WEBPAGE = `${API_BASE}/webpages/create`;
export const UPDATE_WEBPAGE = `${API_BASE}/webpages/update`;
export const DELETE_WEBPAGE = `${API_BASE}/webpages/delete`;

// About Us APIs
export const ABOUTUS_DETAIL = `${API_BASE}/aboutus`;
export const CREATE_ABOUTUS = `${API_BASE}/aboutus/create`;
export const UPDATE_ABOUTUS = `${API_BASE}/aboutus/update`;

// Booking APIs
export const ALL_BOOKINGS = `${API_BASE}/bookings`;
export const CREATE_BOOKING = `${API_BASE}/bookings/create`;
export const UPDATE_BOOKING = `${API_BASE}/bookings/update`;
export const DELETE_BOOKING = `${API_BASE}/bookings/delete`;

// Contact Us APIs
export const CONTACTUS_DETAIL = `${API_BASE}/contactus`;
export const CREATE_CONTACTUS = `${API_BASE}/contactus/create`;
export const UPDATE_CONTACTUS = `${API_BASE}/contactus/update`;

// Repairers APIs
export const LIST_REPAIRERS = `${API_BASE}/repairers`;
export const CREATE_REPAIRER = `${API_BASE}/repairers/create`;
export const UPDATE_REPAIRER = `${API_BASE}/repairers/update`;
export const DELETE_REPAIRER = `${API_BASE}/repairers/delete`;

// Settings APIs
export const SETTINGS_DETAIL = `${API_BASE}/settings`;

// Helper functions
export const fetchData = async (url, options = {}) => {
    try {
        const response = await adminApiClient.get(url, options);
        return {
            status: true,
            data: response.data.data || response.data,
            message: response.data.message
        };
    } catch (error) {
        console.error('Fetch error:', error);
        return {
            status: false,
            message: error.message,
            error
        };
    }
};

export const postData = async (url, payload, options = {}) => {
    try {
        const response = await adminApiClient.post(url, payload, options);
        return {
            status: true,
            data: response.data.data || response.data,
            message: response.data.message
        };
    } catch (error) {
        console.error('Post error:', error);
        return {
            status: false,
            message: error.message,
            error
        };
    }
};

export const updateData = async (url, payload, options = {}) => {
    try {
        const response = await adminApiClient.patch(url, payload, options);
        return {
            status: true,
            data: response.data.data || response.data,
            message: response.data.message
        };
    } catch (error) {
        console.error('Update error:', error);
        return {
            status: false,
            message: error.message,
            error
        };
    }
};

export const deleteData = async (url, options = {}) => {
    try {
        const response = await adminApiClient.delete(url, options);
        return {
            status: true,
            data: response.data.data || response.data,
            message: response.data.message
        };
    } catch (error) {
        console.error('Delete error:', error);
        return {
            status: false,
            message: error.message,
            error
        };
    }
};

export default adminApiClient;

