import { useState } from "react";
import Header from "./components/Header.jsx";
import Kpi from "./components/Kpi.jsx";
import { initialRovers } from "./data/rovers.js";
import Fleet from "./components/Fleet.jsx";
import "./App.css";

export default function App() {
    const [rovers, setRovers] = useState(initialRovers);

    return (
        <>
            <Header />

            <main className="page" id="dashboard">

                <Kpi rovers={rovers} />

                <Fleet rovers={rovers} />

            </main>
        </>
    );
}