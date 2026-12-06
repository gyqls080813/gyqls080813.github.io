/**
 * 본문에 나온 낱말 하나를 따로 풀어 두는 자리.
 *
 * 문단 안에서 풀면 읽던 흐름이 끊긴다. 아는 사람은 건너뛰고 모르는 사람만
 * 들르도록 한 단 들여 둔다.
 */
export type TheoryTerm = {
  term: string;
  body: string;
};

/**
 * 본문과 곁가지로 이어지는 설명 — 낱말 풀이는 아니지만 읽다 보면 궁금해지는 것.
 * 문서에 없는 보충이라 본문에 섞지 않고 "참고"로 따로 세운다.
 */
export type TheoryNote = {
  title: string;
  body: string;
  /** 코드 아래, 블록 맨 끝에 둔다. 기본은 코드 위 */
  bottom?: boolean;
};

/**
 * 코드 조각을 칠할 문법. 적지 않으면 tsx다.
 * 셸 명령은 bash, 그림(←로 그린 커밋 사슬)이나 충돌 표시처럼 문법이 없는 것은 text —
 * tsx로 칠하면 명령어의 낱말이 식별자·연산자 색으로 흩어진다.
 * Vue 단일 파일 컴포넌트(<template>, <script setup>)는 vue — tsx로 칠하면 템플릿 지시어가 그냥 글자가 된다.
 */
export type CodeLang = "tsx" | "bash" | "text" | "html" | "css" | "vue";

/** 지금 값 한 줄 — expr은 작은 창 안에서 계산하는 자바스크립트 식이다 */
export type TheoryLabCheck = { label: string; expr: string };

/**
 * 직접 해 보기 — 독자가 고쳐서 실행하는 HTML과, 그 코드가 들어가는 진짜 작은 창.
 * 작은 창은 public/labs/html/play.html이고 블로그와 같은 출처라, 그 안에서 난 이벤트를
 * 그대로 받아 기록한다(lib/lab/engine). 보기만 하는 code와 달리 눌러서 동작을 확인한다.
 */
export type TheoryLab = {
  /** 처음 코드. 작은 창의 body에 들어간다 */
  html: string;
  /** 작은 창의 높이(px). 기본 160 */
  height?: number;
  /** 해 볼 것 — 코드를 어떻게 바꿔 보면 좋은지 한 줄 */
  tryIt?: string;
  /** 지금 값 — 이벤트가 날 때마다, 그리고 0.4초마다 다시 잰다 */
  checks?: TheoryLabCheck[];
  /** 포커스 이동도 적는다 (tabindex, inert) */
  logFocus?: boolean;
  /** 글자를 칠 때마다 input 이벤트도 적는다 */
  logInput?: boolean;
  /** 작은 창 폭 버튼(px) — 미디어 쿼리, 컨테이너 쿼리처럼 폭에 따라 달라지는 것을 볼 때 */
  widths?: number[];
};

/** 개념 시트의 한 블록 — 라벨 하나에 문단 하나, 필요하면 코드 한 조각과 낱말 풀이, 참고 */
/**
 * 진짜 표 — 코드 블록 안의 글자 표는 한글과 영문의 폭이 달라 칸이 어긋나고,
 * 좁은 화면에서 줄을 바꿀 수 없다. 칸을 나눠 적으면 브라우저가 맞춰 준다.
 */
export type TheoryTable = {
  /** 표 위의 짧은 제목 — 무엇을 견주는 표인지 */
  caption?: string;
  /** 열 제목 */
  head: string[];
  /** 행마다 head와 같은 수의 칸. 첫 칸은 행의 머리로 굵게 그린다. 칸 안의 \n은 줄바꿈 */
  rows: string[][];
};
/**
 * 확인 질문 하나 — 답은 접어 두고 독자가 먼저 떠올린 뒤 펼친다.
 * 읽기만 하면 아는 것 같지만, 꺼내 보려고 애쓴 것이 오래 남는다.
 */
