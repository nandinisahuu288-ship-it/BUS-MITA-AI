import React, { useEffect, useState } from "react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import {
    simulateSensor,
    predictPassengers,
    getPredictions
} from "../services/api";

function DemandPrediction() {

    const [routeId, setRouteId] = useState(1);

    const [sensor, setSensor] = useState(null);

    const [prediction, setPrediction] = useState(null);

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const loadHistory = async () => {
        try {
            const data = await getPredictions();

            setHistory(
                data.slice(0, 10).reverse().map(item => ({
                    time: new Date(
                        item.created_at
                    ).toLocaleTimeString(),
                    demand: item.predicted_demand
                }))
            );

        } catch (err) {
            setError("Unable to load prediction history.");
        }
    };

    useEffect(() => {
        loadHistory();
    }, []);

    const handleSensor = async () => {

        setLoading(true);
        setError("");
        setPrediction(null);

        try {

            const data = await simulateSensor(routeId);

            setSensor(data);

        } catch (err) {

            setError("Sensor generation failed. Check the backend and route ID.");

        } finally {

            setLoading(false);

        }
    };

    const handlePrediction = async () => {

        setLoading(true);
        setError("");

        try {

            const result = await predictPassengers(routeId);

            setPrediction(result.prediction);

            await loadHistory();

        } catch (err) {

            setError(
                err.response?.data?.error ||
                "Prediction failed. Generate sensor data first."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="p-6 space-y-6">

            <h1 className="text-2xl font-bold">
                Public Transport Demand Forecasting
            </h1>

            <p className="text-gray-500">
                AI-powered passenger demand prediction
            </p>

            <div className="bg-white rounded-xl shadow p-5">

                <label className="font-semibold">
                    Enter Bus Route ID
                </label>

                <input
                    type="number"
                    min="1"
                    value={routeId}
                    onChange={(e) =>
                        setRouteId(Number(e.target.value))
                    }
                    className="border p-2 rounded w-full mt-2"
                />

                <div className="flex flex-wrap gap-3 mt-4">

                    <button
                        onClick={handleSensor}
                        disabled={loading}
                        className="bg-blue-600 text-white px-5 py-2 rounded"
                    >
                        Generate Sensor Data
                    </button>

                    <button
                        onClick={handlePrediction}
                        disabled={loading || !sensor}
                        className="bg-green-600 text-white px-5 py-2 rounded disabled:opacity-50"
                    >
                        Predict Passenger Demand
                    </button>

                </div>

                {error && (
                    <p className="text-red-600 mt-3">
                        {error}
                    </p>
                )}

                {loading && (
                    <p className="mt-3">
                        Processing...
                    </p>
                )}

            </div>

            {sensor && (

                <div className="bg-white rounded-xl shadow p-5">

                    <h2 className="font-bold text-lg">
                        Live Simulated Sensor Data
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">

                        <div>
                            <p className="text-gray-500">
                                Passengers
                            </p>
                            <h2 className="text-2xl font-bold">
                                {sensor.passenger_count}
                            </h2>
                        </div>

                        <div>
                            <p className="text-gray-500">
                                Temperature
                            </p>
                            <h2 className="text-2xl font-bold">
                                {sensor.temperature}°C
                            </h2>
                        </div>

                        <div>
                            <p className="text-gray-500">
                                Rainfall
                            </p>
                            <h2 className="text-2xl font-bold">
                                {sensor.rainfall}
                            </h2>
                        </div>

                        <div>
                            <p className="text-gray-500">
                                Traffic Level
                            </p>
                            <h2 className="text-2xl font-bold">
                                {sensor.traffic_level}/5
                            </h2>
                        </div>

                    </div>

                </div>

            )}

            {prediction && (

                <div className="bg-white rounded-xl shadow p-5">

                    <h2 className="font-bold text-lg">
                        ML Prediction Result
                    </h2>

                    <h1 className="text-4xl text-green-600 font-bold mt-4">
                        {prediction.predicted_demand}
                    </h1>

                    <p className="text-gray-500">
                        Predicted passengers for the next hour
                    </p>

                    <p className="mt-2">
                        Model: {prediction.model_name}
                    </p>

                </div>

            )}

            <div className="bg-white rounded-xl shadow p-5">

                <h2 className="font-bold text-lg mb-4">
                    Passenger Demand Prediction History
                </h2>

                <div style={{ width: "100%", height: 300 }}>

                    <ResponsiveContainer>

                        <LineChart data={history}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="time" />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="demand"
                                stroke="#16a34a"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>

    );
}

export default DemandPrediction;