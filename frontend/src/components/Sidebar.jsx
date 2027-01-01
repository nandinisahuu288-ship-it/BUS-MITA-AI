
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    TrendingUp,
    BusFront,
    Route,
    Map,
    BarChart3,
    Settings
} from "lucide-react";


const links = [

    ["/", "Dashboard", LayoutDashboard],

    ["/forecast", "Demand Forecast", TrendingUp],

    ["/allocation", "Fleet Allocation", BusFront],

    ["/routes", "Route Management", Route],

    ["/buses", "Bus Management", Map],

    ["/analytics", "Analytics", BarChart3],

    ["/settings", "Settings", Settings]

];


export default function Sidebar() {

    return (

        <aside className="sidebar">

            <div className="brand">

                <div className="brand-mark">BM</div>

                <div>

                    <b>BUS MITRA</b>

                    <small>Smart Transit System</small>

                </div>

            </div>


            <nav>

                {links.map(([to, label, Icon]) => (

                    <NavLink
                        key={to}
                        to={to}
                        end={to === "/"}
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >

                        <Icon size={18} />

                        {label}

                    </NavLink>

                ))}

            </nav>

            <div className="sidebar-bottom">

                Intelligent Mobility

                <br />

                <b>Move Smarter.</b>

            </div>

        </aside>

    );

}