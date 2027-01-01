import { useState } from "react";

export default function Settings() {

    const [name, setName] = useState("Transit Operator");

    const [alerts, setAlerts] = useState(true);

    return (

        <>

            <h1>Settings</h1>

            <article className="panel">

                <label>

                    Operator Name

                    <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />

                </label>

                <br />

                <label>

                    Enable Notifications

                    <input
                        type="checkbox"
                        checked={alerts}
                        onChange={e => setAlerts(e.target.checked)}
                    />

                </label>

            </article>

        </>

    );

}