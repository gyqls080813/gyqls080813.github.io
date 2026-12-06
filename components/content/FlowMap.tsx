"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  applyNodeChanges,
  Background,
  BaseEdge,
  Controls,
  EdgeLabelRenderer,
  getSmoothStepPath,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeChange,
  type NodeProps,
  type ReactFlowInstance,
} from "@xyflow/react";
import { buildFlowMap, placeFlowMap, type FlowMapEdge, type FlowMapNode } from "@/lib/flowMap";
import type { TheoryFlow } from "@/lib/theories";
import { useTheme } from "../useTheme";
import InlineText from "./InlineText";
import styles from "./FlowMap.module.css";

/**
 * 큰 순서도 — 가지 끝에서 다시 긴 흐름이 뻗어, 한 화면에 담기지 않는 것을 지도처럼 본다.
 *
 * 홈 그래프와 같은 캔버스(React Flow)다. 끌어서 옮기고, 단추나 손가락 벌리기로 확대한다.
 * 작은 순서도(FlowChart)는 브라우저가 목록을 놓아 주는 대로 그리지만, 이쪽은 가지가 가지를 낳아
 * 그 방법으로는 선이 맞지 않는다. 그래서 칸을 한 번 그려 크기를 재고(React Flow가 잰다),
 * 그 크기로 자리를 계산한다(lib/flowMap의 placeFlowMap). 글꼴이 늦게 와서 크기가 바뀌면 다시 놓는다.
 *
 * 이 파일은 필요한 시트에서만 받는다(FlowMapSlot이 늦게 부른다).
 */

type MapNode = Node<FlowMapNode, FlowMapNode["kind"]>;
type MapEdge = Edge<{ side: FlowMapEdge["side"] }, "map">;

/** 질문에서 나온 선이 위아래로 갈라지는 자리 — 질문 칸 오른쪽 끝에서 이만큼 */
const TRUNK = 26;
/** 선이 꺾이는 모서리의 둥글기 */
const BEND = 6;
/** 처음 보여 줄 때의 배율과 여백 — 글자를 읽을 수 있는 크기로 맨 위부터 */
const START_ZOOM = 0.85;
const START_PAD = 20;
const MIN_ZOOM = 0.06;
const MAX_ZOOM = 1.6;
/** 작은 지도의 크기 — 흐름이 위아래로 아주 길어서 좁고 길게 세운다. 넓으면 캔버스만 가린다 */
const MINI_MAP_SIZE = { width: 52, height: 250 };

/** 선이 닿는 자리. 보이지 않고, 잡히지도 않는다 */
function Ports({ sides }: { sides: readonly ("t" | "b" | "l" | "r")[] }) {
  const at = { t: Position.Top, b: Position.Bottom, l: Position.Left, r: Position.Right };
  return sides.map((side) => (
    <Handle
      key={side}
      id={side}
      type={side === "t" || side === "l" ? "target" : "source"}
      position={at[side]}
      isConnectable={false}
      className={styles.port}
    />
  ));
}

function PillNode({ data }: NodeProps<MapNode>) {
  if (data.kind !== "pill") return null;
  return (
    <div className={styles.pill}>
      <InlineText>{data.label}</InlineText>
      <Ports sides={["t", "b", "l"]} />
    </div>
  );
}

function AskNode({ data }: NodeProps<MapNode>) {
  if (data.kind !== "ask") return null;
  return (
    <div className={styles.askWrap}>
      {/* 마름모는 깎아서 만든다. 깎으면 테두리도 잘리므로 두 겹으로 테두리를 흉내 낸다 */}
      <div className={styles.ask}>
        <div className={styles.askInner}>
          <span>
            <InlineText>{data.label}</InlineText>
          </span>
        </div>
      </div>
      <Ports sides={["t", "b", "l", "r"]} />
    </div>
  );
}

function ResultNode({ data }: NodeProps<MapNode>) {
  if (data.kind !== "result") return null;
  return (
    <div className={styles.result}>
      {data.css && <code className={styles.css}>{data.css}</code>}
      {data.text && (
        <span className={styles.text}>
          <InlineText>{data.text}</InlineText>
        </span>
      )}
      {data.note && (
        <span className={styles.note}>
          <InlineText>{data.note}</InlineText>
        </span>
      )}
      <Ports sides={["l", "b"]} />
    </div>
  );
}

/**
 * 선 — 직각으로 꺾는다. 질문에서 답으로 가는 선은 질문 가까이에서 갈라져, 답 앞의 긴 가로 토막에
 * 답 글자를 얹는다. 기본 선은 글자를 선 한가운데(세로 토막 위)에 두어 가지마다 글이 겹친다.
 */
