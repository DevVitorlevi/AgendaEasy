interface PageParams {
  page: number;
}

export const queryKeys = {
  services: (params: PageParams) => ["services", params] as const,
  schedules: (params: PageParams) => ["schedules", params] as const,
  reservations: (params: PageParams) => ["reservations", params] as const,
  reservation: (cancelToken: string) => ["reservation", cancelToken] as const,
};

export const queryKeyRoots = {
  services: ["services"] as const,
  schedules: ["schedules"] as const,
  reservations: ["reservations"] as const,
};
