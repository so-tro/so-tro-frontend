import { api } from "./api";

export type PropertyInput = {
  name: string;
  province: string;
  ward: string;
  addressLine: string;
};

export type Property = PropertyInput & { id: string; roomCount: number; occupiedCount: number };

export const listProperties = () => api<Property[]>("/properties", { auth: true });

export const createProperty = (input: PropertyInput) =>
  api<Property>("/properties", { body: input, auth: true });

export const updateProperty = (id: string, input: PropertyInput) =>
  api<Property>(`/properties/${id}`, { method: "PUT", body: input, auth: true });
