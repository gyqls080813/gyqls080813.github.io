import { Fragment } from "react";
import type { TheoryFlow, TheoryFlowBranch, TheoryFlowStep } from "@/lib/theories";
import { cx } from "@/lib/util";
import InlineText from "./InlineText";
import styles from "./FlowChart.module.css";

/**
 * 순서도 — 질문(마름모)을 위에서 아래로 묻고, 답마다 오른쪽 가지 끝에 쓸 값(네모)을 둔다.
 *
 * 그림 파일이나 그리기 라이브러리 없이 목록(ol, ul)과 CSS만으로 그린다. 선은 전부 테두리다.
 * 그래서 글자가 길어져도 칸이 따라 늘고, 어두운 판과 밝은 판을 토큰이 그대로 바꿔 준다.
 * 폭이 좁으면 같은 목록을 들여쓴 나무로 바꿔 세운다(FlowChart.module.css의 @container).
 * 화면 낭독기는 이것을 겹친 목록으로 읽는다. 질문, 답, 값이 그 순서로 들린다.
 */
export default function FlowChart({ flow }: { flow: TheoryFlow }) {
  return (
    <figure className={styles.flow}>
      {flow.caption && (
        <figcaption className={styles.caption}>
          <InlineText>{flow.caption}</InlineText>
        </figcaption>
      )}
      <div className={styles.scroll}>
        <ol className={styles.steps}>
          {flow.start && (
            <li className={styles.start}>
              <span className={styles.startLabel}>
                <InlineText>{flow.start}</InlineText>
              </span>
            </li>
          )}
          <Steps steps={flow.steps} />
        </ol>
      </div>
    </figure>
  );
}

/** 질문들을 차례로 — 표지(stage)가 붙은 질문은 그 앞에 둥근 칸을 하나 세운다 */
function Steps({ steps }: { steps: TheoryFlowStep[] }) {
  return steps.map((step, index) => (
    <Fragment key={index}>
      {step.stage && (
        <li className={styles.start}>
          <span className={styles.startLabel}>
            <InlineText>{step.stage}</InlineText>
          </span>
        </li>
      )}
      <Step step={step} last={index === steps.length - 1} />
    </Fragment>
  ));
}

/** 질문 하나와 그 가지들. 마지막 질문이 아니면 아래로 내려가는 표시를 단다 */
function Step({ step, last }: { step: TheoryFlowStep; last: boolean }) {
  return (
    <li className={styles.step}>
      {/* 마름모는 clip-path로 깎는다. 깎으면 테두리도 잘리므로 두 겹으로 테두리를 흉내 낸다 */}
      <div className={styles.ask}>
        <div className={styles.askInner}>
          <span>
            <InlineText>{step.ask}</InlineText>
          </span>
        </div>
      </div>
      <ul className={styles.branches}>
        {step.branches.map((branch, index) => (
          <Branch key={index} branch={branch} />
        ))}
      </ul>
      {!last && (
        <span className={styles.down}>
          <span className={styles.downLabel}>
            {step.down && `${step.down} `}
            <span aria-hidden>↓</span>
          </span>
        </span>
      )}
    </li>
  );
}

/** 가지 하나 — 답, 그 답에 쓰는 값, 그리고 이어 묻는 질문 */
function Branch({ branch }: { branch: TheoryFlowBranch }) {
  return (
    <li className={styles.branch}>
      <span className={styles.link}>
        {branch.when && (
          <span className={styles.when}>
            <InlineText>{branch.when}</InlineText>
          </span>
        )}
      </span>
      {/* 답 칸과 이어 묻는 질문은 한 칸에 담는다. 가지마다 칸 수가 같아야 답 칸의 왼쪽이 줄을 맞춘다 */}
      <div className={styles.target}>
        {(branch.css || branch.text) && (
          <div className={styles.result}>
            {branch.css && <code className={styles.css}>{branch.css}</code>}
            {branch.text && (
              <span className={styles.text}>
                <InlineText>{branch.text}</InlineText>
              </span>
            )}
            {branch.note && (
              <span className={styles.note}>
                <InlineText>{branch.note}</InlineText>
              </span>
            )}
          </div>
        )}
        {branch.then && (
          <ol className={cx(styles.steps, styles.nested)}>
            <Steps steps={branch.then} />
          </ol>
        )}
      </div>
    </li>
  );
}
