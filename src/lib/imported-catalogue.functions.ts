import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { z } from "zod";
import type { ImportedProduct } from "./imported-catalogue";

// The import is a finite public snapshot, not a connection to the original store.
// Read one asset per request; never load or cache the whole catalogue in server memory.
export const readImportedSnapshot = createServerFn({ method: "GET" })
  .inputValidator(z.object({ kind: z.enum(["products", "departments"]), key: z.string().regex(/^[a-z0-9][a-z0-9-]*$/) }))
  .handler(async ({ data }) => {
    const url = new URL(`/site-data/${data.kind}/${data.key}.json`, getRequestUrl());
    const response = await fetch(url);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("The imported catalogue could not be loaded. Please try again.");
    return await response.json() as ImportedProduct | ImportedProduct[];
  });