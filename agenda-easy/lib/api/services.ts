import { PAGE_SIZE } from "@/lib/constants";
import type { ServicesPage } from "@/types/api";

import { backendClient } from "./backend";

export async function listServices(page: number): Promise<ServicesPage> {
  const { data } = await backendClient.get<ServicesPage>("/services", {
    params: { page, limit: PAGE_SIZE },
  });

  return data;
}