function MapEdgeLine({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  label,
  markerEnd,
  data,
}: EdgeProps<MapEdge>) {
  const side = data?.side ?? "down";
  const [path] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: BEND,
    ...(side === "branch" ? { centerX: sourceX + TRUNK } : {}),
  });
  const labelAt =
    side === "branch"
      ? { x: (sourceX + TRUNK + targetX) / 2, y: targetY }
      : { x: sourceX, y: (sourceY + targetY) / 2 };
  return (
    <>
      <BaseEdge id={id} path={path} markerEnd={markerEnd} />
      {label && (
        <EdgeLabelRenderer>
          <div
            className={styles.edgeLabel}
            style={{
              transform: `translate(-50%, -50%) translate(${labelAt.x}px, ${labelAt.y}px)`,
            }}
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const nodeTypes = { pill: PillNode, ask: AskNode, result: ResultNode };
const edgeTypes = { map: MapEdgeLine };

/** 작은 지도에서 질문은 진하게, 답은 옅게 — 줄기가 어디로 가는지 보인다 */
const miniMapColor = (node: MapNode) =>
  node.type === "result" ? "var(--border-strong)" : "var(--kind)";

export default function FlowMap({ flow }: { flow: TheoryFlow }) {
  const theme = useTheme();
  const graph = useMemo(() => buildFlowMap(flow), [flow]);

  const [nodes, setNodes] = useState<MapNode[]>(() =>
    graph.nodes.map((node) => ({
      id: node.id,
      type: node.kind,
      position: { x: 0, y: 0 },
      data: node,
    })),
  );
  const edges = useMemo<MapEdge[]>(
    () =>
      graph.edges.map((edge) => ({
        id: edge.id,
        source: edge.from,
        target: edge.to,
        /* 질문에서 답으로 가는 선만 옆으로 나간다. 나머지는 아래로 내려간다 */
        sourceHandle: edge.side === "branch" ? "r" : "b",
        targetHandle: edge.side === "branch" ? "l" : "t",
        type: "map",
        label: edge.label,
        data: { side: edge.side },
        markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 },
      })),
    [graph],
  );

  /* 크기를 잰 값이 들어올 때마다 자리를 다시 정한다. 처음 한 번, 그리고 글꼴이 바뀌어 칸이 달라질 때 */
  const onNodesChange = useCallback(
    (changes: NodeChange<MapNode>[]) =>
      setNodes((current) => {
        const next = applyNodeChanges(changes, current);
        if (!changes.some((change) => change.type === "dimensions")) return next;
        const sizes = new Map(next.map((node) => [node.id, node.measured]));
        if (![...sizes.values()].every((size) => size?.width && size.height)) return next;
        const at = placeFlowMap(graph.spine, (id) => ({
          width: sizes.get(id)?.width ?? 0,
          height: sizes.get(id)?.height ?? 0,
        }));
        return next.map((node) => ({ ...node, position: at.get(node.id) ?? node.position }));
      }),
    [graph],
  );

  /* 자리가 정해졌는가 — 놓기 전에는 모든 칸이 (0, 0)에 겹쳐 있어 보여 주지 않는다 */
  const placed = nodes.some((node) => node.position.x !== 0 || node.position.y !== 0);

  /* 처음에는 맨 위(출발점)를 읽을 수 있는 크기로 보여 준다. 전체 보기는 단추가 한다.
     캔버스가 준비되는 것과 자리가 정해지는 것 가운데 어느 쪽이 먼저일지 몰라, 둘 다 기다린다 */
  const [instance, setInstance] = useState<ReactFlowInstance<MapNode, MapEdge> | null>(null);
  const framed = useRef(false);
  useEffect(() => {
    if (!placed || framed.current || !instance) return;
    framed.current = true;
    void instance.setViewport({ x: START_PAD, y: START_PAD, zoom: START_ZOOM });
  }, [placed, instance]);

  /* 스크롤은 평소에 글을 넘긴다. 지도를 한 번 누른 뒤에는 지도를 옮기고, 밖으로 나가면 다시 글이다.
     처음부터 지도가 스크롤을 가져가면, 글을 내리던 손이 지도 위에서 붙잡힌다 */
  const [active, setActive] = useState(false);

  return (
    <div
      className={placed ? styles.canvas : `${styles.canvas} ${styles.pending}`}
      onPointerDown={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
    >
      <ReactFlow<MapNode, MapEdge>
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        colorMode={theme}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        defaultMarkerColor="var(--kind)"
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        zoomOnDoubleClick={false}
        panOnScroll={active}
        preventScrolling={active}
        onInit={setInstance}
        onNodesChange={onNodesChange}
      >
        <Background bgColor="var(--panel-deep)" color="transparent" />
        <Controls showInteractive={false} position="bottom-left" />
        <MiniMap
          className={styles.miniMap}
          position="bottom-right"
          pannable
          zoomable
          nodeColor={miniMapColor}
          nodeStrokeWidth={0}
          style={MINI_MAP_SIZE}
        />
      </ReactFlow>
    </div>
  );
}
