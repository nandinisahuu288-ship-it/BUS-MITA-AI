import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";


export default function Layout() {

    return (

        <div className="app-shell">

            <Sidebar />

            <main className="main-area">

                <Navbar />

                <div className="page-content">

                    <Outlet />

                </div>

            </main>

        </div>

    );

}