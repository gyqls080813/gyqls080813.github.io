import { describe, expect, it } from "vitest";
import { buildFlowMap, FLOW_MAP_GAP, placeFlowMap, type FlowMapSize } from "@/lib/flowMap";
import { theories, type TheoryFlow } from "@/lib/theories";

/**
 * 큰 순서도의 뼈대 — 자료가 칸과 선으로 빠짐없이 풀리는지, 놓은 칸이 서로 겹치지 않는지.
 * 화면에서는 겹쳐도 오류가 나지 않고 그냥 가려진다. 그래서 여기서 잡는다.
 */

const flow: TheoryFlow = {
  start: "출발",
  steps: [
    {
      stage: "1 고르기",
      ask: "보여 주나?",
      down: "예",
      branches: [
        {
          when: "아니요",
          text: "숨긴다",
          then: [{ ask: "자리까지 없애나?", branches: [{ when: "예", css: "display: none" }] }],
        },
      ],
    },
    {
      ask: "띄우나?",
      branches: [
        { when: "아니요", text: "그대로" },
        { when: "예", then: [{ ask: "무엇을 기준으로?", branches: [{ css: "position: fixed" }] }] },
      ],
    },
  ],
};

const SIZES: Record<string, FlowMapSize> = {
  pill: { width: 80, height: 26 },
  ask: { width: 156, height: 44 },
  result: { width: 180, height: 52 },
};

function placed(target: TheoryFlow) {
  const graph = buildFlowMap(target);
  const kindOf = new Map(graph.nodes.map((node) => [node.id, node.kind]));
  const sizeOf = (id: string) => SIZES[kindOf.get(id)!];
  const at = placeFlowMap(graph.spine, sizeOf);
  const boxes = graph.nodes.map((node) => ({
    id: node.id,
    ...at.get(node.id)!,
    ...sizeOf(node.id),
  }));
  return { graph, at, boxes };
}

const overlapping = (boxes: ReturnType<typeof placed>["boxes"]) =>
  boxes.flatMap((a, index) =>
    boxes
      .slice(index + 1)
      .filter(
        (b) =>
          a.x < b.x + b.width &&
          b.x < a.x + a.width &&
          a.y < b.y + b.height &&
          b.y < a.y + a.height,
      )
      .map((b) => `${a.id} ~ ${b.id}`),
  );

describe("buildFlowMap", () => {
  const { graph } = placed(flow);
  const edge = (from: string, to: string) =>
    graph.edges.find((item) => item.from === from && item.to === to);

  it("출발점, 표지, 질문, 답이 모두 칸이 된다", () => {
    const count = (kind: string) => graph.nodes.filter((node) => node.kind === kind).length;
    expect([count("pill"), count("ask"), count("result")]).toEqual([2, 4, 4]);
  });

  it("줄기는 출발점 → 표지 → 질문 → 다음 질문으로 이어지고, 내려가는 답을 싣는다", () => {
    expect(edge("rstart", "rs0p")?.side).toBe("down");
    expect(edge("rs0p", "rs0")?.side).toBe("down");
    expect(edge("rs0", "rs1")).toMatchObject({ side: "down", label: "예" });
  });

  it("답 칸이 있으면 질문 → 답 → 이어 묻는 질문, 없으면 질문 → 이어 묻는 질문", () => {
    expect(edge("rs0", "rs0b0")).toMatchObject({ side: "branch", label: "아니요" });
    expect(edge("rs0b0", "rs0b0_s0")?.side).toBe("next");
    expect(edge("rs1", "rs1b1_s0")).toMatchObject({ side: "branch", label: "예" });
  });

  it("선의 양 끝은 모두 있는 칸이다", () => {
    const ids = new Set(graph.nodes.map((node) => node.id));
    expect(
      graph.edges.flatMap((item) => [item.from, item.to]).filter((id) => !ids.has(id)),
    ).toEqual([]);
  });
});

describe("placeFlowMap", () => {
  const { graph, at, boxes } = placed(flow);
  const centerX = (id: string) =>
    at.get(id)!.x + SIZES[graph.nodes.find((n) => n.id === id)!.kind].width / 2;

  it("모든 칸이 자리를 받고, 서로 겹치지 않는다", () => {
    expect(at.size).toBe(graph.nodes.length);
    expect(overlapping(boxes)).toEqual([]);
  });

  it("한 줄기의 칸은 같은 세로 선 위에 선다 — 내려가는 선이 꺾이지 않는다", () => {
    const spine = ["rstart", "rs0p", "rs0", "rs1"].map(centerX);
    expect(new Set(spine).size).toBe(1);
  });

  it("질문은 첫 가지와 같은 높이에 서고, 답은 질문 오른쪽에 선다", () => {
    const ask = at.get("rs1")!;
    const first = at.get("rs1b0")!;
    expect(ask.y + SIZES.ask.height / 2).toBe(first.y + SIZES.result.height / 2);
    expect(first.x).toBe(ask.x + SIZES.ask.width + FLOW_MAP_GAP.link);
  });

  it("이어 묻는 질문은 답 아래에, 질문 열보다 들여 선다", () => {
    const result = at.get("rs0b0")!;
    const nested = at.get("rs0b0_s0")!;
    expect(nested.y).toBeGreaterThanOrEqual(result.y + SIZES.result.height + FLOW_MAP_GAP.nest);
    expect(nested.x).toBe(at.get("rs0")!.x + SIZES.ask.width + FLOW_MAP_GAP.indent);
  });

  it("다음 질문은 앞 질문의 가지와 곁가지가 모두 끝난 아래에 선다", () => {
    const below = Math.max(
      ...boxes.filter((box) => box.id.startsWith("rs0")).map((box) => box.y + box.height),
    );
    expect(at.get("rs1")!.y).toBeGreaterThan(below);
  });
});

describe("시트에 실린 큰 순서도", () => {
  const maps = theories.flatMap((theory) =>
    [...(theory.blocks ?? []), ...(theory.sections ?? []).flatMap((section) => section.blocks)]
      .filter((block) => block.flowMap)
      .map((block) => ({ where: `${theory.id}: ${block.label}`, flow: block.flowMap! })),
  );

  it("큰 순서도가 하나 이상 있다", () => {
    expect(maps.length).toBeGreaterThan(0);
  });

  it.each(maps)("$where — 놓은 칸이 겹치지 않는다", ({ flow: target }) => {
    expect(overlapping(placed(target).boxes)).toEqual([]);
  });
});
