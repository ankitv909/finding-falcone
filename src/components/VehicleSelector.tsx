import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { setVehicle } from "../store/slices/selectionSlice";

interface Props {
    index: number;
}

const VehicleSelector: React.FC<Props> = ({ index }) => {
    const dispatch = useDispatch();
    const { vehicles, selections, planets } = useSelector((state: RootState) => state.selection);
    const selectedPlanet = planets.find((p) => p.name === selections[index].planet);
    const selectedVehicle = selections[index].vehicle;

    return (
        <div className="space-y-2">
            {vehicles.map((vehicle) => {
                const usedCount = selections.filter((s) => s.vehicle === vehicle.name).length;
                const disabled =
                    !selectedPlanet ||
                    vehicle.total_no - usedCount <= 0 ||
                    vehicle.max_distance < selectedPlanet.distance;

                return (
                    <label key={vehicle.name} className="block">
                        <input
                            type="radio"
                            name={`vehicle-${index}`}
                            value={vehicle.name}
                            checked={selectedVehicle === vehicle.name}
                            onChange={() => dispatch(setVehicle({ index, vehicle: vehicle.name }))}
                            disabled={disabled}
                            className="mr-2"
                        />
                        {vehicle.name} ({vehicle.total_no - usedCount} left)
                    </label>
                );
            })}
        </div>
    );
};

export default VehicleSelector;
