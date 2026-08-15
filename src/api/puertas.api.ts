import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Puerta = {
  id: number;
  code: string;
  terminal: string;
  is_available: boolean;
  created_at: string;
};

export async function listPuertasApi() {
  const { data } = await http.get<Paginated<Puerta>>("/api/puertas/");
  return data; // { ... , results: [] }
}

export async function listPuertasAdminApi() {
  const { data } = await http.get<Paginated<Puerta>>("/api/puertas/");
  return data;
}

export async function createPuertaApi(payload: Omit<Puerta, "id">) {
  const { data } = await http.post<Puerta>("/api/puertas/", payload);
  return data;
}

export async function updatePuertaApi(id: number, payload: Partial<Puerta>) {
  const { data } = await http.put<Puerta>(`/api/puertas/${id}/`, payload);
  return data;
}

export async function deletePuertaApi(id: number) {
  await http.delete(`/api/puertas/${id}/`);
}