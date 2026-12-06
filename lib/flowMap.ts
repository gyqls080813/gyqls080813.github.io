import type { TheoryFlow, TheoryFlowStep } from "./theories";

/**
 * 큰 순서도(FlowMap)의 뼈대 — 순서도 자료를 칸과 선으로 풀고, 칸의 자리를 정한다.
 *
 * 그리기(components/content/FlowMap)와 떼어 둔 까닭은 둘이다. 자리 계산은 화면 없이도 돌려 볼 수
 * 있어야 하고(tests/flowMap.test.ts), 칸의 크기는 브라우저가 글자를 놓아 봐야 알기 때문에
 * 그리는 쪽이 잰 크기를 받아 여기서 자리만 정한다.
 *
 * 모양은 작은 순서도(FlowChart)와 같다. 질문은 위에서 아래로 한 줄(줄기)을 이루고, 답은 오른쪽으로
 * 뻗는다. 답에서 이어 묻는 질문들은 그 답의 바로 아래에 다시 줄기를 세운다. 오른쪽에 세우면 답 아래가
 * 통째로 비어, 긴 곁가지 하나가 화면 몇 장을 빈 채로 밀어낸다.
 */

/** 칸 하나 — 둥근 칸(출발점, 표지), 질문, 답 */
export type FlowMapNode =
  | { id: string; kind: "pill"; label: string }
  | { id: string; kind: "ask"; label: string }
  | { id: string; kind: "result"; css?: string; text?: string; note?: string };

/**
 * 선 하나. side가 어디서 나와 어디로 들어가는지를 정한다.
 *   down    줄기를 따라 아래로 (아래 → 위)
 *   branch  질문에서 답으로 (오른쪽 → 왼쪽). 글은 답 가까이에 적는다
 *   next    답에서 그 아래에 이어 묻는 질문으로 (아래 → 위)
 */
export type FlowMapEdge = {
  id: string;
  from: string;
  to: string;
  side: "down" | "branch" | "next";
  label?: string;
};

/** 자리 계산이 보는 나무 — 줄기 하나에 질문들, 질문마다 가지들, 가지 끝에 다시 줄기 */
export type FlowMapSpine = { startId?: string; steps: FlowMapStep[] };
export type FlowMapStep = { pillId?: string; askId: string; branches: FlowMapBranch[] };
export type FlowMapBranch = { resultId?: string; then?: FlowMapSpine };

export type FlowMapGraph = { nodes: FlowMapNode[]; edges: FlowMapEdge[]; spine: FlowMapSpine };

/** 줄기의 맨 위 칸 — 표지가 있으면 표지, 없으면 질문 */
const headOf = (step: FlowMapStep) => step.pillId ?? step.askId;

/** 순서도 자료 → 칸, 선, 나무. id는 자리에서 나온다(줄기 r, 질문 s0, 가지 b1) */
export function buildFlowMap(flow: TheoryFlow): FlowMapGraph {
  const nodes: FlowMapNode[] = [];
  const edges: FlowMapEdge[] = [];
  const link = (from: string, to: string, side: FlowMapEdge["side"], label?: string) =>
    edges.push({ id: `${from}>${to}`, from, to, side, ...(label ? { label } : {}) });

  function spineOf(steps: TheoryFlowStep[], prefix: string, start?: string): FlowMapSpine {
    const startId = start ? `${prefix}start` : undefined;
    if (startId && start) nodes.push({ id: startId, kind: "pill", label: start });

    const built = steps.map((step, index): FlowMapStep => {
      const askId = `${prefix}s${index}`;
      const pillId = step.stage ? `${askId}p` : undefined;
      if (pillId && step.stage) nodes.push({ id: pillId, kind: "pill", label: step.stage });
      nodes.push({ id: askId, kind: "ask", label: step.ask });
      if (pillId) link(pillId, askId, "down");

      const branches = step.branches.map((branch, at): FlowMapBranch => {
        const branchId = `${askId}b${at}`;
        const resultId = branch.css || branch.text ? branchId : undefined;
        if (resultId)
          nodes.push({
            id: resultId,
            kind: "result",
            css: branch.css,
            text: branch.text,
            note: branch.note,
          });
        const then = branch.then?.length ? spineOf(branch.then, `${branchId}_`) : undefined;
        const nextHead = then ? headOf(then.steps[0]) : undefined;
        /* 답 칸이 없으면 질문에서 이어 묻는 질문으로 바로 간다 */
        if (resultId) link(askId, resultId, "branch", branch.when);
        else if (nextHead) link(askId, nextHead, "branch", branch.when);
        if (resultId && nextHead) link(resultId, nextHead, "next");
        return { resultId, then };
      });
      return { pillId, askId, branches };
    });

    if (startId && built[0]) link(startId, headOf(built[0]), "down");
    built.forEach((step, index) => {
      const next = built[index + 1];
      if (next) link(step.askId, headOf(next), "down", steps[index].down);
    });
    return { startId, steps: built };
  }

  const spine = spineOf(flow.steps, "r", flow.start);
  return { nodes, edges, spine };
}

export type FlowMapSize = { width: number; height: number };
export type FlowMapPoint = { x: number; y: number };