export type TheoryQuiz = { q: string; a: string };

/**
 * 순서도의 가지 하나 — 질문에 이렇게 답하면 이것을 쓴다.
 * 답 칸은 css(코드 글꼴)나 text(말) 가운데 하나이고, 그 답에서 한 번 더 물을 것이 있으면 then에 둔다.
 */
export type TheoryFlowBranch = {
  /** 가지 위에 적는 답 — "예", "세로로". 비우면 선만 긋는다 */
  when?: string;
  /** 그 답에 쓰는 CSS. \n으로 나누면 여러 줄 */
  css?: string;
  /** 코드가 아닌 답 — "기본값 그대로" */
  text?: string;
  /** 답 칸 아래 작은 글 — 블로그에서 몇 곳, 어떤 자리 */
  note?: string;
  /** 이 답에서 이어 묻는 질문들 — 그 답을 골랐을 때만 들어서는 곁가지 흐름 */
  then?: TheoryFlowStep[];
};

/** 순서도의 질문 하나 — 마름모로 그리고, 오른쪽으로 가지를 뻗는다 */
export type TheoryFlowStep = {
  /** 이 질문 앞에 세우는 둥근 칸 — 긴 흐름에서 여기부터 무엇을 묻는지 알리는 표지 */
  stage?: string;
  ask: string;
  branches: TheoryFlowBranch[];
  /** 다음 질문으로 내려가는 답 — 없으면 답과 상관없이 다음 질문도 묻는다 */
  down?: string;
};

/**
 * 순서도 — 질문을 위에서 아래로 차례로 묻고, 답마다 오른쪽에 쓸 값을 둔다.
 * 표는 값을 늘어놓지만 순서도는 '무엇을 먼저 물어야 하는지'를 보여 준다.
 */
export type TheoryFlow = {
  /** 순서도 위의 짧은 제목 */
  caption?: string;
  /** 맨 위 둥근 칸 — 어디서 출발하나 */
  start?: string;
  steps: TheoryFlowStep[];
};

export type TheoryBlock = {
  label: string;
  body: string;
  /** 본문 바로 다음에 그린다 — 본문이 말한 갈림길을 그림으로 */
  flow?: TheoryFlow;
  /**
   * 끌어서 옮기고 확대하는 큰 순서도 — 가지 끝에서 다시 긴 흐름이 뻗는, 한 화면에 안 담기는 것.
   * flow는 글처럼 위에서 아래로 읽고, flowMap은 지도처럼 돌아다니며 본다.
   */
  flowMap?: TheoryFlow;
  /** 본문·참고 다음, 코드 앞에 그린다 */
  tables?: TheoryTable[];
  code?: string;
  /** code 바로 다음 줄에 적는다 — 빌드 스크립트(highlight-code.mjs)가 그 자리에서 읽는다 */
  codeLang?: CodeLang;
  /**
   * HTML 코드 바로 아래에 브라우저가 그린 모습을 붙인다. 스크립트는 돌지 않는다.
   * 코드만 보고 결과를 머릿속으로 그리게 하지 않고, 코드와 결과를 한눈에 견주게 한다.
   */
  preview?: boolean;
  /** 확인 질문 — body 아래에 질문마다 접힌 답을 단다 */
  quiz?: TheoryQuiz[];
  terms?: TheoryTerm[];
  notes?: TheoryNote[];
  /** 코드 다음, 아래 참고 앞에 그린다 */
  lab?: TheoryLab;
};

/**
 * 공식 문서의 절 하나 — 제목은 문서의 번호와 이름을 그대로 쓴다.
 *
 * 문서를 따라 읽는 시트(빠른 시작 등)만 절을 갖는다. 갈래를 소개하는 길잡이
 * 시트는 원래 문서에 절이 없으므로 블록만 늘어놓는다.
 */
export type TheorySection = {
  heading: string;
  blocks: TheoryBlock[];
};

