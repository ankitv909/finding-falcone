export interface Planet {
    name: string;
    distance: number;
}

export interface Vehicle {
    name: string;
    total_no: number;
    max_distance: number;
    speed: number;
}

export interface FindFalconeRequest {
    token: string;
    planet_names: string[];
    vehicle_names: string[];
}

export interface FindFalconeResponse {
    status: "success" | "false";
    planet_name?: string;
}
