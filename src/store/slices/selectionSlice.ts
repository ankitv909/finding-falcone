import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Planet, Vehicle } from "../../types";

export const fetchPlanetsAsync = createAsyncThunk("data/fetchPlanets", async () => {
    const response = await fetch("https://findfalcone.geektrust.com/planets");
    return await response.json();
});

export const fetchVehiclesAsync = createAsyncThunk("data/fetchVehicles", async () => {
    const response = await fetch("https://findfalcone.geektrust.com/vehicles");
    return await response.json();
});

interface Selection {
    planet: string | null;
    vehicle: string | null;
}

interface SelectionState {
    planets: Planet[];
    vehicles: Vehicle[];
    selections: Selection[];
}

const loadSelections = (): Selection[] => {
    try {
        const saved = localStorage.getItem("selections");
        if (saved) return JSON.parse(saved);
    } catch (e) {
        console.error("Failed to load selections from localStorage", e);
    }
    return Array(4).fill({ planet: null, vehicle: null });
};

const initialState: SelectionState = {
    planets: [],
    vehicles: [],
    selections: loadSelections(),
};

const selectionSlice = createSlice({
    name: "selection",
    initialState,
    reducers: {
        setPlanet(state, action: PayloadAction<{ index: number; planet: string }>) {
            state.selections[action.payload.index].planet = action.payload.planet;
            localStorage.setItem("selections", JSON.stringify(state.selections));
        },
        setVehicle(state, action: PayloadAction<{ index: number; vehicle: string }>) {
            state.selections[action.payload.index].vehicle = action.payload.vehicle;
            localStorage.setItem("selections", JSON.stringify(state.selections));
        },
        resetSelections(state) {
            state.selections = Array(4).fill({ planet: null, vehicle: null });
            localStorage.removeItem("selections");
            localStorage.removeItem("findResult");
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPlanetsAsync.fulfilled, (state, action) => {
                state.planets = action.payload;
            })
            .addCase(fetchVehiclesAsync.fulfilled, (state, action) => {
                state.vehicles = action.payload;
            });
    },
});

export const { setPlanet, setVehicle, resetSelections } = selectionSlice.actions;
export default selectionSlice.reducer;
