import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";

export function ArticleLoadError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  const queryError = useQueryErrorResetBoundary();
  return <main className="mx-auto max-w-3xl px-6 py-36 text-center"><h1 className="font-display text-3xl font-bold">Articles are temporarily unavailable.</h1><p className="mt-4 text-muted-foreground">Please try loading the portfolio again.</p><button className="btn-hero mt-6" onClick={() => { queryError.reset(); router.invalidate(); reset(); }}>Try again</button></main>;
}