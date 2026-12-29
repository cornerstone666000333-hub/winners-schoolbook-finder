import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route as RemovedSchoolListRoute } from "@/routes/list";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("redirects old school-list bookmarks to the shop instead of showing the removed fields", () => {
    const beforeLoad = RemovedSchoolListRoute.options.beforeLoad;
    if (typeof beforeLoad !== "function") throw new Error("Missing old-list redirect");

    try {
      Reflect.apply(beforeLoad, undefined, []);
      throw new Error("The removed school-list page did not redirect");
    } catch (redirect) {
      expect(redirect).toMatchObject({
        options: { to: "/shop", search: { page: 1 }, statusCode: 301 },
      });
    }
  });
});
