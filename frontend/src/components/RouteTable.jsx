import { routeData } from "../data/demo";

export default function RouteTable() {

    return (

        <div className="table-scroll">

            <table>

                <thead>

                    <tr>

                        <th>Route</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Buses</th>
                        <th>Demand</th>
                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {routeData.map(route => (

                        <tr key={route.route}>

                            <td>{route.route}</td>

                            <td>{route.from}</td>

                            <td>{route.to}</td>

                            <td>{route.buses}</td>

                            <td>{route.demand}</td>

                            <td>{route.status}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}
