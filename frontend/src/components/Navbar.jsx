import { Bell, Search } from "lucide-react";

export default function Navbar() {

    return (

        <header className="topbar">

            <div>

                <span className="eyebrow">
                    TRANSIT OPERATIONS
                </span>

                <h2>Operations Overview</h2>

            </div>


            <div className="top-actions">

                <div className="search">

                    <Search size={16} />

                    <input placeholder="Search buses and routes..." />

                </div>

                <button className="icon-button">

                    <Bell size={19} />

                </button>

                <div className="avatar">A</div>

            </div>

        </header>

    );

}