/** 참고한 곳 — 문서를 읽고 쓴 것이니 출처를 남긴다 */
export type TheorySource = {
  label: string;
  href: string;
};

export type Theory = {
  /** 그래프의 이론 노드 id와 동일 */
  id: string;
  name: string;
  /**
   * 그래프 카드와 트리에 쓰는 이름 — name과 다를 때만 적는다.
   * 카드는 좁아서 부제를 떼거나(「1장 · 레이아웃」), 같은 이름의 다른 노드와
   * 구별하려고(「React 개발자 도구」) 줄이거나 늘린다. 그래프 데이터의 label은
   * 이 값(없으면 name)과 같아야 한다 — tests/graph-integrity가 지킨다.
   */
  graphLabel?: string;
  tagline: string;
  /**
   * 핵심 정리 — 제목 바로 아래에 서너 줄로 먼저 보여 준다.
   * 무엇을 얻어 갈지 먼저 알면, 긴 본문을 읽으며 어디에 붙일지가 잡힌다.
   */
  keyPoints?: string[];
  /** 이 개념이 답하는 질문 — 화면을 보여주기 전에 */
  intro: string;
  /** 절이 없는 시트 — 길잡이·총론 */
  blocks?: TheoryBlock[];
  /** 문서를 절 단위로 따라가는 시트 */
  sections?: TheorySection[];
  sources?: TheorySource[];
};

import { reactTheories } from "./react";
import { javascriptTheories } from "./javascript";
import { typescriptTheories } from "./typescript";
import { vueTheories } from "./vue";
import { gitTheories } from "./git";
import { i18nTheories } from "./i18n";
import { renderTheories } from "./render";
import { htmlTheories } from "./html";
import { htmlTagTheories } from "./htmlTags";
import { cssTheories } from "./css";
import { cssRefTheories } from "./cssRef";
import { cssFlowTheories } from "./cssFlow";
import { bundleTheories } from "./bundle";
import { metaTheories } from "./meta";

/**
 * 갈래마다 파일을 나눈다 — 그래프가 React·JS·TS·Vue·Git으로 갈라져 있는 것과 같은 선이다.
 * 목차를 통째로 옮겨 둔 터라 한 파일에 모으면 어느 갈래를 고치는지가 흐려진다.
 */
export const theories: Theory[] = [
  ...reactTheories,
  ...javascriptTheories,
  ...typescriptTheories,
  ...vueTheories,
  ...gitTheories,
  ...i18nTheories,
  ...renderTheories,
  ...htmlTheories,
  ...htmlTagTheories,
  ...cssTheories,
  ...cssRefTheories,
  ...cssFlowTheories,
  ...bundleTheories,
  ...metaTheories,
];

export function getTheory(id: string): Theory | undefined {
  return theories.find((theory) => theory.id === id);
}

/** 확인 질문 블록의 기본 안내 — 이 글이 아니면 블록 본문은 질문들이 기대는 상황 설명이다 */
export const QUIZ_PROMPT = "답을 먼저 떠올려 본 뒤 펼쳐서 맞춰 보세요.";

/** 시트의 확인 질문 — 어느 절의 어느 블록인지(앵커용), 상황 설명, 질문과 답 */
export type TheoryQuizSpot = {
  section?: string;
  label: string;
  lead?: string;
  items: TheoryQuiz[];
};

export function quizOf(theory: Theory): TheoryQuizSpot | undefined {
  const spots = [
    ...(theory.blocks ?? []).map((block) => ({ section: undefined, block })),
    ...(theory.sections ?? []).flatMap((s) => s.blocks.map((block) => ({ section: s.heading, block }))),
  ];
  const spot = spots.find(({ block }) => block.quiz?.length);
  if (!spot) return undefined;
  const { section, block } = spot;
  return {
    section,
    label: block.label,
    lead: block.body && block.body !== QUIZ_PROMPT ? block.body : undefined,
    items: block.quiz!,
  };
}