/**
 * 칸 사이의 거리(px).
 *   link    질문과 답 사이 — 가지 위에 답 글자가 앉을 자리
 *   nest    답과 그 아래에 이어 묻는 질문 사이
 *   indent  이어 묻는 질문들을 질문 열에서 들여 세우는 폭 — 가지가 갈라지는 세로 선보다 오른쪽
 *   branch  위아래로 놓인 답 사이
 *   step    질문 묶음과 다음 질문 묶음 사이 — 내려가는 선과 그 위의 글이 보일 만큼
 *   pill    둥근 칸과 그 아래 질문 사이
 */
export const FLOW_MAP_GAP = {
  link: 150,
  nest: 30,
  indent: 44,
  branch: 14,
  step: 52,
  pill: 26,
} as const;

/**
 * 칸의 자리를 정한다. 크기는 그리는 쪽이 재서 넘긴다.
 *
 * 줄기 하나는 한 열이다. 열의 폭은 그 줄기에서 가장 넓은 칸이고, 칸들은 열 가운데에 선다.
 * 그래야 내려가는 선이 꺾이지 않는다. 질문은 첫 가지와 같은 높이에 선다. 가지들의 한가운데에
 * 세우면, 곁가지가 긴 질문은 첫 답에서 화면 몇 장 아래로 떨어진다.
 * 답에서 이어지는 줄기는 그 답 아래에 한 단 들여 선다. 목차의 들여쓰기와 같은 모양이다.
 */
export function placeFlowMap(
  spine: FlowMapSpine,
  sizeOf: (id: string) => FlowMapSize,
): Map<string, FlowMapPoint> {
  const at = new Map<string, FlowMapPoint>();
  /** 놓은 순서 — 한 묶음을 통째로 내릴 때 그 묶음이 놓은 칸만 골라 옮긴다 */
  const placed: string[] = [];
  const put = (id: string, x: number, y: number) => {
    at.set(id, { x, y });
    placed.push(id);
  };
  const lower = (from: number, by: number) => {
    if (by <= 0) return;
    for (const id of placed.slice(from)) at.get(id)!.y += by;
  };

  /** 줄기의 열 폭 — 그 줄기에 서는 칸(둥근 칸, 질문) 가운데 가장 넓은 것 */
  const columnWidth = (line: FlowMapSpine) =>
    Math.max(
      ...[
        ...(line.startId ? [line.startId] : []),
        ...line.steps.flatMap((step) => [...(step.pillId ? [step.pillId] : []), step.askId]),
      ].map((id) => sizeOf(id).width),
    );

  function placeSpine(line: FlowMapSpine, x: number, y: number) {
    const width = columnWidth(line);
    const centered = (id: string) => x + (width - sizeOf(id).width) / 2;

    let cursor = y;
    let headCenter: number | undefined;
    const pill = (id: string) => {
      put(id, centered(id), cursor);
      headCenter ??= cursor + sizeOf(id).height / 2;
      cursor += sizeOf(id).height + FLOW_MAP_GAP.pill;
    };

    if (line.startId) pill(line.startId);
    for (const step of line.steps) {
      if (step.pillId) pill(step.pillId);
      const block = placeStep(step, x, width, cursor);
      headCenter ??= block.askCenter;
      cursor += block.height + FLOW_MAP_GAP.step;
    }
    return { height: cursor - FLOW_MAP_GAP.step - y, headCenter: headCenter ?? y };
  }

  function placeStep(step: FlowMapStep, x: number, width: number, top: number) {
    const ask = sizeOf(step.askId);
    const resultX = x + width + FLOW_MAP_GAP.link;
    const stepStart = placed.length;

    let cursor = top;
    let firstAnchor: number | undefined;
    for (const branch of step.branches) {
      const result = branch.resultId ? sizeOf(branch.resultId) : undefined;
      let anchor = cursor;
      let bottom = cursor;
      if (result && branch.resultId) {
        put(branch.resultId, resultX, cursor);
        anchor = cursor + result.height / 2;
        bottom = cursor + result.height;
        if (branch.then) {
          /* 이어지는 줄기는 답 아래에, 질문 열에서 한 단 들여 세운다. 답 바로 밑(답과 같은 열)에
             세우면 그 줄기의 답들이 화면 오른쪽 밖으로 밀려, 곁가지마다 옆으로 끌어야 읽힌다 */
          bottom += FLOW_MAP_GAP.nest;
          bottom += placeSpine(branch.then, x + width + FLOW_MAP_GAP.indent, bottom).height;
        }
      } else if (branch.then) {
        const nested = placeSpine(branch.then, resultX, cursor);
        anchor = nested.headCenter;
        bottom = cursor + nested.height;
      }
      firstAnchor ??= anchor;
      cursor = bottom + FLOW_MAP_GAP.branch;
    }

    const branchesBottom = cursor - FLOW_MAP_GAP.branch;
    let askCenter = firstAnchor ?? top + ask.height / 2;
    /* 질문이 첫 답보다 키가 크면 가지를 내려 질문 가운데에 맞춘다 */
    const overTop = Math.max(0, top - (askCenter - ask.height / 2));
    lower(stepStart, overTop);
    askCenter += overTop;
    put(step.askId, x + (width - ask.width) / 2, askCenter - ask.height / 2);
    const bottom = Math.max(branchesBottom + overTop, askCenter + ask.height / 2);
    return { height: bottom - top, askCenter };
  }

  placeSpine(spine, 0, 0);
  return at;
}
