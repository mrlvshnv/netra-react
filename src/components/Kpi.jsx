import React from "react";

function Kpi({ rovers }) {

    const onlineRovers = rovers.filter(
        (rover) => rover.status === "Online"
    ).length;

    const averageBattery = rovers.length
        ? rovers.reduce(
            (sum, rover) => sum + rover.battery, 0
        ) / rovers.length
        : 0;

    const openAlerts = 0;

    const totalDistance = rovers.reduce(
        (sum, rover) => sum + rover.distance, 0
    );

    return (
        <>
            <div className="section-heading">
                <div>
                    <h2>Mission Dashboard</h2>
                    <p>Real-time campus rover monitoring</p>
                </div>

                <span className="live-tag">
                    ● LIVE TELEMETRY
                </span>
            </div>

            <div className="kpi-grid">

                <div className="kpi-card">
                    <span>ROVERS ONLINE</span>
                    <h2>{onlineRovers} / {rovers.length}</h2>
                    <p>Active campus robots</p>
                </div>

                <div className="kpi-card">
                    <span>AVERAGE BATTERY</span>
                    <h2>{averageBattery.toFixed(2)}%</h2>
                    <p>Fleet power level</p>
                </div>

                <div className="kpi-card">
                    <span>OPEN ALERTS</span>
                    <h2>{openAlerts}</h2>
                    <p>Requires attention</p>
                </div>

                <div className="kpi-card">
                    <span>DISTANCE TODAY</span>
                    <h2>{totalDistance.toFixed(1)} km</h2>
                    <p>Total fleet distance</p>
                </div>

            </div>
        </>
    );
}

export default Kpi;