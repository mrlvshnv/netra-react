import { useState } from "react";
import Header from "./components/Header.jsx";
import Kpi from "./components/Kpi.jsx";
import Fleet from "./components/Fleet.jsx";
import { initialRovers } from "./data/rovers.js";
import "./App.css";

export default function App() {

    const [rovers, setRovers] = useState(initialRovers);

    return (
        <>
            <Header />

            <main className="page" id="dashboard">

                <Kpi rovers={rovers} />

                <div className="section-heading">
                    <div>
                        <h2>Fleet Overview</h2>
                        <p>Monitor all campus rover activities.</p>
                    </div>

                    <span className="live-tag">
                        ● LIVE MONITORING
                    </span>
                </div>

                <Fleet rovers={rovers} />

            </main>
        </>
    );
}