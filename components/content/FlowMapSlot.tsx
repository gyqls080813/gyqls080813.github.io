"use client";

import { lazy, Suspense, useSyncExternalStore } from "react";
import type { TheoryFlow } from "@/lib/theories";
import InlineText from "./InlineText";
import styles from "./FlowMap.module.css";

/* 큰 순서도는 쓰는 시트가 몇 안 된다. 모든 시트가 함께 받지 않도록 늦게 부른다 */
const FlowMap = lazy(() => import("./FlowMap"));

/* 브라우저에서만 참이 된다. 캔버스는 칸의 크기를 재야 해서 서버에서는 그릴 것이 없다 */
const subscribeNothing = () => () => {};

/**
 * 큰 순서도가 들어설 자리 — 제목, 높이를 잡아 둔 틀, 쓰는 법 한 줄.
 *
 * 캔버스 자체(FlowMap)는 브라우저에서, 필요할 때 받는다. 그 전에는 같은 높이의 빈 틀이 서 있다.
 * 캔버스는 눈으로 돌아다니며 보는 그림이다. 차례로 읽을 사람을 위해, 쓰는 시트는 같은 질문과 답을
 * 작은 순서도(FlowChart, 목록)로도 실어야 한다.
 */
export default function FlowMapSlot({ flow }: { flow: TheoryFlow }) {
  const inBrowser = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  return (
    <figure className={styles.figure}>
      {flow.caption && (
        <figcaption className={styles.caption}>
          <InlineText>{flow.caption}</InlineText>
        </figcaption>
      )}
      <div className={styles.frame} role="group" aria-label={flow.caption ?? "순서도"}>
        {inBrowser && (
          <Suspense fallback={null}>
            <FlowMap flow={flow} />
          </Suspense>
        )}
      </div>
      <p className={styles.hint}>
        끌어서 옮기고, 왼쪽 아래 단추나 두 손가락 벌리기로 확대합니다. 한 번 누른 뒤에는 스크롤로도
        움직입니다.
      </p>
    </figure>
  );
}
