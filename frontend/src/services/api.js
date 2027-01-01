import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
});

// Generate simulated sensor reading
export const simulateSensor = async (routeId) => {
    const response = await API.post(
        `sensor/simulate/${routeId}/`
    );

    return response.data;
};

// Get all sensor readings
export const getSensorReadings = async () => {
    const response = await API.get("sensor/readings/");

    return response.data;
};

// Predict passenger demand
export const predictPassengers = async (routeId) => {
    const response = await API.post(
        `predict/${routeId}/`
    );

    return response.data;
};

// Get prediction history
export const getPredictions = async () => {
    const response = await API.get("predictions/");

    return response.data;
};

export default API;