import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { setPlanet } from "../store/slices/selectionSlice";

interface Props {
    index: number;
}

const PlanetSelector: React.FC<Props> = ({ index }) => {
    const dispatch = useDispatch();
    const { planets, selections } = useSelector((state: RootState) => state.selection);

    const selected = selections[index].planet;

    const availablePlanets = planets.filter(
        (p) => !selections.map((s) => s.planet).includes(p.name) || p.name === selected
    );

    return (
        <select
            value={selected || ""}
            onChange={(e) => dispatch(setPlanet({ index, planet: e.target.value }))}
            className="w-full p-2 border mb-2"
        >
            <option value="">Select Planet</option>
            {availablePlanets.map((planet) => (
                <option key={planet.name} value={planet.name}>
                    {planet.name}
                </option>
            ))}
        </select>
    );
};

export default PlanetSelector;
