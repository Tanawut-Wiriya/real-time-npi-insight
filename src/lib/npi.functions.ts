import { createServerFn } from "@tanstack/react-start";
import { fetchAsmlData, fetchNpiData, fetchRevData } from "./npi.server";

export type { AsmlRow, NpiRow } from "./npi.types";

export const getNpiData = createServerFn({ method: "GET" }).handler(async () =>
  fetchNpiData(),
);

export const getRevData = createServerFn({ method: "GET" }).handler(async () =>
  fetchRevData(),
);

export const getAsmlData = createServerFn({ method: "GET" }).handler(async () =>
  fetchAsmlData(),
);
