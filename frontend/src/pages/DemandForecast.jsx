import { useEffect, useState } from "react";

import api from "../services/api";

import DemandChart from "../components/DemandChart";


export default function DemandForecast() {

    const [forecast, setForecast] = useState([]);

    useEffect(() => {

        api.get("forecast/")

            .then(response => {

                setForecast(response.data.forecast);

            })

            .catch(() => {

                setForecast([420, 510, 580, 650, 620, 710]);

            });

    }, []);


    return (

        <>

            <h1>Demand Forecasting</h1>

            <p>Predict future passenger demand.</p>

            <article className="panel">

                <h3>Passenger Demand Chart</h3>

                <DemandChart />

            </article>


            <article className="panel">

                <h3>Predicted Passenger Demand</h3>

                {forecast.map((value, index) => (

                    <p key={index}>

                        Period {index + 1}:

                        <b> {value} passengers</b>

                    </p>

                ))}

            </article>

        </>

    );

}