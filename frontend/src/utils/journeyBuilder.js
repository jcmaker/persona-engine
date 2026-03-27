export const STAGES = [
  '여행 동기 인식',
  '정보 수집·비교',
  '예약 결정',
  '체크인',
  '현지 체류',
  '체크아웃',
  '리뷰 작성',
  '재사용 판단',
]

// Emotion scores per stage (2=매우 부정 … 9=매우 긍정)
export const EMOTION_CURVES = {
  satisfied:   [6, 7, 8, 8, 9, 8, 9, 9],
  neutral:     [5, 5, 5, 6, 5, 5, 6, 5],
  unsatisfied: [5, 4, 3, 3, 3, 2, 2, 3],
}

const EMOTION_QUOTES = {
  satisfied: [
    '이 제품이 필요하다는 걸 직감했어요.',
    '원하는 정보를 쉽게 찾을 수 있었어요.',
    '망설임 없이 선택할 수 있었어요.',
    '처음부터 매우 직관적이었어요.',
    '기대 이상의 경험이에요!',
    '아쉬운 점이 전혀 없었어요.',
    '주변에 적극 추천하고 싶어요.',
    '다음에도 반드시 다시 사용할게요.',
  ],
  neutral: [
    '필요할 것 같기도 하고 아닌 것 같기도 하고...',
    '정보가 어느 정도는 있었어요.',
    '괜찮을 것 같아서 그냥 선택했어요.',
    '크게 불편하지는 않았어요.',
    '그냥 무난했어요.',
    '특별히 나쁘지는 않았어요.',
    '그저 그런 경험이었어요.',
    '다른 옵션도 한번 알아볼 것 같아요.',
  ],
  unsatisfied: [
    '왜 이게 필요한지 잘 모르겠어요.',
    '정보가 너무 부족해서 답답했어요.',
    '마땅한 대안이 없어서 어쩔 수 없이 선택했어요.',
    '시작부터 헷갈리고 혼란스러웠어요.',
    '기대에 전혀 못 미쳤어요.',
    '불편한 점이 너무 많았어요.',
    '솔직히 많이 실망스러웠어요.',
    '다시 쓸 것 같지 않아요.',
  ],
}

/**
 * Maps a single persona's behavioral data across all 8 journey stages.
 * Returns an array of stage objects with card content.
 */
export function buildJourneyData(persona) {
  const { behaviors, pain_points, goals, satisfaction_state, occupation } = persona
  const b = behaviors
  const p = pain_points
  const g = goals
  const state = satisfaction_state

  // Distribute persona data across 8 stages
  const stageData = [
    // 0: 여행 동기 인식
    {
      behavior: `${occupation}로서 ${g[0]}`,
      emotion: EMOTION_QUOTES[state][0],
      painPoint: '아직 뚜렷한 불편함 인식 전',
      expectation: g[0],
      needs: `${g[0]}을 실현해 줄 솔루션`,
    },
    // 1: 정보 수집·비교
    {
      behavior: `${g[0]}를 위한 옵션 탐색 중`,
      emotion: EMOTION_QUOTES[state][1],
      painPoint: p[0],
      expectation: '명확하고 신뢰할 수 있는 정보',
      needs: '투명한 비교 정보와 실사용 후기',
    },
    // 2: 예약 결정
    {
      behavior: b[0],
      emotion: EMOTION_QUOTES[state][2],
      painPoint: p[Math.min(1, p.length - 1)],
      expectation: g[Math.min(1, g.length - 1)],
      needs: '구매 결정에 대한 확신과 보장',
    },
    // 3: 체크인
    {
      behavior: `${b[0]} 시작`,
      emotion: EMOTION_QUOTES[state][3],
      painPoint: p[0],
      expectation: '빠르고 직관적인 온보딩',
      needs: '간편한 시작과 명확한 안내',
    },
    // 4: 현지 체류
    {
      behavior: b[Math.min(1, b.length - 1)],
      emotion: EMOTION_QUOTES[state][4],
      painPoint: p[Math.min(1, p.length - 1)],
      expectation: g[0],
      needs: '효율적이고 스트레스 없는 핵심 경험',
    },
    // 5: 체크아웃
    {
      behavior: b[Math.min(2, b.length - 1)],
      emotion: EMOTION_QUOTES[state][5],
      painPoint: p[p.length - 1],
      expectation: '깔끔하고 만족스러운 마무리',
      needs: '사용 내역 정리 및 다음 사용 유도',
    },
    // 6: 리뷰 작성
    {
      behavior: `경험을 돌아보고 평가 작성`,
      emotion: EMOTION_QUOTES[state][6],
      painPoint: p[p.length - 1],
      expectation: '내 의견이 실제로 반영될 것이라는 기대',
      needs: '공정한 피드백 채널',
    },
    // 7: 재사용 판단
    {
      behavior: g[g.length - 1],
      emotion: EMOTION_QUOTES[state][7],
      painPoint: state === 'unsatisfied' ? p[0] : '없음',
      expectation: g[g.length - 1],
      needs: '지속적인 가치와 개선된 경험',
    },
  ]

  return stageData
}
