import { PAGE_SIZE } from "@/lib/constants";
import type { Service, ServiceInput, ServicesPage } from "@/types/api";

import { backendClient } from "./backend";

export async function listServices(page: number): Promise<ServicesPage> {
  const { data } = await backendClient.get<ServicesPage>("/services", {
    params: { page, limit: PAGE_SIZE },
  });

  return data;
}

export async function createService(input: ServiceInput): Promise<Service> {
  const { data } = await backendClient.post<Service>("/services", input);

  return data;
}

export async function updateService(
  id: number,
  input: ServiceInput,
): Promise<Service> {
  const { data } = await backendClient.put<{
    message: string;
    service: Service;
  }>(`/services/${id}`, input);

  return data.service;
}

export async function deleteService(id: number): Promise<void> {
  await backendClient.delete(`/services/${id}`);
}
