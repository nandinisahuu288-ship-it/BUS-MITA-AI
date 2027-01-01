import RouteTable from "../components/RouteTable";

export default function RoutesPage() {

    return (

        <>

            <h1>Route Management</h1>

            <p>Manage public transport routes.</p>

            <article className="panel">

                <RouteTable />

            </article>

        </>

    );

}