import DemandChart from "../components/DemandChart";

import RouteTable from "../components/RouteTable";


export default function Analytics() {

    return (

        <>

            <h1>Analytics & Reports</h1>

            <article className="panel">

                <h3>Demand Analytics</h3>

                <DemandChart />

            </article>

            <article className="panel">

                <h3>Route Performance</h3>

                <RouteTable />

            </article>

        </>

    );

}