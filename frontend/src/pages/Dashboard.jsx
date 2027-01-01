import {
    BusFront,
    Route,
    Users,
    Gauge
} from "lucide-react";

import StatCard from "../components/StatCard";

import DemandChart from "../components/DemandChart";

import RouteTable from "../components/RouteTable";

import BusMap from "../components/BusMap";

import { demoStats } from "../data/demo";


const icons = [
    BusFront,
    Route,
    Users,
    Gauge
];


export default function Dashboard() {

    return (

        <>

            <div className="welcome-row">

                <div>

                    <span className="eyebrow">
                        SMART TRANSPORT SYSTEM
                    </span>

                    <h1>Welcome to BUS MITRA</h1>

                    <p>
                        Public Transport Demand Forecasting
                        and Dynamic Fleet Allocation.
                    </p>

                </div>

            </div>


            <section className="stats-grid">

                {demoStats.map((item, index) => (

                    <StatCard
                        key={item.label}
                        {...item}
                        icon={icons[index]}
                    />

                ))}

            </section>


            <section className="content-grid">

                <article className="panel">

                    <h3>Passenger Demand Analysis</h3>

                    <p>Hourly passenger demand</p>

                    <DemandChart />

                </article>


                <article className="panel">

                    <h3>Live Fleet Map</h3>

                    <p>Bus locations demonstration</p>

                    <BusMap />

                </article>

            </section>


            <article className="panel">

                <h3>Route Performance</h3>

                <RouteTable />

            </article>

        </>

    );

}