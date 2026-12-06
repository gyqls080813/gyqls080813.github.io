import type { Theory, TheoryBlock, TheoryFlow, TheoryFlowStep } from ".";

/**
 * 블로그 CSS 순서도 — 이 블로그의 CSS 를 '무엇을 쓸까' 가 아니라 '무엇을 물을까' 로 다시 세운다.
 *
 * CSS 갈래의 열네 장은 MDN 의 순서로 규칙을 적는다. 이 시트는 반대쪽에서 온다. 이미 써 둔 CSS 를
 * 속성별로 세고, 같은 값을 쓴 자리끼리 '왜 이 값을 골랐나' 를 물어 질문으로 묶었다.
 *
 * 숫자는 2026-12-06 에 저장소의 CSS 파일 35 개(app/globals.css 와 CSS 모듈)를 postcss 로 읽어 센 값이다.
 * 속성 선언, 선택자의 가상 클래스와 속성 선택자, @media 와 @container 를 세었다. 이 시트의 순서도를
 * 그리는 CSS(components/content/FlowChart.module.css)는 그 뒤에 더했으므로 숫자에 들어 있지 않다.
 * CSS 를 크게 고친 뒤에는 다시 세어 고쳐야 한다.
 */

const MDN = "https://developer.mozilla.org/en-US/docs/Web/CSS";
const REPO = "https://github.com/gyqls080813/gyqls080813.github.io";

