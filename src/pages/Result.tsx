import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { FindFalconeRequest, FindFalconeResponse } from "../types";
import { resetSelections } from "../store/slices/selectionSlice";
import { useNavigate } from "react-router-dom";

const Result: React.FC = () => {
    const { selections, planets, vehicles } = useSelector((state: RootState) => state.selection);
    const [result, setResult] = useState<FindFalconeResponse | null>(null);
    const [timeTaken, setTimeTaken] = useState<number>(0);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const cached = localStorage.getItem("findResult");
        const cachedTime = localStorage.getItem("findTime");

        if (cached && cachedTime) {
            setResult(JSON.parse(cached));
            setTimeTaken(Number(cachedTime));
            return;
        }

        const planet_names = selections.map((s) => s.planet!).filter(Boolean);
        const vehicle_names = selections.map((s) => s.vehicle!).filter(Boolean);

        const time = selections.reduce((total, s) => {
            const planet = planets.find((p) => p.name === s.planet);
            const vehicle = vehicles.find((v) => v.name === s.vehicle);
            if (planet && vehicle) {
                return total + planet.distance / vehicle.speed;
            }
            return total;
        }, 0);
        setTimeTaken(time);
        localStorage.setItem("findTime", time.toString());

        const isComplete = planet_names.length === 4 && vehicle_names.length === 4;
        if (!isComplete) return;

        const fetchResult = async () => {
            try {
                const tokenRes = await fetch("https://findfalcone.geektrust.com/token", {
                    method: "POST",
                    headers: { Accept: "application/json" },
                });
                const { token } = await tokenRes.json();

                const body: FindFalconeRequest = {
                    token,
                    planet_names,
                    vehicle_names,
                };

                const resultRes = await fetch("https://findfalcone.geektrust.com/find", {
                    method: "POST",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(body),
                });

                const finalResult: FindFalconeResponse = await resultRes.json();
                localStorage.setItem("findResult", JSON.stringify(finalResult));
                setResult(finalResult);
            } catch (error) {
                console.error("Error fetching result:", error);
                setResult({ status: "false" });
            }
        };

        fetchResult();
    }, [selections, planets, vehicles]);

    const handleRestart = () => {
        dispatch(resetSelections());
        localStorage.removeItem("findResult");
        localStorage.removeItem("findTime");
        navigate("/");
    };

    if (!result) return <div className="p-4 text-center">Searching...</div>;

    return (
        <div className="max-w-2xl mx-auto mt-10 bg-white p-6 rounded  text-center">

            {result.status === "success" ? (
                <>
                    <p className="text-xl text-green-600 mb-4">
                        Success! Congratulations on Finding Falcone. King Shan is mighty pleased.
                    </p>
                    <p className="text-lg mb-1">Time taken: <strong>{timeTaken}</strong></p>
                    <p className="text-lg mb-6">Planet found: <strong>{result.planet_name}</strong></p>
                </>
            ) : (
                <h2 className="text-red-600 text-xl font-bold mb-6">Failed to find Falcone.</h2>
            )}

            <button
                className="border border-black px-6 py-2 rounded hover:bg-gray-100 font-semibold"
                onClick={handleRestart}
            >
                Start Again
            </button>

        </div>
    );
};

export default Result;
