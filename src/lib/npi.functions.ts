import { createServerFn } from "@tanstack/react-start";
import { fetchNpiData, fetchRevData } from "./npi.server";

export type { NpiRow } from "./npi.types";

export const getNpiData = createServerFn({ method: "GET" }).handler(async () =>
  fetchNpiData(),
);

export const getRevData = createServerFn({ method: "GET" }).handler(async () =>
  fetchRevData(),
);
