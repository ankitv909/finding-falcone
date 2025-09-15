import axios from "axios";
import { FindFalconeRequest } from "../types";

const BASE_URL = "https://findfalcone.geektrust.com";

export const fetchPlanets = () => axios.get(`${BASE_URL}/planets`);

export const fetchVehicles = () => axios.get(`${BASE_URL}/vehicles`);

export const fetchToken = () =>
    axios.post(`${BASE_URL}/token`, {}, {
        headers: { Accept: "application/json" }
    });

export const findFalcone = (data: FindFalconeRequest) =>
    axios.post(`${BASE_URL}/find`, data, {
        headers: { Accept: "application/json", "Content-Type": "application/json" }
    });
