import { queryOptions } from "@tanstack/react-query";
import { readArticleDrafts } from "./articles.functions";

export const articleDraftsQuery = queryOptions({
  queryKey: ["article-drafts"],
  queryFn: () => readArticleDrafts(),
  staleTime: 60000,
});