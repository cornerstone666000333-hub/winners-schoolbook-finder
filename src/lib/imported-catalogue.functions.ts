import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { browseBooks, findBook } from "./catalogue-shards.server";

export const readBookPage = createServerFn({ method: "GET" })
  .inputValidator(z.object({ department: z.enum(["all", "nursery", "primary", "secondary", "alevel", "university", "stories", "reference", "stationery", "faith", "more"]), filter: z.object({ q: z.string().optional(), class: z.string().optional(), subject: z.string().optional(), sort: z.string().optional(), page: z.number().finite().optional() }) }))
  .handler(({ data }) => browseBooks(data.department, data.filter));

export const readBookDetail = createServerFn({ method: "GET" })
  .inputValidator(z.object({ key: z.string().regex(/^[a-z0-9][a-z0-9-]*$/) }))
  .handler(({ data }) => findBook(data.key));
