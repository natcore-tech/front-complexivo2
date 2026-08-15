import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Vuelo = {
  id: number;
  gate_id: number;
  flight_number: string;
  destination: string;
  status: boolean;
  departure_time: string;
  created_at: string;
};

export async function listVuelosPublicApi() {
  const { data } = await http.get<Paginated<Vuelo>>("/api/vuelos/");
  return data; // { ... , results: [] }
}

export async function listVuelosAdminApi() {
  const { data } = await http.get<Paginated<Vuelo>>("/api/vuelos/");
  return data;
}

export async function createVueloApi(payload: Omit<Vuelo, "id">) {
  const { data } = await http.post<Vuelo>("/api/vuelos/", payload);
  return data;
}

export async function updateVueloApi(id: number, payload: Partial<Vuelo>) {
  const { data } = await http.put<Vuelo>(`/api/vuelos/${id}/`, payload);
  return data;
}

export async function deleteVueloApi(id: number) {
  await http.delete(`/api/vuelos/${id}/`);
}