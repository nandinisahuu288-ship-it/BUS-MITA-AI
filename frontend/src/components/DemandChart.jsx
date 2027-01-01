import {

    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid

} from "recharts";

import { demandData } from "../data/demo";


export default function DemandChart() {

    return (

        <div className="chart-wrap">

            <ResponsiveContainer width="100%" height={280}>

                <AreaChart data={demandData}>

                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                    />

                    <XAxis dataKey="time" />

                    <YAxis />

                    <Tooltip />

                    <Area
                        type="monotone"
                        dataKey="passengers"
                        stroke="#2563eb"
                        fill="#bfdbfe"
                    />

                </AreaChart>

            </ResponsiveContainer>

        </div>

    );

}