/** 단계별 순서도까지 — 전체 순서도는 이 자료를 엮어 아래에서 만든다 */
const sheet: Theory = {
  id: "css-flow",
  name: "블로그 CSS 순서도",
  tagline: "값을 고르기 전에 질문부터 고른다",
  keyPoints: [
    "이 블로그의 CSS는 파일 35개, 선언 1,727개입니다. 2026년 12월 6일에 세었고, 이 시트의 숫자는 모두 그때 값입니다.",
    "순서도는 값이 아니라 질문으로 그립니다. `display` 값 여섯 개는 '보여 주나', '자식을 어떻게 배치하나', '글줄 안에 두나' 세 질문으로 갈립니다.",
    "`flex`가 70곳으로 가장 많고 `grid`는 4곳입니다. 한 방향으로 늘어놓으면 `flex`, 칸을 부모가 먼저 정하면 `grid`입니다.",
    "색, px 길이, 시간은 모두 토큰 이름으로 씁니다. 그대로 쓰는 것은 `0`, `none` 같은 낱말과 퍼센트, `1fr`, `flex: 1` 같은 개수입니다.",
    "실제로 쓴 것만 담았습니다. 캐스케이드, 마진 병합, BFC, 쌓임 맥락처럼 브라우저가 값을 정하는 규칙은 CSS 갈래의 열네 장이 다룹니다. 끝의 표가 장마다 무엇을 봐야 하는지 알려 줍니다.",
  ],
  intro:
    "CSS 속성은 수백 개지만, 상자 하나를 꾸밀 때 묻는 질문은 아홉 개 안팎입니다. 어떻게 놓나, 띄우나, 크기는 누가 정하나, 어디를 띄우나, 글자는 무슨 역할인가, 무엇을 칠하나, 언제 달라지나, 좁아지면 무엇을 바꾸나, 어떻게 바뀌나입니다.\n\n이 시트는 이 블로그의 CSS를 속성별로 세어 그 질문들 아래에 다시 놓았습니다. `flex`와 `grid` 가운데 무엇을 쓸지, `block`은 언제 쓰는지를 외우는 대신, 실제로 쓴 자리에서 '왜 이 값을 골랐나'를 물어 순서도로 그렸습니다.",
  sections: [
    {
      heading: "전체 지도",
      blocks: [
        {
          label: "순서도 읽는 법",
          body: "마름모는 질문이고, 네모는 그 답에 쓰는 CSS입니다. 가지 위의 글이 답입니다. 아래로 내려가는 화살표는 다음 질문입니다. 화살표 옆에 답이 적혀 있으면 그 답일 때만 내려가고, 화살표만 있으면 답과 상관없이 다음 질문도 묻습니다.\n\n네모 아래 작은 글은 이 블로그에서 그 값을 쓴 곳의 수입니다. 한 곳은 선언 하나입니다. 같은 클래스에 두 번 적었으면 두 곳으로 셉니다.",
          terms: [
            {
              term: "선언",
              body: "`display: flex;`처럼 속성 하나와 값 하나를 짝지은 한 줄입니다. 중괄호 안에 선언을 여러 개 적은 묶음이 규칙입니다.",
            },
            {
              term: "토큰",
              body: "자주 쓰는 값에 붙인 이름입니다. `8px` 대신 `var(--space-2)`라고 씁니다. 값을 바꿀 때 이름을 정한 한 곳만 고치면 됩니다.",
            },
          ],
          tables: [
            {
              caption: "센 것 (2026년 12월 6일)",
              head: ["무엇", "수", "어디서"],
              rows: [
                ["CSS 파일", "35", "`app/globals.css`와 부품마다 하나씩 둔 CSS 모듈"],
                ["규칙", "369", "선택자 하나에 중괄호 하나"],
                ["선언", "1,727", "이 가운데 275개는 토큰을 정하는 줄입니다."],
                ["속성", "100", "나머지 선언 1,452개가 쓰는 속성의 가짓수"],
                ["조건", "20", "`@media` 16개, `@container` 4개"],
              ],
            },
          ],
        },
        {
          label: "상자 하나를 꾸밀 때 묻는 순서",
          body: "아래 아홉 질문이 이 시트의 차례입니다. 위의 둘은 상자를 어디에 놓을지, 가운데 셋은 상자와 글의 크기, 그다음 하나는 겉모습, 아래 셋은 조건과 시간입니다. 모든 답에 걸쳐 있는 토큰은 맨 끝에 따로 둡니다.",
          flow: {
            caption: "질문 아홉 개와 그 질문이 다루는 속성",
            start: "상자 하나",
            steps: [
              {
                ask: "보여 주나, 어떻게 놓나?",
                branches: [{ text: "놓는 방법", note: "`display` 97곳" }],
              },
              {
                ask: "흐름에서 빼서 띄우나?",
                branches: [{ text: "띄우기", note: "`position` 22곳" }],
              },
              {
                ask: "크기는 누가 정하고, 넘치면 어떻게 하나?",
                branches: [{ text: "크기와 넘침", note: "`width` 50곳, `overflow` 18곳" }],
              },
              {
                ask: "어디를 띄우나?",
                branches: [{ text: "간격", note: "`padding` 89곳, `margin` 79곳, `gap` 61곳" }],
              },
              {
                ask: "이 글은 무슨 역할인가?",
                branches: [{ text: "글자", note: "`font-size` 97곳" }],
              },
              {
                ask: "무엇을 칠하나?",
                branches: [{ text: "색과 겉모습", note: "`color` 132곳, `background` 97곳" }],
              },
              {
                ask: "언제 달라지나?",
                branches: [{ text: "상태", note: "`:hover` 규칙 28개" }],
              },
              {
                ask: "좁아지면 무엇을 바꾸나?",
                branches: [{ text: "좁은 화면", note: "조건 20개" }],
              },
              {
                ask: "어떻게 바뀌나?",
                branches: [{ text: "움직임", note: "`transition` 18곳" }],
              },
            ],
          },
        },
      ],
    },

    {
      heading: "놓는 방법",
      blocks: [
        {
          label: "무엇으로 놓을지 고르기",
          body: "`display`는 세 가지를 한꺼번에 정합니다. 상자를 보여 줄지, 안의 자식을 어떻게 배치할지, 상자 자신이 글줄 안에 놓일지입니다. 이 순서로 물으면 값 여섯 개가 한 줄에 섭니다.\n\n`flex`와 `grid`는 둘째 질문에서 갈립니다. 자식을 한 방향으로 늘어놓고 크기를 자식에게 맡기면 `flex`입니다. 칸의 너비를 부모가 먼저 정하고 자식을 거기에 끼우면 `grid`입니다.",
          flow: {
            caption: "`display` 고르기",
            start: "상자 하나",
            steps: [
              {
                ask: "지금 보여 주나?",
                down: "예",
                branches: [{ when: "아니요", css: "display: none", note: "7곳" }],
              },
              {
                ask: "자식 여러 개를 배치하나?",
                down: "아니요",
                branches: [
                  {
                    when: "한 방향으로 늘어놓는다",
                    css: "display: flex",
                    note: "70곳. 글줄 안에 두면 `inline-flex`(2곳)",
                  },
                  { when: "칸을 먼저 정한다", css: "display: grid", note: "4곳" },
                ],
              },
              {
                ask: "글줄 안에 두나?",
                branches: [
                  { when: "아니요", css: "display: block", note: "12곳. 한 줄을 다 차지합니다." },
                  {
                    when: "예, 크기와 위아래 여백도 준다",
                    css: "display: inline-block",
                    note: "1곳",
                  },
                  {
                    when: "예, 그대로 둔다",
                    css: "display: inline",
                    note: "`span`, `a`의 기본값이라 쓰지 않습니다.",
                  },
                ],
              },
            ],
          },
          terms: [
            {
              term: "글줄 안에 둔다",
              body: "글자처럼 앞뒤 글과 한 줄에 나란히 놓인다는 뜻입니다. CSS에서는 인라인이라고 부릅니다. `span`, `a` 같은 인라인 상자는 `width`, `height`와 위아래 `margin`이 듣지 않습니다. `img`, `iframe`, `button`, `textarea`는 글줄 안에 놓여도 크기와 여백이 듣습니다.",
            },
          ],
          tables: [
            {
              caption: "`display` 값과 쓴 까닭",
              head: ["값", "곳", "이 블로그에서 쓴 까닭"],
              rows: [
                ["`flex`", "70", "한 방향 배치입니다. 가로 42곳, 세로 28곳입니다."],
                [
                  "`block`",
                  "12",
                  "12곳 모두 `span`, `a`, `button`, `img`, `iframe`, `textarea`입니다. 원래 글줄 안에 놓이는 태그를 한 줄 차지하게 바꿨습니다.",
                ],
                ["`none`", "7", "6곳이 `@media`, `@container` 안에 있습니다. 좁을 때 숨깁니다."],
                ["`grid`", "4", "4곳 모두 `grid-template-columns`로 칸을 먼저 정합니다."],
                ["`inline-flex`", "2", "칩과 출처 링크입니다. 글줄 안에 놓이면서 안쪽은 가운데로 맞춥니다."],
                ["`inline-block`", "1", "'읽기 전에' 칸의 링크입니다. `a`에 `margin-top`을 주려고 썼습니다."],
                ["`-webkit-box`", "1", "그래프 카드의 제목을 두 줄에서 자르는 데 씁니다."],
              ],
            },
          ],
          notes: [
            {
              title: "div에는 block을 쓸 일이 없습니다",
              body: "`div`, `p`, `section`은 처음부터 `block`입니다. 그래서 `display: block`이 적힌 12곳에는 `div`가 하나도 없습니다. 순서도의 `block` 칸은 '글줄 태그를 바꿀 때만 쓴다'로 읽으면 됩니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "flex 부모에게 묻기",
          body: "`flex`의 속성은 부모에 쓰는 것과 자식에 쓰는 것으로 나뉩니다. 부모에게는 줄을 어떻게 세울지를 묻습니다. 방향, 줄 넘김, 간격, 맞춤, 남는 자리입니다.\n\n가로 줄 42곳 가운데 28곳이 `align-items: center`입니다. 세로 줄 28곳은 27곳이 기본값 그대로입니다. 세로로 쌓을 때는 자식이 가로를 꽉 채우는 기본 동작이 대개 맞기 때문입니다.",
          flow: {
            caption: "부모에 쓰는 것 (`display: flex` 70곳)",
            start: "`flex` 부모",
            steps: [
              {
                ask: "가로로 놓나, 세로로 쌓나?",
                branches: [
                  { when: "가로", text: "기본값 그대로", note: "42곳" },
                  { when: "세로", css: "flex-direction: column", note: "28곳" },
                ],
              },
              {
                ask: "자리가 모자라면 다음 줄로 넘기나?",
                branches: [
                  { when: "예", css: "flex-wrap: wrap", note: "9곳. 태그, 버튼, 출처 묶음" },
                  { when: "아니요", text: "기본값 그대로", note: "61곳" },
                ],
              },
              {
                ask: "사이를 띄우나?",
                branches: [{ when: "예", css: "gap", note: "52곳" }],
              },
              {
                ask: "줄의 직각 방향을 어떻게 맞추나?",
                branches: [
                  { when: "가운데", css: "align-items: center", note: "29곳" },
                  { when: "글자 밑선", css: "align-items: baseline", note: "4곳" },
                  { when: "앞쪽", css: "align-items: flex-start", note: "1곳" },
                  { when: "꽉 채움", text: "기본값 그대로", note: "36곳" },
                ],
              },
              {
                ask: "줄 방향으로 남는 자리를 어떻게 쓰나?",
                branches: [
                  { when: "가운데로 모은다", css: "justify-content: center", note: "6곳" },
                  { when: "양 끝으로 벌린다", css: "justify-content: space-between", note: "1곳" },
                  { when: "끝으로 몬다", css: "justify-content: flex-end", note: "1곳" },
                  { when: "앞에 붙인다", text: "기본값 그대로", note: "62곳" },
                ],
              },
            ],
          },
          terms: [
            {
              term: "줄의 직각 방향",
              body: "가로 줄이면 위아래, 세로 줄이면 좌우입니다. CSS에서는 줄 방향을 주축, 그 직각 방향을 교차축이라고 부릅니다. `justify-content`는 주축을, `align-items`는 교차축을 맡습니다.",
            },
          ],
          notes: [
            {
              title: "justify-content는 8곳뿐입니다",
              body: "`center` 6곳은 모두 `align-items: center`와 함께 써서 아이콘을 버튼 한가운데에 놓습니다. 남는 자리를 나누는 일은 부모의 `justify-content`보다 자식의 `flex: 1`이 더 자주 맡습니다(14곳).",
              bottom: true,
            },
          ],
        },
        {
          label: "flex 자식에게 묻기",
          body: "자식에게는 '자리가 남거나 모자랄 때 너는 어떻게 할 거냐'를 묻습니다. 남는 자리를 갖는 자식은 `flex: 1`, 줄어들면 안 되는 자식은 `flex-shrink: 0`입니다.\n\n상단 바에는 내용이 없는 `div`가 하나 있고 `flex: 1`만 적혀 있습니다. 이 빈 상자가 가운데 자리를 다 차지해서 그 뒤의 버튼을 오른쪽 끝으로 밀어냅니다.",
          flow: {
            caption: "자식에 쓰는 것",
            start: "`flex` 부모 안의 자식",
            steps: [
              {
                ask: "남는 자리를 이 상자가 다 갖나?",
                branches: [{ when: "예", css: "flex: 1", note: "14곳" }],
              },
              {
                ask: "좁아져도 줄어들면 안 되나?",
                branches: [{ when: "예", css: "flex-shrink: 0", note: "21곳. 점, 화살표, 날짜, 개수" }],
              },
              {
                ask: "긴 글이 넘치지 않게 줄어야 하나?",
                branches: [{ when: "예", css: "min-width: 0", note: "17곳" }],
              },
              {
                ask: "혼자만 다르게 맞추나?",
                branches: [{ when: "예", css: "align-self", note: "1곳" }],
              },
            ],
          },
          notes: [
            {
              title: "min-width: 0을 쓰는 까닭",
              body: "flex와 grid의 자식은 기본으로 안에서 가장 긴 낱말보다 좁아지지 않습니다. 긴 주소나 낱말이 있으면 자식이 부모 밖으로 넘칩니다. `min-width: 0`은 이 규칙을 풉니다. 그래야 글이 줄을 바꾸거나 말줄임표로 잘립니다. `flex: 1`을 쓴 14곳 가운데 9곳이 `min-width: 0`을 함께 씁니다. 17곳 가운데 3곳은 grid 자식에 붙어 있습니다.",
            },
            {
              title: "flex-shrink에 0 말고 다른 수를 쓴 곳",
              body: "상단 바의 경로 표시는 지나온 칸에 `flex-shrink: 3`, 지금 칸에 `flex-shrink: 1`을 줍니다. 수가 클수록 더 많이 줄어듭니다. 폭이 모자라면 모든 칸이 함께 줄고, 모자란 만큼을 '원래 너비 × 이 수'의 비율로 나눕니다. 너비가 같다면 지나온 칸이 지금 칸의 세 배만큼 줄어듭니다.",
              bottom: true,
            },
            {
              title: "쓰지 않은 것",
              body: "`order`, `flex-basis`, `align-content`, `margin-left: auto`는 이 블로그에 한 번도 나오지 않습니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "grid의 칸 나누기",
          body: "`grid` 4곳은 모두 세로 칸만 정합니다. 그래서 중심 질문은 '칸을 어떻게 나누나'입니다. 똑같이 나누면 `1fr 1fr`, 앞 칸은 내용만큼 주고 뒤 칸이 나머지를 쓰면 `max-content 1fr`입니다. `1fr 1fr`도 자식에 `min-width: 0`이 있어야 늘 반반입니다. 긴 낱말이 든 칸이 더 넓어지려 하기 때문입니다. 이전 글, 다음 글 링크에 그것이 있습니다.\n\n자식에 쓰는 `grid-column`, `grid-row`, `grid-area`는 이 블로그에 없습니다.",
          flow: {
            caption: "부모에 쓰는 것 (`display: grid` 4곳)",
            start: "`grid` 부모",
            steps: [
              {
                ask: "칸을 어떻게 나누나?",
                branches: [
                  { when: "똑같이", css: "grid-template-columns: 1fr 1fr", note: "1곳" },
                  {
                    when: "앞은 내용만큼, 뒤는 나머지",
                    css: "grid-template-columns: max-content 1fr",
                    note: "2곳",
                  },
                  {
                    when: "앞은 정한 너비, 끝은 나머지",
                    css: "grid-template-columns: 너비 너비 1fr",
                    note: "1곳",
                  },
                ],
              },
              {
                ask: "사이를 띄우나?",
                branches: [{ when: "예", css: "gap", note: "4곳. 칸 사이만이면 `column-gap`" }],
              },
              {
                ask: "칸 안에서 높낮이를 어떻게 맞추나?",
                branches: [{ when: "글자 밑선", css: "align-items: baseline", note: "3곳" }],
              },
              {
                ask: "좁아지면 칸을 바꾸나?",
                branches: [
                  {
                    when: "예",
                    css: "grid-template-columns",
                    note: "2곳. 조건 안에서 다시 씁니다.",
                  },
                ],
              },
            ],
          },
          tables: [
            {
              caption: "`grid`를 쓴 네 곳",
              head: ["어디", "칸 나누기", "쓴 까닭"],
              rows: [
                [
                  "이전 글, 다음 글",
                  "`1fr 1fr`",
                  "두 상자를 같은 너비로 놓습니다. 520px 이하에서는 `1fr`로 바꿔 한 칸에 쌓습니다.",
                ],
                ["확인 질문", "`max-content 1fr`", "번호는 제 너비만큼, 질문 글은 나머지를 다 씁니다."],
                [
                  "본문 목록",
                  "`max-content 1fr`",
                  "번호를 왼쪽에 매답니다. 글이 여러 줄이어도 번호 밑으로 들어가지 않습니다.",
                ],
                [
                  "실험 기록 한 줄",
                  "너비 너비 `1fr`",
                  "시간, 꼬리표, 내용 세 칸입니다. 앞 두 칸의 너비가 고정이라 줄마다 칸이 표처럼 맞습니다.",
                ],
              ],
            },
          ],
          notes: [
            {
              title: "같은 모양을 flex로도 만들었습니다",
              body: "소개 시트의 이력과 수상 한 줄은 '점, 글, 날짜' 모양을 `flex`로 만들었습니다. 자식마다 `flex-shrink: 0`, `flex: 1`, `min-width: 0`을 나눠 적었습니다. 본문 목록은 '번호, 글' 모양을 `grid`로 만들었고, 부모에 `max-content 1fr` 한 줄만 적었습니다. 크기를 자식이 정하느냐 부모가 정하느냐가 바로 이 차이입니다.",
              bottom: true,
            },
            {
              title: "쓰지 않은 것",
              body: "줄 높이를 정하는 `grid-template-rows`, 자식이 여러 칸을 차지하는 `grid-column`, 너비에 따라 칸 수가 저절로 바뀌는 `repeat()`와 `minmax()`, 이름 붙인 영역 `grid-template-areas`는 없습니다. 이 블로그의 CSS만으로는 `grid` 가지가 얇게 나옵니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "block으로 바꾸는 까닭",
          body: "`display: block` 12곳은 모두 원래 `block`이 아닌 태그에 붙어 있습니다. 그래서 여기서는 '왜 바꿨나'를 묻습니다. 줄을 바꾸려고, 너비를 채우려고, 그림 아래 틈을 없애려고, 누르는 범위를 넓히려고, 크기를 주려고입니다.",
          flow: {
            caption: "글줄 태그를 `block`으로 바꿀 때",
            start: "글줄 안에 놓이는 태그",
            steps: [
              {
                ask: "왜 `block`으로 바꾸나?",
                branches: [
                  {
                    when: "줄을 바꿔 따로 놓는다",
                    css: "display: block\nmargin",
                    note: "`span` 3곳. 위나 아래 여백을 함께 줍니다.",
                  },
                  {
                    when: "부모 너비를 꽉 채운다",
                    css: "display: block\nwidth: 100%",
                    note: "5곳. `button`, `textarea`, `img`, `iframe`",
                  },
                  {
                    when: "그림, 틀 아래의 틈을 없앤다",
                    css: "display: block",
                    note: "`img`, `iframe` 3곳",
                  },
                  {
                    when: "누르는 범위를 넓힌다",
                    css: "display: block\npadding",
                    note: "글 목록의 카드 1곳",
                  },
                  {
                    when: "크기를 준다",
                    css: "display: block\nwidth\nheight",
                    note: "점을 그리는 `span` 1곳",
                  },
                ],
              },
              {
                ask: "너비를 묶고 가운데 놓나?",
                branches: [
                  {
                    when: "예",
                    css: "max-width\nmargin: 0 auto",
                    note: "본문 칸 3곳. `div`라 `display`는 쓰지 않습니다.",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "그림 아래의 틈",
              body: "`img`와 `iframe`은 글자처럼 글줄의 밑선 위에 놓입니다. 밑선 아래에는 'g'나 'y'의 꼬리가 내려갈 자리가 있어서, 그림 아래에 몇 픽셀 틈이 생깁니다. `block`으로 바꾸면 글줄이 없어져 틈도 없어집니다. 그림과 틀 세 곳은 '너비 채우기'와 '틈 없애기'에 함께 걸립니다.",
            },
            {
              title: "없어도 되는 두 곳",
              body: "글 시트 뒤의 막은 `position: absolute`인 `a`입니다. `absolute`가 되면 상자가 저절로 `block`처럼 바뀝니다. 시트 양옆의 포트 링크도 `flex` 부모의 자식이라 마찬가지입니다. 그래서 이 두 곳의 `display: block`은 지워도 같습니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "숨기는 세 가지 방법",
          body: "숨길 때는 먼저 '자리까지 없애나'를 묻습니다. 자리까지 없애면 `display: none`, 자리는 남기면 `visibility: hidden`, 서서히 나타나고 사라져야 하면 `opacity: 0`입니다.\n\n`display: none` 7곳 가운데 6곳은 화면 폭 조건 안에 있습니다.",
          flow: {
            caption: "숨기기",
            start: "숨길 상자",
            steps: [
              {
                ask: "자리까지 없애나?",
                down: "예",
                branches: [
                  {
                    when: "자리는 남긴다",
                    css: "visibility: hidden",
                    note: "1곳. 시트가 설 자리를 재는 상자",
                  },
                  {
                    when: "서서히 나타나고 사라진다",
                    css: "opacity: 0",
                    note: "3곳. 모두 `transition`이 붙어 있습니다.",
                  },
                ],
              },
              {
                ask: "언제 숨기나?",
                branches: [
                  {
                    when: "브라우저 창이 좁을 때",
                    css: "@media (max-width: …)\ndisplay: none",
                    note: "4곳",
                  },
                  {
                    when: "상자가 든 틀이 좁을 때",
                    css: "@container (max-width: …)\ndisplay: none",
                    note: "2곳. 시트 너비가 기준입니다.",
                  },
                  {
                    when: "평소에 숨기고 좁을 때만 꺼낸다",
                    css: "display: none",
                    note: "1곳. 조건 안에서 `flex`로 바꿉니다.",
                  },
                ],
              },
            ],
          },
          tables: [
            {
              caption: "`display: none`을 쓴 일곱 곳",
              head: ["무엇을", "언제", "대신 나오는 것"],
              rows: [
                ["시트 양옆의 포트", "창 860px 이하", "상단 바의 메뉴 버튼"],
                ["전체 화면 버튼", "창 720px 이하", "없습니다. 시트가 이미 화면을 다 씁니다."],
                ["지나온 경로", "창 600px 이하", "지금 보는 칸 하나만 남깁니다."],
                ["글자 로고", "시트 화면에서 창 480px 이하", "그림 로고만 남깁니다."],
                ["오른쪽 목차", "시트 1000px 이하", "목차 버튼으로 여는 서랍"],
                ["왼쪽 트리", "시트 640px 이하", "메뉴 버튼으로 여는 서랍"],
                ["메뉴 버튼", "평소", "창 860px 이하에서 나옵니다."],
              ],
            },
          ],
          notes: [
            {
              title: "숨기면 대신하는 것이 있습니다",
              body: "포트가 숨는 860px에서 메뉴 버튼이 나옵니다. 숨긴 것이 하던 일을 다른 무엇이 넘겨받아야 합니다. `none`을 쓸 때 '대신 무엇이 나오나'를 함께 적어 두면 빠뜨린 자리를 찾기 쉽습니다.",
              bottom: true,
            },
          ],
        },
      ],
    },

    {
      heading: "띄우기",
      blocks: [
        {
          label: "무엇을 기준으로 붙이나",
          body: "`absolute`와 `fixed`는 상자를 글의 흐름에서 빼서 다른 것 위에 띄웁니다. 묻는 것은 '무엇을 기준으로 붙이나'입니다. 가까운 기준 상자면 `absolute`, 브라우저 창이면 `fixed`입니다.\n\n`relative` 6곳에는 `top`, `left`, `z-index`가 하나도 없습니다. 자기는 움직이지 않고, 안에 띄울 자식의 기준 노릇만 합니다.",
          flow: {
            caption: "`position` 고르기 (22곳)",
            start: "상자 하나",
            steps: [
              {
                ask: "글의 흐름에서 빼서 띄우나?",
                down: "예",
                branches: [
                  {
                    when: "아니요, 다만 안에 띄울 자식이 있다",
                    css: "position: relative",
                    note: "6곳. 기준 상자가 됩니다.",
                  },
                  {
                    when: "아니요, 다만 스크롤하다 걸리게 한다",
                    css: "position: sticky",
                    note: "쓰지 않습니다. 흐름 안에 그대로 있습니다.",
                  },
                ],
              },
              {
                ask: "무엇을 기준으로 붙이나?",
                branches: [
                  { when: "가까운 기준 상자", css: "position: absolute", note: "12곳" },
                  { when: "브라우저 창", css: "position: fixed", note: "4곳" },
                ],
              },
              {
                ask: "띄운 상자끼리 겹치나?",
                branches: [{ when: "예", css: "z-index", note: "9곳. 값은 모두 토큰입니다." }],
              },
            ],
          },
          terms: [
            {
              term: "기준 상자",
              body: "`absolute` 상자가 `top`, `left`를 재는 출발점입니다. 위로 올라가며 처음 만나는, `position`이 기본값이 아닌 조상입니다. CSS에서는 포함 블록이라고 부릅니다. 그런 조상이 없으면 페이지 맨 위에 놓인 창 크기의 상자가 기준이 됩니다. `position`이 기본값이어도 `transform`이나 `filter`가 있는 조상은 기준이 됩니다.",
            },
          ],
          notes: [
            {
              title: "상단 바는 fixed도 sticky도 아닙니다",
              body: "홈과 시트 화면은 화면 전체를 창 높이의 세로 `flex`로 잡고, 그 안의 상자만 `overflow-y: auto`로 스크롤합니다. 스크롤하는 것이 페이지가 아니라 안쪽 상자라서 바는 제자리에 있습니다. '스크롤해도 남아 있게'에 `position` 없이 답하는 길입니다. 글 목록 화면은 페이지가 통째로 스크롤되어 바도 함께 올라갑니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "기준 상자의 어디에 붙이나",
          body: "`absolute` 12곳은 붙이는 자리로 넷으로 나뉩니다. 기준 상자를 꽉 덮거나, 모서리에 붙이거나, 한가운데에 놓거나, 한쪽 가장자리의 세로 가운데에 놓습니다.",
          flow: {
            caption: "`position: absolute`의 자리 (12곳)",
            start: "`absolute` 상자",
            steps: [
              {
                ask: "기준 상자의 어디에 붙이나?",
                branches: [
                  { when: "꽉 덮는다", css: "inset: 0", note: "4곳. 시트와 서랍 뒤의 막, 뒤에 깔린 그래프, 펼친 시트의 내용" },
                  {
                    when: "모서리",
                    css: "top, right, bottom, left 가운데 둘",
                    note: "2곳. 그래프의 정렬 버튼. 다른 한 곳은 지금 쓰지 않는 규칙입니다.",
                  },
                  {
                    when: "한가운데",
                    css: "top: 50%\nleft: 50%\ntransform: translate(-50%, -50%)",
                    note: "1곳. 글 시트",
                  },
                  {
                    when: "한쪽 가장자리의 세로 가운데",
                    css: "top: 50%\ntransform: translateY(-50%)",
                    note: "3곳. 시트 양옆의 포트와 말풍선",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "나머지 두 곳",
              body: "서랍은 `top: 0`과 `bottom: 0`으로 위아래를 채운 옆 판입니다. 그래프의 맞춤 선은 CSS에 위치 값이 없고, 끌 때마다 자바스크립트가 자리를 정합니다.",
            },
            {
              title: "가운데 놓기는 세 번 나옵니다",
              body: "`flex`에서는 `align-items: center`, `block`에서는 `max-width`와 `margin: 0 auto`, `absolute`에서는 `50%`와 `translate`입니다. 같은 '가운데'라도 상자를 놓는 방법에 따라 쓰는 속성이 다릅니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "겹치는 순서",
          body: "`z-index` 9곳은 모두 `absolute`나 `fixed` 상자에 붙어 있고, 값은 숫자 대신 이름으로 씁니다. 이름을 층으로 묶으면 넷입니다. `fixed` 4곳은 모두 `z-index`가 있습니다. 창 전체 위에 뜨는 상자는 누가 위인지를 꼭 정해야 하기 때문입니다.",
          tables: [
            {
              caption: "`z-index` 토큰의 네 층",
              head: ["층", "토큰과 값", "무엇"],
              rows: [
                ["살짝 위", "`--z-raised` 2", "소개 시트의 닫기 버튼 규칙입니다. 지금은 이 규칙을 쓰는 요소가 없습니다."],
                [
                  "그래프 조작",
                  "`--z-graph-controls` 5\n`--z-ports` 6\n`--z-graph-guide` 10",
                  "정렬 버튼, 시트 양옆의 포트, 맞춤 선",
                ],
                [
                  "펼친 시트",
                  "`--z-expand-scrim` 70\n`--z-expand-card` 71\n`--z-expand-ports` 72",
                  "홈에서 노드를 눌렀을 때의 막, 시트, 포트",
                ],
                ["서랍", "`--z-drawer` 100", "좁은 화면의 메뉴와 목차"],
              ],
            },
          ],
        },
      ],
    },

    {
      heading: "크기와 넘침",
      blocks: [
        {
          label: "크기를 누가 정하나",
          body: "너비와 높이는 '누가 정하나'로 갈립니다. 부모에 맞추면 `100%`, 정한 값이면 토큰, 내용에 맡기되 끝을 두면 `max-width`입니다. 정한 값은 점, 아이콘, 버튼 같은 작은 조각에만 씁니다.",
          flow: {
            caption: "너비와 높이",
            start: "상자 하나",
            steps: [
              {
                ask: "크기를 누가 정하나?",
                branches: [
                  {
                    when: "부모에 맞춘다",
                    css: "width: 100%\nheight: 100%",
                    note: "13곳, 7곳",
                  },
                  {
                    when: "정한 값",
                    css: "width: var(--space-…)",
                    note: "점, 아이콘, 버튼",
                  },
                  {
                    when: "내용에 맡기되 끝을 둔다",
                    css: "max-width\nmax-height",
                    note: "8곳, 8곳",
                  },
                  {
                    when: "줄어들 수 있게 푼다",
                    css: "min-width: 0\nmin-height: 0",
                    note: "17곳, 5곳",
                  },
                  {
                    when: "창 높이에 맞춘다",
                    css: "height: var(--size-screen)\nheight: var(--size-screen-dynamic)",
                    note: "화면 뼈대 3곳. 한 곳은 `min-height`입니다.",
                  },
                ],
              },
              {
                ask: "그림이 상자와 비율이 다르면?",
                branches: [
                  {
                    when: "상자를 채우고 넘치는 쪽을 자른다",
                    css: "object-fit: cover",
                    note: "1곳. 본문 그림",
                  },
                  {
                    when: "다 보이게 줄인다",
                    css: "object-fit: contain",
                    note: "1곳. 넓은 그림",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "높이를 두 줄로 적는 까닭",
              body: "`--size-screen`은 `100vh`, `--size-screen-dynamic`은 `100dvh`입니다. 휴대폰에서는 주소 표시줄이 들어갔다 나오면서 보이는 높이가 달라집니다. `dvh`는 지금 보이는 높이를 따릅니다. `dvh`를 모르는 브라우저는 뒤의 줄을 버리고 앞의 `vh`를 씁니다.",
              bottom: true,
            },
            {
              title: "너비에 테두리와 안쪽 여백이 들어갑니다",
              body: "`globals.css`가 모든 요소에 `box-sizing: border-box`를 줍니다. 그래서 `width: 100%`에 `padding`을 더해도 상자가 부모 밖으로 나가지 않습니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "글이 넘칠 때",
          body: "글이 상자보다 길면 줄을 바꿀지, 자를지를 정합니다. 본문은 줄을 바꾸고 긴 낱말도 끊습니다. 이름표나 경로처럼 한 줄이어야 하는 글은 말줄임표로 자릅니다.",
          flow: {
            caption: "긴 글",
            start: "글이 든 상자",
            steps: [
              {
                ask: "글이 넘치면 어떻게 하나?",
                branches: [
                  {
                    when: "다음 줄로 넘기고 긴 낱말도 끊는다",
                    css: "overflow-wrap: break-word",
                    note: "7곳",
                  },
                  {
                    when: "주소처럼 긴 글은 어디서든 끊는다",
                    css: "overflow-wrap: anywhere",
                    note: "4곳",
                  },
                  {
                    when: "한 줄로만 둔다",
                    css: "white-space: nowrap",
                    note: "13곳. 5곳은 아래의 말줄임과 함께 씁니다.",
                  },
                  {
                    when: "한 줄로 두고 …으로 자른다",
                    css: "white-space: nowrap\noverflow: hidden\ntext-overflow: ellipsis",
                    note: "5곳. 셋을 함께 써야 합니다.",
                  },
                  {
                    when: "두 줄까지만 보인다",
                    css: "-webkit-line-clamp: 2",
                    note: "1곳. 그래프 카드의 제목. `display: -webkit-box`, `-webkit-box-orient: vertical`, `overflow: hidden`과 함께 써야 합니다.",
                  },
                  {
                    when: "적어 둔 줄바꿈만 살린다",
                    css: "white-space: pre-line",
                    note: "2곳. 본문 문단과 표의 칸",
                  },
                  {
                    when: "적힌 그대로 둔다",
                    css: "white-space: pre",
                    note: "2곳. 코드",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "break-word와 anywhere의 차이",
              body: "둘 다 줄에 안 들어가는 긴 낱말을 끊습니다. 다른 점은 상자의 가장 좁은 너비를 잴 때입니다. `anywhere`는 끊을 수 있는 자리를 그 계산에 넣습니다. 그래서 flex 자식이나 표의 칸이 긴 주소 하나 때문에 넓어지지 않습니다.",
              bottom: true,
            },
            {
              title: "한글은 낱말 가운데에서 끊지 않습니다",
              body: "`body`에 `word-break: keep-all`이 있습니다. 한글은 기본으로 글자마다 줄을 바꿀 수 있어서 낱말이 두 줄로 갈라집니다. `keep-all`은 한글 낱말 가운데에서는 줄을 바꾸지 않게 합니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "상자가 넘칠 때",
          body: "내용이 상자보다 크면 잘라내거나 스크롤합니다. 가로 스크롤 3곳은 코드와 표입니다. 좁은 화면에서 시트 전체가 옆으로 밀리지 않도록, 넓은 것만 제 상자 안에서 밀리게 했습니다.\n\n세로로 스크롤하는 4곳 가운데 3곳은 `scrollbar-gutter: stable`을 함께 씁니다. 스크롤 막대가 생겼다 없어져도 글의 폭이 흔들리지 않습니다.",
          flow: {
            caption: "큰 내용",
            start: "내용이 든 상자",
            steps: [
              {
                ask: "상자가 넘치면 어떻게 하나?",
                branches: [
                  { when: "잘라낸다", css: "overflow: hidden", note: "11곳" },
                  {
                    when: "세로로 스크롤한다",
                    css: "overflow-y: auto",
                    note: "4곳. 본문, 트리, 목차, 실험 기록",
                  },
                  { when: "가로로 스크롤한다", css: "overflow-x: auto", note: "3곳. 코드와 표" },
                ],
              },
            ],
          },
        },
      ],
    },

    {
      heading: "간격, 글자, 색",
      blocks: [
        {
          label: "어디를 띄우나",
          body: "간격은 '누구와 누구 사이인가'로 갈립니다. 테두리와 내용 사이는 `padding`, 형제 사이는 `gap`, 앞뒤 상자와의 사이는 `margin`입니다.\n\n`margin`은 아래쪽만 미는 꼴과 `margin-top`이 대부분입니다. 옆으로 띄우는 일은 `gap`이 맡습니다. 값은 모두 `--space-*` 토큰이고, 블로그 전체에서 329번 나옵니다.\n\n한쪽만 띄울 때는 `padding-left`, `padding-top`, `padding-right`, `padding-bottom`, `margin-top`, `margin-bottom`, `margin-left`처럼 방향을 붙여 적습니다. 순서도의 수는 이것들을 합친 값입니다.",
          flow: {
            caption: "간격",
            start: "상자 하나",
            steps: [
              {
                ask: "어디를 띄우나?",
                branches: [
                  { when: "상자 안쪽", css: "padding", note: "89곳" },
                  { when: "형제 사이", css: "gap", note: "61곳. `flex`, `grid`의 자식끼리" },
                  { when: "상자 바깥", css: "margin", note: "79곳" },
                ],
              },
              {
                ask: "`margin`으로 무엇을 하나?",
                branches: [
                  { when: "기본 여백을 지운다", css: "margin: 0", note: "11곳" },
                  { when: "아래쪽만 민다", css: "margin: 0 0 X", note: "가장 흔한 꼴입니다." },
                  { when: "가운데 놓는다", css: "margin: 0 auto", note: "4곳" },
                  { when: "살짝 당긴다", css: "margin: calc(X * -1)", note: "5곳. 눈으로 맞추려고 조금 당깁니다." },
                ],
              },
            ],
          },
          notes: [
            {
              title: "휴대폰 화면의 파인 자리",
              body: "서랍은 `padding`에 `env(safe-area-inset-bottom)` 같은 값을 3곳에 씁니다. 화면 모서리가 둥글거나 카메라 자리가 파인 휴대폰에서 내용을 그만큼 안으로 들이려는 값입니다. 이 값은 페이지가 화면 끝까지 그리도록 `viewport-fit=cover`를 켰을 때만 0보다 커집니다. 이 블로그는 그 설정을 켜지 않아서 지금은 0입니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "글자의 역할과 굵기",
          body: "글자 크기는 '이 글이 무슨 역할인가'로 정합니다. 본문, 제목, 화면 부품의 글자, 코드입니다. `font-size` 97곳 가운데 96곳이 토큰입니다.\n\n`--fs-caption`이 32곳, `--fs-ui-sm`이 20곳입니다. 버튼, 이름표, 날짜 같은 작은 부품 글자가 절반을 넘습니다. 본문 크기는 본문을 그리는 몇 곳에서만 정합니다.\n\n굵기는 `font-weight`, 글꼴은 `font-family`, 글자 사이는 `letter-spacing`에 적습니다. 셋 다 값은 토큰입니다.",
          flow: {
            caption: "글자",
            start: "글 한 줄",
            steps: [
              {
                ask: "이 글은 무슨 역할인가?",
                branches: [
                  { when: "본문", css: "--fs-body\n--fs-lead", note: "읽는 글자 크기 설정을 따릅니다." },
                  {
                    when: "제목",
                    css: "--fs-title\n--fs-h2",
                    note: "굵게, 글자 사이는 좁게",
                  },
                  {
                    when: "화면 부품",
                    css: "--fs-ui\n--fs-ui-sm\n--fs-caption",
                    note: "60곳. 버튼, 이름표, 날짜",
                  },
                  { when: "코드", css: "--fs-code\n--fs-code-inline", note: "3곳" },
                ],
              },
              {
                ask: "얼마나 굵게 하나?",
                branches: [
                  { when: "조금", css: "--fw-medium", note: "8곳" },
                  { when: "이름표만큼", css: "--fw-semibold", note: "28곳" },
                  { when: "제목만큼", css: "--fw-bold", note: "12곳" },
                ],
              },
              {
                ask: "글꼴을 바꾸나?",
                branches: [
                  {
                    when: "아니요",
                    text: "물려받은 그대로",
                    note: "`body`에 `--font-sans`를 한 번 정했습니다.",
                  },
                  { when: "코드", css: "font-family: var(--font-mono)", note: "6곳" },
                  {
                    when: "큰 제목과 로고",
                    css: "font-family: var(--font-display)",
                    note: "4곳",
                  },
                ],
              },
              {
                ask: "글자 사이를 바꾸나?",
                branches: [
                  {
                    when: "이름표는 조금 벌린다",
                    css: "letter-spacing: var(--ls-label)",
                    note: "9곳",
                  },
                  {
                    when: "작은 제목은 조금 좁힌다",
                    css: "letter-spacing: var(--ls-heading)",
                    note: "5곳",
                  },
                  {
                    when: "큰 제목은 더 좁힌다",
                    css: "letter-spacing: var(--ls-title)",
                    note: "3곳",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "줄 높이는 글자 크기와 짝입니다",
              body: "`line-height` 33곳은 모두 토큰이고, 이름이 글자 크기와 맞물립니다. `--fs-body`에는 `--lh-body`, `--fs-ui`에는 `--lh-ui`를 씁니다. 크기만 바꾸고 줄 높이를 그대로 두면 줄 사이가 답답해지거나 벌어집니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "글줄 다듬기",
          body: "글자를 정한 다음에는 글줄을 다듬습니다. 어느 쪽에 붙일지, 밑줄을 둘지, 숫자의 폭을 맞출지입니다.\n\n`text-align: left`가 6곳이나 되는 까닭은 기본이 왼쪽이 아닌 태그가 있어서입니다. `button`의 글과 표의 제목 칸(`th`, `caption`)은 기본이 가운데입니다.",
          flow: {
            caption: "글줄",
            start: "글 한 줄",
            steps: [
              {
                ask: "어느 쪽에 붙이나?",
                branches: [
                  { when: "왼쪽", css: "text-align: left", note: "6곳. 표의 칸과 버튼" },
                  { when: "가운데", css: "text-align: center", note: "2곳. 그림 설명, 꼬리표" },
                  { when: "오른쪽", css: "text-align: right", note: "2곳. 다음 글 링크, 걸린 시간" },
                ],
              },
              {
                ask: "밑줄을 어떻게 하나?",
                branches: [
                  {
                    when: "링크의 밑줄을 지운다",
                    css: "text-decoration: none",
                    note: "7곳. 카드, 로고, 출처 링크",
                  },
                  {
                    when: "밑줄을 긋는다",
                    css: "text-decoration: underline\ntext-underline-offset",
                    note: "2곳. 글 안에 섞인 링크",
                  },
                ],
              },
              {
                ask: "숫자가 줄마다 맞아야 하나?",
                branches: [
                  {
                    when: "예",
                    css: "font-variant-numeric: tabular-nums",
                    note: "4곳. 날짜와 번호",
                  },
                ],
              },
            ],
          },
        },
        {
          label: "무엇을 칠하나",
          body: "색은 '무엇을 칠하나'로 먼저 갈리고, 고른 것마다 한 번 더 묻습니다. 글자는 얼마나 눈에 띄어야 하는지, 바탕은 어느 층인지, 테두리는 어디에 긋는지, 모서리는 얼마나 둥근지입니다. `color` 132곳 가운데 131곳이 토큰입니다.\n\n바탕은 층으로 고릅니다. 맨 아래가 `--bg`, 그 위의 시트와 상단 바가 `--bg-elevated`, 시트 안의 칸이 `--panel-deep`, 단추와 작은 상자가 `--panel`과 `--surface-*`입니다. 그림자는 주로 시트, 서랍, 그래프 카드처럼 떠 있는 상자에 씁니다. 포트의 테두리 고리와 접힌 틀의 겹친 종이도 `box-shadow`로 그립니다.",
          flow: {
            caption: "색과 겉모습",
            start: "상자 하나",
            steps: [
              {
                ask: "무엇을 칠하나?",
                branches: [
                  { when: "글자", css: "color", note: "132곳" },
                  { when: "바탕", css: "background", note: "97곳" },
                  { when: "테두리", css: "border", note: "사방 46곳, 한쪽만 33곳" },
                  { when: "모서리", css: "border-radius", note: "60곳" },
                  { when: "그림자", css: "box-shadow", note: "7곳" },
                ],
              },
              {
                ask: "글자가 얼마나 눈에 띄어야 하나?",
                branches: [
                  { when: "가장 또렷하게", css: "--text-strong", note: "14곳. 제목" },
                  { when: "보통", css: "--text\n--text-body", note: "28곳" },
                  { when: "한 걸음 물러나게", css: "--text-soft\n--muted", note: "41곳" },
                  { when: "흐리게", css: "--faint", note: "14곳" },
                  { when: "글의 종류를 나타낸다", css: "--kind-text", note: "17곳" },
                ],
              },
              {
                ask: "바탕은 어느 층인가?",
                branches: [
                  { when: "화면 바닥과 시트", css: "--bg\n--bg-elevated", note: "8곳. 상단 바, 시트, 서랍" },
                  { when: "시트 안의 칸과 단추", css: "--panel-deep\n--panel", note: "16곳. 코드, 표, 카드" },
                  {
                    when: "칸 안의 작은 상자",
                    css: "--surface-inset\n--surface-node\n--surface-node-hover",
                    note: "26곳",
                  },
                  {
                    when: "글의 종류로 옅게 칠한다",
                    css: "--kind-wash\n--kind-surface\n--kind-surface-strong",
                    note: "9곳. 핵심 정리 칸, 칩, 그래프의 틀",
                  },
                ],
              },
              {
                ask: "테두리를 어디에 긋나?",
                branches: [
                  { when: "사방", css: "border", note: "46곳. 상자를 그립니다." },
                  { when: "왼쪽에 굵게", css: "border-left", note: "13곳. 참고 칸, 실험 칸" },
                  {
                    when: "아래나 위에 가늘게",
                    css: "border-bottom\nborder-top",
                    note: "11곳, 6곳. 구분선",
                  },
                  { when: "오른쪽", css: "border-right", note: "3곳. 옆 칸의 경계" },
                  { when: "색만 바꾼다", css: "border-color", note: "15곳. 9곳이 `:hover`입니다." },
                ],
              },
              {
                ask: "모서리를 얼마나 둥글게 하나?",
                branches: [
                  {
                    when: "작은 조각",
                    css: "--radius-xs\n--radius-sm",
                    note: "15곳. 인라인 코드, 작은 단추",
                  },
                  { when: "상자", css: "--radius-md\n--radius-lg", note: "18곳" },
                  { when: "큰 판", css: "--radius-xl\n--radius-2xl", note: "7곳. 카드, 시트" },
                  { when: "알약 모양", css: "--radius-pill", note: "9곳. 칩, 출처 링크" },
                  { when: "동그라미", css: "--radius-round", note: "4곳. 점" },
                ],
              },
            ],
          },
          notes: [
            {
              title: "한쪽만 긋는 테두리",
              body: "`border-left` 13곳에는 참고 칸과 실험 칸 왼쪽의 굵은 줄이 들어 있습니다. `border-bottom` 11곳은 대부분 구분선입니다. 사방을 두르는 테두리는 상자를, 한쪽 테두리는 줄을 그립니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "브라우저 기본 모양 지우기",
          body: "`button`, `a`, `ul`, `p` 같은 태그에는 브라우저가 미리 모양을 붙여 둡니다. 여백, 테두리, 바탕, 점, 글꼴입니다. 이런 태그를 꾸밀 때는 그 모양부터 지웁니다. 버튼 하나에 `padding: 0`, `border: none`, `background: none`, `font-family: inherit`가 함께 붙는 까닭입니다.",
          flow: {
            caption: "기본 모양 지우기",
            start: "브라우저가 모양을 붙여 둔 태그",
            steps: [
              {
                ask: "무엇을 지우나?",
                branches: [
                  { when: "바깥 여백", css: "margin: 0", note: "11곳. 문단, 목록, 그림 칸" },
                  { when: "안쪽 여백", css: "padding: 0", note: "11곳. 버튼, 목록" },
                  {
                    when: "테두리",
                    css: "border: none",
                    note: "12곳. 버튼, 틀. `0`으로 적은 5곳도 셌습니다.",
                  },
                  { when: "바탕", css: "background: none", note: "10곳. 대부분 버튼" },
                  { when: "목록의 점과 번호", css: "list-style: none", note: "4곳" },
                  {
                    when: "따로 정해진 글꼴",
                    css: "font-family: inherit\nfont: inherit",
                    note: "5곳, 3곳. 버튼과 입력 칸",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "버튼은 둘레의 글꼴을 따르지 않습니다",
              body: "글꼴은 보통 부모에서 물려받습니다. 그런데 `button`, `input`, `textarea`는 브라우저가 글꼴을 따로 정해 둬서 둘레의 글과 다르게 나옵니다. `globals.css`가 이 태그들에 `font-family: inherit`를 한 번 줍니다. `font: inherit`는 크기와 굵기까지 함께 물려받습니다.",
              bottom: true,
            },
          ],
        },
      ],
    },

    {
      heading: "상태, 좁은 화면, 움직임",
      blocks: [
        {
          label: "무엇을 고르나",
          body: "꾸미기 전에 어느 요소에 적을지를 고릅니다. 이 블로그의 선택자 397개 가운데 257개가 클래스 하나입니다. CSS 모듈이 클래스 이름을 파일마다 따로 만들어 주므로, 선택자를 길게 써서 범위를 좁힐 일이 적습니다.\n\n나머지는 '부품 안의 무엇'을 고릅니다. 안쪽의 것, 바로 아래 자식, 바로 뒤의 형제, 마지막 것, 요소에 덧붙인 조각입니다. `!important`와 중첩(`&`)은 한 번도 쓰지 않았습니다.",
          flow: {
            caption: "선택자",
            start: "꾸밀 요소",
            steps: [
              {
                ask: "무엇을 고르나?",
                branches: [
                  { when: "부품 하나", css: ".card", note: "257개. 클래스 하나" },
                  { when: "부품 안쪽의 것", css: ".buttons button", note: "44개. 자손" },
                  { when: "바로 아래 자식만", css: ".breadcrumb > span", note: "8개" },
                  {
                    when: "바로 뒤에 오는 형제",
                    css: ".part + .part",
                    note: "5개. 칸과 칸 사이에만 선을 긋습니다.",
                  },
                  {
                    when: "마지막 것, 무엇이 아닌 것",
                    css: ":last-child\n:not()",
                    note: "2개, 1개. 표의 마지막 줄 선을 지우고, 지금 칸이 아닌 경로를 숨깁니다.",
                  },
                  {
                    when: "요소에 덧붙인 조각",
                    css: "::before\n::marker",
                    note: "2개, 2개. 제목 앞 막대, 목록의 번호",
                  },
                  {
                    when: "태그 이름으로",
                    css: "h1, h2, h3, h4",
                    note: "17개. `globals.css`가 기본 모양을 정합니다.",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "쓰지 않은 것",
              body: "뒤에 오는 형제를 모두 고르는 `~`, 선택자를 묶는 `:is()`와 `:where()`, 자식을 보고 부모를 고르는 `:has()`는 이 블로그에 없습니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "언제 달라지나",
          body: "상태는 '언제 달라지나'를 선택자에 적습니다. 마우스를 올렸을 때는 `:hover`, 켜짐과 꺼짐은 `aria-pressed` 같은 속성, 종류는 `data-kind` 같은 속성입니다.\n\n`:hover` 규칙 28개가 바꾸는 것은 `color` 14곳, `background` 14곳, `border-color` 9곳입니다. 크기나 자리는 바꾸지 않습니다. 마우스를 올렸다고 옆의 것이 밀리면 안 되기 때문입니다.",
          flow: {
            caption: "상태",
            start: "상자 하나",
            steps: [
              {
                ask: "언제 달라지나?",
                branches: [
                  { when: "마우스를 올렸을 때", css: ":hover", note: "규칙 28개" },
                  {
                    when: "초점을 보여 줘야 할 때",
                    css: ":focus-visible",
                    note: "규칙 1개. 키보드로 옮겨 왔을 때입니다. 글을 입력하는 칸은 마우스로 눌러도 해당합니다.",
                  },
                  { when: "누르고 있을 때", css: ":active", note: "규칙 1개" },
                  {
                    when: "켜짐과 꺼짐이 있을 때",
                    css: '[aria-pressed="true"]\n[aria-expanded="true"]\n[data-active="true"]',
                    note: "3곳",
                  },
                  {
                    when: "종류에 따라",
                    css: '[data-kind="…"]\n[data-tag="…"]\n[data-size="…"]',
                    note: "7곳, 6곳, 3곳",
                  },
                ],
              },
              {
                ask: "누를 수 있나?",
                branches: [
                  { when: "예", css: "cursor: pointer", note: "17곳" },
                  { when: "눌리면 안 된다", css: "pointer-events: none", note: "6곳" },
                ],
              },
            ],
          },
          notes: [
            {
              title: "초점 테두리는 브라우저 것을 그대로 씁니다",
              body: "`:focus-visible`은 실험 칸의 코드 입력 한 곳뿐입니다. `outline: none`이 어디에도 없어서, 나머지 버튼과 링크는 브라우저가 그리는 기본 초점 테두리가 그대로 나옵니다.",
            },
          ],
        },
        {
          label: "좁아지면 무엇을 바꾸나",
          body: "조건은 '무엇에 따라 바꾸나'와 '무엇을 바꾸나' 두 질문입니다. 창 너비는 `@media`, 부품이 놓인 틀의 너비는 `@container`입니다.\n\n너비 조건은 모두 `max-width`입니다. 넓은 화면을 기본으로 쓰고, 좁을 때만 덮어씁니다. 틀 너비를 쓰려면 틀에 `container-type: inline-size`가 있어야 합니다. 글 시트와 홈의 펼친 시트 두 곳입니다.",
          flow: {
            caption: "조건",
            start: "상자 하나",
            steps: [
              {
                ask: "무엇에 따라 바꾸나?",
                branches: [
                  { when: "브라우저 창 너비", css: "@media (max-width: …)", note: "12개" },
                  { when: "부품이 놓인 틀의 너비", css: "@container (max-width: …)", note: "4개" },
                  { when: "손가락으로 누르는 기기", css: "@media (pointer: coarse)", note: "3개" },
                  {
                    when: "움직임을 줄여 달라는 설정",
                    css: "@media (prefers-reduced-motion: reduce)",
                    note: "1개",
                  },
                ],
              },
              {
                ask: "좁아지면 무엇을 바꾸나?",
                branches: [
                  { when: "숨기거나 꺼낸다", css: "display", note: "7곳" },
                  { when: "여백을 줄인다", css: "padding\ngap", note: "8곳" },
                  { when: "칸을 줄인다", css: "grid-template-columns", note: "2곳" },
                  { when: "가로를 세로로 바꾼다", css: "flex-direction: column", note: "1곳" },
                  { when: "크기를 바꾼다", css: "width\nheight", note: "5곳" },
                ],
              },
            ],
          },
          tables: [
            {
              caption: "쓰는 폭 기준",
              head: ["조건", "값(px)", "기준"],
              rows: [
                ["`@media`", "480, 520, 600, 720, 860", "브라우저 창"],
                ["`@container`", "520, 640, 760, 1000", "글 시트, 펼친 시트"],
              ],
            },
          ],
          notes: [
            {
              title: "손가락으로 누르는 기기",
              body: "`pointer: coarse` 조건 3개는 버튼의 크기, `padding`, 글자를 키웁니다. 손가락은 마우스 화살표보다 넓어서, 누르는 자리가 넉넉해야 옆의 것을 잘못 누르지 않습니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "어떻게 바뀌나",
          body: "움직임은 셋으로 갈립니다. 값이 바뀔 때 부드럽게 잇는 `transition`, 나타날 때 한 번 재생하는 `animation`, 자리는 그대로 두고 옮기거나 돌리는 `transform`입니다.\n\n`transition` 18곳은 대부분 `:hover`의 색 변화에 붙습니다. `animation`은 서랍 세 곳뿐입니다.",
          flow: {
            caption: "움직임",
            start: "상자 하나",
            steps: [
              {
                ask: "어떻게 바뀌나?",
                branches: [
                  {
                    when: "값이 바뀔 때 부드럽게",
                    css: "transition",
                    note: "18곳. 색, 바탕, 테두리 색이 대부분입니다.",
                  },
                  {
                    when: "나타날 때 한 번 재생한다",
                    css: "animation\n@keyframes",
                    note: "3곳. 서랍과 그 뒤의 막",
                  },
                  {
                    when: "자리는 그대로 두고 옮기거나 돌린다",
                    css: "transform",
                    note: "7곳. 가운데 놓기 4곳, 화살표 돌리기 2곳",
                  },
                ],
              },
              {
                ask: "얼마나 걸리나?",
                branches: [
                  { when: "누름과 색", css: "--duration-fast", note: "120ms" },
                  { when: "펼침과 옮김", css: "--duration-base", note: "150ms" },
                  { when: "큰 상자", css: "--duration-slow", note: "220ms" },
                ],
              },
            ],
          },
          notes: [
            {
              title: "움직임을 줄여 달라는 설정",
              body: "운영체제에서 '동작 줄이기'를 켠 사람에게는 서랍의 `animation`을 `none`으로 끕니다. `@media (prefers-reduced-motion: reduce)` 한 곳이 그 일을 합니다.",
              bottom: true,
            },
          ],
        },
      ],
    },

    {
      heading: "토큰",
      blocks: [
        {
          label: "값을 직접 쓰나, 이름으로 쓰나",
          body: "모든 답에 걸쳐 있는 질문입니다. `0`, `none`, `auto` 같은 낱말과 퍼센트는 그대로 쓰고, 색과 px 길이와 시간은 이름으로 씁니다. `globals.css`에 토큰을 정하는 줄이 275개 있습니다.\n\n이름으로 쓰면 값이 상황마다 달라질 수 있습니다. 밝은 판에서는 54개, 글의 종류에 따라서는 22개 값을 다시 정합니다. 부품의 CSS는 그대로 두고 이름의 값만 바꿉니다.",
          flow: {
            caption: "토큰",
            start: "값 하나",
            steps: [
              {
                ask: "이 값을 직접 쓰나, 이름으로 쓰나?",
                down: "색, 길이, 시간",
                branches: [{ when: "0, none 같은 낱말과 퍼센트", text: "그대로 씁니다." }],
              },
              {
                ask: "이 이름의 값이 상황마다 달라지나?",
                branches: [
                  { when: "아니요", css: "var(--이름)", note: "`:root`에 한 번 정합니다." },
                  {
                    when: "밝은 판과 어두운 판",
                    css: ':root[data-theme="light"]',
                    note: "54개 값",
                  },
                  { when: "글의 종류", css: '[data-kind="…"]', note: "22개 값. `--kind`를 다시 정합니다." },
                  {
                    when: "읽는 글자 크기",
                    css: ':root[data-text-size="…"]',
                    note: "2개 값",
                  },
                ],
              },
            ],
          },
          tables: [
            {
              caption: "많이 쓰는 토큰 묶음",
              head: ["묶음", "쓴 횟수", "무엇"],
              rows: [
                ["`--space-*`", "329", "간격과 작은 크기. 4px 단위입니다."],
                ["`--border-*`", "107", "테두리의 굵기와 색"],
                ["`--fs-*`", "96", "글자 크기"],
                ["`--kind-*`", "64", "글의 종류에 따라 바뀌는 색"],
                ["`--text-*`", "60", "글자색"],
                ["`--radius-*`", "59", "모서리"],
                ["`--fw-*`", "48", "글자 굵기"],
              ],
            },
          ],
          notes: [
            {
              title: "토큰이 아니면 쓸 수 없습니다",
              body: "이 저장소의 테스트(`tests/design-tokens.test.ts`)는 부품의 CSS에 색이나 단위가 붙은 숫자(px, ms 등)가 적혀 있으면 실패합니다. `1fr`, `calc()` 안의 곱셈 수, `flex: 1` 같은 개수는 그대로 씁니다. 퍼센트는 `100%`와 `50%`가 대부분이지만, 글 시트의 `90%`, `93%`처럼 그대로 적은 곳도 있습니다.",
              bottom: true,
            },
          ],
        },
        {
          label: "길이는 무엇을 따라가나",
          body: "단위는 '이 길이가 무엇을 따라 늘고 주나'로 고릅니다. 아무것도 따르지 않으면 `px`, 글자 크기를 따르면 `em`, 부모를 따르면 `%`, 창을 따르면 `vh`와 `vw`, 부품이 놓인 틀을 따르면 `cqi`입니다.\n\n`px`는 99번 나오는데 95번이 토큰을 정하는 줄입니다. 나머지 4번은 `globals.css`의 스크롤 막대입니다. 부품의 CSS에는 `px`가 없고 이름만 있습니다. `rem`은 쓰지 않습니다.",
          flow: {
            caption: "단위와 계산",
            start: "길이 하나",
            steps: [
              {
                ask: "이 길이는 무엇을 따라가나?",
                branches: [
                  { when: "아무것도 따르지 않는다", css: "px", note: "99번. 간격, 테두리, 부품 글자" },
                  { when: "글자 크기", css: "em", note: "16번. 목록 들여쓰기, 글자 사이" },
                  { when: "부모 상자", css: "%", note: "49번. `100%`, `50%`" },
                  { when: "남는 자리의 몫", css: "fr", note: "7번. grid의 칸" },
                  { when: "브라우저 창", css: "vh, dvh\nvw", note: "4번, 3번" },
                  { when: "부품이 놓인 틀", css: "cqi", note: "13번. 본문 글자와 시트 여백" },
                ],
              },
              {
                ask: "값을 그 자리에서 계산하나?",
                branches: [
                  {
                    when: "양 끝을 두고 그 사이에서 늘고 준다",
                    css: "clamp(16px, 1.75cqi, 17px)",
                    note: "14곳. 모두 토큰을 정하는 줄입니다.",
                  },
                  {
                    when: "둘 가운데 작은 쪽",
                    css: "min(var(--layout-content), 100%)",
                    note: "4곳. 본문 칸과 서랍의 너비",
                  },
                  { when: "둘 가운데 큰 쪽", css: "max()", note: "2곳. 시트 양옆 포트의 자리" },
                  { when: "더하고 빼고 곱한다", css: "calc(X * -1)", note: "23곳" },
                  {
                    when: "이름이 없을 때 쓸 값을 둔다",
                    css: "var(--이름, 대신값)",
                    note: "2곳",
                  },
                ],
              },
            ],
          },
          notes: [
            {
              title: "cqi와 clamp로 글자를 틀에 맞춥니다",
              body: "`1cqi`는 틀 너비의 1%입니다. 본문 글자 크기는 `clamp(16px, 1.75cqi, 17px)`입니다. 시트가 넓어지면 글자도 커지되, 16px보다 작아지거나 17px보다 커지지 않습니다. 창이 아니라 시트 너비를 따르므로, 홈에서 펼친 시트와 글 페이지의 시트가 같은 너비면 글자 크기도 같습니다.",
              bottom: true,
            },
            {
              title: "색도 계산해서 만듭니다",
              body: "글의 종류 색은 `rgba(var(--kind-rgb), 0.07)`처럼 색의 재료와 진하기를 따로 적습니다. 13곳입니다. 종류 색 하나에서 옅은 칠 일곱 단계가 나옵니다.",
              bottom: true,
            },
          ],
        },
      ],
    },

    {
      heading: "점검하고 넘어가기",
      blocks: [
        {
          label: "순서도에 넣지 않은 것",
          body: "이 블로그의 CSS가 쓰는 속성은 100종입니다. 대부분은 위의 순서도와 그 설명에 들어 있습니다. 아래는 넣지 않은 것입니다. 한두 곳에서만 쓰거나 화면 전체에 한 번 정하는 값이라, '어떤 경우에 쓰나'를 물을 만큼 갈림길이 없습니다.",
          tables: [
            {
              caption: "순서도 밖에 둔 속성",
              head: ["무엇", "속성", "곳", "어디에 쓰나"],
              rows: [
                [
                  "표",
                  "`border-collapse`\n`vertical-align`",
                  "2, 2",
                  "본문 표와 실험 칸의 표입니다. 칸 사이 테두리를 하나로 합치고, 글을 칸 위쪽에 붙입니다.",
                ],
                ["코드", "`tab-size`", "2", "코드 블록과 코드 입력 칸의 탭 너비입니다."],
                [
                  "글 다듬기",
                  "`text-wrap`\n`-webkit-font-smoothing`\n`text-size-adjust`\n`-webkit-text-size-adjust`",
                  "2, 1, 1, 1",
                  "`globals.css`에 한 번 적습니다. 제목의 줄 길이를 고르게 하고, 휴대폰이 글자를 멋대로 키우지 않게 합니다.",
                ],
                [
                  "판",
                  "`color-scheme`",
                  "2",
                  "어두운 판과 밝은 판에 한 번씩 적습니다. 스크롤 막대와 입력 칸이 판을 따릅니다.",
                ],
                [
                  "스크롤 막대",
                  "`scrollbar-width`\n`scrollbar-color`\n`background-clip`\n`background-color`",
                  "1, 1, 1, 1",
                  "`globals.css`에 적은 스크롤 막대의 모양입니다.",
                ],
                [
                  "늦게 그리기",
                  "`content-visibility`\n`contain-intrinsic-size`",
                  "1, 1",
                  "홈에서 펼친 시트의 화면 밖 부분은 보일 때 그립니다.",
                ],
                [
                  "나눠 적은 테두리",
                  "`border-style`\n`border-width`\n`border-left-color`",
                  "4, 4, 1",
                  "포트의 점은 굵기와 모양을 따로 적어 크기마다 굵기만 바꿉니다. 목차는 지금 항목의 왼쪽 선 색만 바꿉니다.",
                ],
                [
                  "밑줄과 초점",
                  "`text-decoration-color`\n`outline-offset`",
                  "2, 1",
                  "링크 밑줄의 색, 초점 테두리와 상자 사이의 틈입니다.",
                ],
                [
                  "한 곳씩",
                  "`float`\n`resize`\n`content`\n`transform-origin`\n`box-decoration-break`\n`-webkit-box-decoration-break`",
                  "1, 1, 1, 1, 1, 1",
                  "시트 도구 모음, 코드 입력 칸의 크기 조절, 제목 앞 막대, 시트가 커지는 기준점, 두 줄에 걸친 인라인 코드입니다.",
                ],
              ],
            },
          ],
        },
        {
          label: "열네 장과 맞대 보기",
          body: "이 순서도는 이 블로그의 CSS가 실제로 쓴 것만 담습니다. 브라우저가 값을 어떻게 정하는지, 왜 그런 일이 생기는지는 CSS 갈래의 열네 장이 다룹니다. 아래는 장마다 이 순서도에 있는 것과, 여기에는 없어서 그 장에서 봐야 하는 것입니다.",
          tables: [
            {
              caption: "장마다 이 순서도에 있는 것과 없는 것",
              head: ["장", "이 순서도에 있는 것", "그 장에서 볼 것"],
              rows: [
                [
                  "1장 문법과 선택자",
                  "클래스, 자손, `>`, `+`, 속성 선택자, `::before`",
                  "`~`, `:is()`, `:where()`, `:has()`, 선택자가 안 맞는 까닭",
                ],
                [
                  "2장 캐스케이드와 상속",
                  "`inherit`로 글꼴 물려받기",
                  "출처, 중요도, 레이어, 특이성, 순서로 이기는 선언을 고르는 법. `!important`, `initial`, `unset`, `revert`",
                ],
                [
                  "3장 박스 모델",
                  "`box-sizing: border-box`, 인라인 상자가 크기를 무시하는 것",
                  "마진 병합, `content-box`일 때의 너비",
                ],
                [
                  "4장 값과 단위",
                  "`px`, `em`, `%`, `fr`, `vh`, `cqi`, `calc()`, `min()`, `clamp()`",
                  "`rem`, 겹칠수록 커지는 `em`, 단위마다 다른 기준",
                ],
                [
                  "5장 디스플레이와 흐름",
                  "`display` 값 고르기, 숨기는 세 방법",
                  "바깥 값과 안쪽 값, BFC와 `flow-root`, `display: contents`",
                ],
                [
                  "6장 플렉스박스",
                  "방향, 줄 넘김, 정렬, `flex: 1`, `flex-shrink`, `min-width: 0`",
                  "`flex-basis`와 세 값이 공간을 나누는 계산, `order`",
                ],
                [
                  "7장 그리드",
                  "`grid-template-columns`, `fr`, `max-content`",
                  "`repeat()`, `minmax()`, `auto-fill`과 `auto-fit`, 선과 영역으로 놓기, `subgrid`",
                ],
                [
                  "8장 위치 지정과 쌓임 맥락",
                  "`relative`, `absolute`, `fixed`, 기준 상자, `z-index`",
                  "쌓임 맥락과 `z-index: 999`가 지는 까닭, `sticky`가 붙는 자리",
                ],
                [
                  "9장 오버플로와 크기",
                  "`overflow`, 말줄임, 줄 수로 자르기, `overflow-wrap`",
                  "한 축만 정했을 때의 규칙, `clip`, `min-content`와 `max-content`",
                ],
                [
                  "10장 반응형",
                  "`@media`, `@container`, `pointer`, `prefers-reduced-motion`, `cqi`",
                  "범위 문법, 이름 붙인 컨테이너와 스타일 쿼리, 논리 속성",
                ],
                [
                  "11장 커스텀 속성과 함수",
                  "`var()`와 대신값, 판과 종류에 따라 값 바꾸기",
                  "계산값 시점 무효, `@property`, 색 함수",
                ],
                [
                  "12장 트랜지션, 애니메이션, 트랜스폼",
                  "`transition`, `@keyframes`, `transform`, 걸리는 시간",
                  "`height: auto`와 `display`의 트랜지션, `fill-mode`, 무엇을 움직여야 빠른가",
                ],
                [
                  "13장 글꼴과 텍스트",
                  "`font-family`, `line-height`, `word-break: keep-all`, `text-wrap`",
                  "`@font-face`, `font-display`, `unicode-range`",
                ],
                [
                  "14장 중첩, 레이어, 스코프",
                  "CSS 모듈로 클래스 이름 나누기",
                  "중첩과 `&`, `@layer`, `@scope`",
                ],
              ],
            },
          ],
        },
        {
          label: "내 CSS로 순서도 그리는 법",
          body: "이 시트는 네 걸음으로 만들었습니다. 다른 저장소에도 그대로 쓸 수 있습니다.\n1. 속성마다 값을 셉니다. `display`에 어떤 값이 몇 번 나오는지부터 봅니다.\n2. 같은 값을 쓴 자리를 열어 '왜 이 값을 썼나'를 한 줄로 적습니다.\n3. 까닭이 같은 것끼리 묶어 질문으로 바꿉니다. '글줄 태그를 한 줄 차지하게 하려고'는 '글줄 안에 두나?'가 됩니다.\n4. 질문을 먼저 물어야 하는 순서로 세웁니다. 보여 줄지부터 묻고, 놓는 방법, 크기, 겉모습 순으로 내려갑니다.\n\n맞게 그렸는지는 부품 하나로 확인합니다. 그 부품의 선언을 하나씩 순서도에 대어 보고, 어느 네모에도 들어가지 않는 선언이 있으면 질문이 빠진 것입니다.",
        },
        {
          label: "확인 질문",
          body: "답을 먼저 떠올려 본 뒤 펼쳐서 맞춰 보세요.",
          quiz: [
            {
              q: "자식 셋을 가로로 놓으려 합니다. `flex`와 `grid` 가운데 무엇을 쓸지는 어떤 질문으로 정하나요?",
              a: "'크기를 자식이 정하나, 부모가 먼저 정하나'입니다. 자식을 내용 크기대로 한 방향으로 늘어놓으면 `flex`입니다. 칸의 너비를 부모가 `grid-template-columns`로 먼저 정하고 자식을 끼우면 `grid`입니다. 이 블로그는 한 방향 배치 70곳에 `flex`를, 칸을 먼저 정한 4곳에 `grid`를 썼습니다.",
            },
            {
              q: "`span`에 `margin-top`을 줬는데 여백이 생기지 않습니다. 왜 그런가요?",
              a: "`span`은 글줄 안에 놓이는 인라인 상자라서 위아래 `margin`과 `width`, `height`가 듣지 않습니다. `display: block`으로 한 줄을 차지하게 하거나, 글줄 안에 그대로 두려면 `display: inline-block`으로 바꿉니다. 이 블로그의 `display: block` 12곳 가운데 `span`과 `a`에 붙은 것이 이 경우입니다.",
            },
            {
              q: "`flex: 1`을 준 칸의 긴 주소가 부모 밖으로 넘칩니다. 무엇을 더하나요?",
              a: "`min-width: 0`입니다. flex 자식은 기본으로 안의 글보다 좁아지지 않기 때문에, 긴 낱말이 있으면 `flex: 1`이어도 줄지 못하고 넘칩니다. `min-width: 0`으로 그 규칙을 풀면 글이 줄을 바꾸거나 말줄임표로 잘립니다.",
            },
            {
              q: "자리를 남긴 채 안 보이게만 하려면 `display: none` 대신 무엇을 쓰나요?",
              a: "`visibility: hidden`입니다. `display: none`은 상자가 없는 것처럼 자리까지 없앱니다. `visibility: hidden`은 자리는 그대로 두고 보이지만 않게 합니다. 서서히 나타나고 사라져야 하면 `opacity: 0`에 `transition`을 붙입니다. 안 보이는 동안 눌리면 안 되는 상자에는 `pointer-events: none`도 함께 씁니다.",
            },
            {
              q: "`position: absolute`인 상자가 엉뚱한 곳에 붙었습니다. 먼저 무엇을 확인하나요?",
              a: "기준이 될 조상에 `position: relative`가 있는지 봅니다. `absolute` 상자는 위로 올라가며 처음 만나는, `position`이 기본값이 아닌 조상을 기준으로 삼습니다. 그런 조상이 없으면 페이지 맨 위에 놓인 창 크기의 상자가 기준이 됩니다. 이 블로그의 `relative` 6곳은 모두 이 기준 노릇만 합니다.",
            },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "이 블로그의 저장소", href: REPO },
    { label: "MDN — display", href: `${MDN}/Reference/Properties/display` },
    { label: "MDN — CSS layout", href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout" },
  ],
};

// ── 전체 순서도 ─────────────────────────────────────────────
//
// 단계별 순서도 열여덟 개를 한 줄기로 잇는다. 질문과 답을 다시 적지 않고 위의 블록에서 꺼내 쓴다.
// 그래서 위에서 숫자나 문장을 고치면 전체 순서도도 함께 바뀐다.

/** 블록의 순서도 질문들. 라벨을 바꾸고 여기를 안 고치면 불러올 때 바로 멈춘다 */
function stepsOf(label: string): TheoryFlowStep[] {
  const block = (sheet.sections ?? [])
    .flatMap((section) => section.blocks)
    .find((item) => item.label === label);
  if (!block?.flow) throw new Error(`css-flow: 순서도가 있는 블록 "${label}"이 없다`);
  return block.flow.steps;
}

/** 가지 하나에 이어 묻는 질문들을 단다 — 그 답을 골랐을 때만 들어서는 흐름 */
const follow = (step: TheoryFlowStep, branch: number, then: TheoryFlowStep[]): TheoryFlowStep => ({
  ...step,
  branches: step.branches.map((item, index) => (index === branch ? { ...item, then } : item)),
});

/** 묶음의 첫 질문 앞에 표지를 세운다 */
const staged = (stage: string, steps: TheoryFlowStep[]): TheoryFlowStep[] =>
  steps.map((step, index) => (index === 0 ? { ...step, stage } : step));

const display = stepsOf("무엇으로 놓을지 고르기");
const position = stepsOf("무엇을 기준으로 붙이나");
const spacing = stepsOf("어디를 띄우나");
const paint = stepsOf("무엇을 칠하나");
const motion = stepsOf("어떻게 바뀌나");

const wholeFlow: TheoryFlow = {
  caption: "전체 순서도",
  start: "상자 하나",
  steps: [
    ...staged("먼저 지울 것", stepsOf("브라우저 기본 모양 지우기")),
    ...staged("1 놓는 방법", [
      /* 숨기기로 정하면 none 말고도 길이 둘 더 있다. 그래서 답 칸을 '숨긴다'로 바꾸고 그 흐름을 잇는다 */
      {
        ...display[0],
        branches: [{ when: "아니요", text: "숨긴다", then: stepsOf("숨기는 세 가지 방법") }],
      },
      follow(
        follow(display[1], 0, [
          ...staged("flex 부모", stepsOf("flex 부모에게 묻기")),
          ...staged("flex 부모 안의 자식", stepsOf("flex 자식에게 묻기")),
        ]),
        1,
        staged("grid 부모", stepsOf("grid의 칸 나누기")),
      ),
      follow(display[2], 0, stepsOf("block으로 바꾸는 까닭")),
    ]),
    ...staged("2 띄우기", [
      /* 단계별 순서도에서는 '예'가 아래 질문으로 내려간다. 여기서는 줄기가 다음 단계로 가야 하므로
         '예'를 가지로 돌려, 띄울 때만 묻는 두 질문을 그 끝에 단다 */
      {
        ask: position[0].ask,
        branches: [
          ...position[0].branches,
          {
            when: "예",
            then: [follow(position[1], 0, stepsOf("기준 상자의 어디에 붙이나")), position[2]],
          },
        ],
      },
    ]),
    ...staged("3 크기와 넘침", [
      ...stepsOf("크기를 누가 정하나"),
      ...stepsOf("글이 넘칠 때"),
      ...stepsOf("상자가 넘칠 때"),
    ]),
    ...staged("4 간격", [follow(spacing[0], 2, [spacing[1]])]),
    ...staged("5 글자", [...stepsOf("글자의 역할과 굵기"), ...stepsOf("글줄 다듬기")]),
    /* 고른 것마다 한 번 더 묻는다 — 글자, 바탕, 테두리, 모서리의 가지에 그 질문을 단다 */
    ...staged("6 색과 겉모습", [
      [1, 2, 3, 4].reduce((step, next, branch) => follow(step, branch, [paint[next]]), paint[0]),
    ]),
    ...staged("7 선택자와 상태", [...stepsOf("무엇을 고르나"), ...stepsOf("언제 달라지나")]),
    ...staged("8 좁은 화면", stepsOf("좁아지면 무엇을 바꾸나")),
    /* 걸리는 시간은 transition과 animation이 함께 쓴다. 가장 긴 값은 서랍의 animation만 쓴다 */
    ...staged("9 움직임", [follow(follow(motion[0], 0, [motion[1]]), 1, [motion[1]])]),
    ...staged("모든 값에 걸쳐", [
      ...stepsOf("값을 직접 쓰나, 이름으로 쓰나"),
      ...stepsOf("길이는 무엇을 따라가나"),
    ]),
  ],
};

/** 전체 순서도에 달린 질문과 답의 수 — 본문에 적는 숫자가 그림과 어긋나지 않게 여기서 센다 */
function countFlow(steps: TheoryFlowStep[]): { asks: number; answers: number } {
  let asks = 0;
  let answers = 0;
  for (const step of steps) {
    asks += 1;
    for (const branch of step.branches) {
      if (branch.css || branch.text) answers += 1;
      const inner = countFlow(branch.then ?? []);
      asks += inner.asks;
      answers += inner.answers;
    }
  }
  return { asks, answers };
}

const whole = countFlow(wholeFlow.steps);

const wholeBlock: TheoryBlock = {
  label: "전체를 한 장으로",
  body: `위의 아홉 질문과 아래 절들의 순서도를 한 줄기로 이었습니다. 질문 ${whole.asks}개와 답 ${whole.answers}개가 달려 있습니다. 왼쪽에서 위에서 아래로 내려가는 줄기가 상자 하나를 꾸미는 순서이고, 번호가 붙은 둥근 칸이 단계의 시작입니다. 아홉 단계 앞에는 브라우저 기본 모양을 지우는 질문을, 뒤에는 모든 값에 걸친 토큰과 단위 질문을 붙였습니다.\n\n답 아래로 한 단 들여서 이어지는 흐름은 그 답을 골랐을 때만 묻는 질문입니다. \`display: flex\`를 고르면 flex 부모와 자식에게 묻는 아홉 질문으로 들어갑니다. 가지 끝에 닿으면 줄기로 돌아와 다음 질문으로 내려갑니다. 돌아오는 선은 그리지 않았습니다. 다 그리면 선이 칸을 덮습니다.\n\n한 화면에 담기지 않아서 지도처럼 끌어서 봅니다. 넓은 화면에서는 오른쪽 아래에 작은 지도가 함께 나오고, 그 안의 네모가 지금 보는 자리입니다. 같은 질문과 답이 아래 절들에 단계별로 나뉘어 있습니다.`,
  flowMap: wholeFlow,
};

/** 전체 순서도는 '전체 지도' 절의 끝에 둔다 — 아홉 질문을 먼저 보고, 그것이 어떻게 이어지는지를 본다 */
export const cssFlowTheories: Theory[] = [
  {
    ...sheet,
    sections: sheet.sections?.map((section) =>
      section.heading === "전체 지도"
        ? { ...section, blocks: [...section.blocks, wholeBlock] }
        : section,
    ),
  },
];
