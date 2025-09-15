import React, {useEffect, useMemo} from "react";
import {useDispatch, useSelector} from "react-redux";
import {AppDispatch, RootState} from "../store";
import {fetchPlanetsAsync, fetchVehiclesAsync, resetSelections,} from "../store/slices/selectionSlice";
import PlanetSelector from "../components/PlanetSelector";
import VehicleSelector from "../components/VehicleSelector";
import {useNavigate} from "react-router-dom";

const Home: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const navigate = useNavigate();
    const {selections, planets, vehicles} = useSelector((state: RootState) => state.selection);

    useEffect(() => {
        dispatch(fetchPlanetsAsync());
        dispatch(fetchVehiclesAsync());
        dispatch(resetSelections());
    }, [dispatch]);

    const handleSubmit = () => {
        const valid = selections.every((s) => s.planet && s.vehicle);
        if (!valid) {
            alert("Please select 4 planets and vehicles.");
            return;
        }
        navigate("/result");
    };

    const timeTaken = useMemo(() => {
        return selections.reduce((total, sel) => {
            const planet = planets.find((p) => p.name === sel.planet);
            const vehicle = vehicles.find((v) => v.name === sel.vehicle);
            if (planet && vehicle) {
                return total + planet.distance / vehicle.speed;
            }
            return total;
        }, 0);
    }, [selections, planets, vehicles]);

    return (<div className="p-6 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center text-gray-700">
                Select planets you want to search in:
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start mb-10">
                {selections.map((_, idx) => (<div key={idx} className="border p-4 rounded shadow bg-white">
                        <h3 className="text-center font-semibold mb-2 text-gray-700">
                            Destination {idx + 1}
                        </h3>
                        <PlanetSelector index={idx}/>
                        <VehicleSelector index={idx}/>
                    </div>))}
            </div>

            <div className="text-center mt-6">
                <div className="flex items-center justify-center h-full text-center">
                    <p className="text-lg font-semibold text-gray-800">
                        Time taken: <span className="font-bold">{timeTaken.toFixed(0)}</span>
                    </p>
                </div>
            </div>

            <div className="text-center mt-6">
                <button
                    onClick={handleSubmit}
                    className="border border-black px-6 py-2 rounded hover:bg-gray-100 font-semibold"
                >
                    Find Falcone!
                </button>
            </div>
        </div>);
};

export default Home;
