import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn(), stream: vi.fn() }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { rpc: mocks.rpc, from: mocks.from } }));
vi.mock("@lovable.dev/ai-gateway", () => ({ GatewayError: class extends Error {}, streamResponse: mocks.stream }));
import { draftWeeklyArticle } from "@/lib/article-drafting.server";

beforeEach(() => vi.clearAllMocks());

describe("Safe weekly drafting", () => {
  it("never calls AI when the database skips a completed, locked, or paused job", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: false, error: null });
    expect(await draftWeeklyArticle()).toEqual({ status: "skipped" });
    expect(mocks.stream).not.toHaveBeenCalled();
  });
  it("makes only one generation call and saves completion atomically", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: true, error: null }).mockResolvedValueOnce({ data: "draft-id", error: null });
    mocks.from.mockReturnValue({ select: () => ({ order: () => ({ limit: async () => ({ data: [], error: null }) }) }) });
    const draft = { title: "A practical React dashboard guide", intro: "Learn practical dashboard patterns inspired by a portfolio project.", category: "Frontend", body: "A practical illustrative development pattern. ".repeat(20) };
    mocks.stream.mockResolvedValue((async function* () {
      yield { type: "response.output_text.delta", delta: JSON.stringify(draft) };
      yield { type: "response.completed" };
    })());
    expect(await draftWeeklyArticle()).toEqual({ status: "created", id: "draft-id" });
    expect(mocks.stream).toHaveBeenCalledTimes(1);
    expect(mocks.rpc).toHaveBeenLastCalledWith("complete_article_draft_job", expect.objectContaining({ p_title: draft.title, p_body: draft.body }));
  });
  it("pauses instead of replaying incomplete output", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: true, error: null });
    const update = vi.fn(() => ({ eq: () => ({ eq: async () => ({ error: null }) }) }));
    mocks.from.mockImplementation((table) => table === "article_drafts"
      ? { select: () => ({ order: () => ({ limit: async () => ({ data: [], error: null }) }) }) }
      : { update });
    mocks.stream.mockResolvedValue((async function* () { yield { type: "response.incomplete" }; })());
    const result = await draftWeeklyArticle();
    expect(result.status).toBe("paused");
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "paused" }));
    expect(mocks.stream).toHaveBeenCalledTimes(1);
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
  });
});