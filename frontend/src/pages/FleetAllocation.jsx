import { useEffect, useState } from "react";

import api from "../services/api";


export default function FleetAllocation() {

    const [allocations, setAllocations] = useState([]);

    useEffect(() => {

        api.get("allocation/")

            .then(response => {

                setAllocations(
                    response.data.allocations
                );

            })

            .catch(() => {

                setAllocations([]);

            });

    }, []);


    return (

        <>

            <h1>Dynamic Fleet Allocation</h1>

            <p>Recommended bus allocation based on demand.</p>

            <article className="panel">

                <h3>Fleet Allocation Results</h3>

                <div className="table-scroll">

                    <table>

                        <thead>

                            <tr>

                                <th>Bus Number</th>

                                <th>Recommended Route</th>

                                <th>Demand</th>

                                <th>Capacity</th>

                            </tr>

                        </thead>

                        <tbody>

                            {allocations.map((item, index) => (

                                <tr key={index}>

                                    <td>{item.bus_number}</td>

                                    <td>{item.recommended_route}</td>

                                    <td>{item.estimated_demand}</td>

                                    <td>{item.capacity}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

                {allocations.length === 0 && (
                    <p>No allocation data available. Add active buses and demand records first.</p>
                )}

            </article>

        </>

    );

}