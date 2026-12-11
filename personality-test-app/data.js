// 상황극형 성격테스트 데이터 (12문항 / 4개 성향 축 / 8가지 캐릭터 유형)

export const AXES = [
  {
    id: 'energy',
    leftKey: 'E',
    rightKey: 'I',
    leftLabel: '에너지 발산 (외향)',
    rightLabel: '에너지 충전 (내향)',
    leftShort: '외향형',
    rightShort: '내향형',
    color: '#FF7A59',
  },
  {
    id: 'decision',
    leftKey: 'F',
    rightKey: 'T',
    leftLabel: '마음의 온도 (감성)',
    rightLabel: '명쾌한 기준 (논리)',
    leftShort: '감성형',
    rightShort: '논리형',
    color: '#8B5CF6',
  },
  {
    id: 'rhythm',
    leftKey: 'P',
    rightKey: 'J',
    leftLabel: '자유로운 흐름 (즉흥)',
    rightLabel: '체계적인 설계 (계획)',
    leftShort: '즉흥형',
    rightShort: '계획형',
    color: '#10B981',
  },
  {
    id: 'adventure',
    leftKey: 'A',
    rightKey: 'S',
    leftLabel: '새로운 도전 (모험)',
    rightLabel: '익숙한 편안함 (안정)',
    leftShort: '모험가',
    rightShort: '수호자',
    color: '#3B82F6',
  },
];

export const QUESTIONS = [
  {
    id: 1,
    chapter: 'EP. 01 · 갑작스러운 초대장',
    emoji: '💌',
    situation: '금요일 저녁, 퇴근하자마자 친한 친구에게서 연락이 왔다. "오늘 우리 동네에 새로 생긴 루프탑 파티 있는데, 모르는 사람도 좀 와! 같이 갈래?"',
    options: [
      {
        label: 'A',
        text: '"오 완전 재밌겠다! 새로운 사람 만나면 에너지 충전되지!" 바로 옷을 갈아입는다.',
        axis: 'energy',
        side: 'E',
      },
      {
        label: 'B',
        text: '"어… 오늘은 이불 속에서 넷플릭스 보며 조용히 쉬고 싶은데…" 정중히 다음을 기약한다.',
        axis: 'energy',
        side: 'I',
      },
    ],
  },
  {
    id: 2,
    chapter: 'EP. 02 · 낯선 여행지 도착',
    emoji: '✈️',
    situation: '드디어 꿈꾸던 해외 여행지에 도착했다! 호텔에 짐을 풀고 난 직후, 당신의 머릿속에 떠오른 생각은?',
    options: [
      {
        label: 'A',
        text: '엑셀로 정리해 둔 시간표와 맛집 동선을 꺼내며 완벽한 첫날 일정을 체크한다.',
        axis: 'rhythm',
        side: 'J',
      },
      {
        label: 'B',
        text: '"일단 나가서 발길 닿는 대로 걸어보자!" 골목길에서 우연히 만날 맛집에 기대를 건다.',
        axis: 'rhythm',
        side: 'P',
      },
    ],
  },
  {
    id: 3,
    chapter: 'EP. 03 · 친구의 고민 상담',
    emoji: '☕',
    situation: '카페에서 만난 친구가 우울한 표정으로 말한다. "나 오늘 회사에서 실수해서 팀장님한테 혼났어… 진짜 속상해."',
    options: [
      {
        label: 'A',
        text: '"헐 진짜 속상했겠다… 얼마나 놀랐어. 오늘 맛있는 거 먹으면서 기분 풀자!" 먼저 마음을 토닥인다.',
        axis: 'decision',
        side: 'F',
      },
      {
        label: 'B',
        text: '"어떤 실수였는데? 내일 이렇게 수습하면 괜찮을 거야." 현실적인 해결책을 함께 정리해 준다.',
        axis: 'decision',
        side: 'T',
      },
    ],
  },
  {
    id: 4,
    chapter: 'EP. 04 · 비밀의 문 앞에서',
    emoji: '🚪',
    situation: '산책하던 중 숲속에서 신비롭게 빛나는 문 두 개를 발견했다. 하나는 익숙하고 따뜻한 마을로, 다른 하나는 미지의 섬으로 이어진다.',
    options: [
      {
        label: 'A',
        text: '두근거림을 참을 수 없다! 무슨 일이 벌어질지 모르는 미지의 섬 문을 열어본다.',
        axis: 'adventure',
        side: 'A',
      },
      {
        label: 'B',
        text: '검증된 평화가 최고지. 따뜻하고 안전해 보이는 마을 쪽 문을 선택한다.',
        axis: 'adventure',
        side: 'S',
      },
    ],
  },
  {
    id: 5,
    chapter: 'EP. 05 · 엘리베이터의 침묵',
    emoji: '🛗',
    situation: '새로 참여한 동호회 첫 모임. 아직 어색한 멤버 4명과 엘리베이터에 같이 탔는데 정적이 흐른다.',
    options: [
      {
        label: 'A',
        text: '"오늘 날씨 진짜 좋죠? 다들 여기 어떻게 알고 오셨어요?" 자연스럽게 말을 꺼내 분위기를 푼다.',
        axis: 'energy',
        side: 'E',
      },
      {
        label: 'B',
        text: '부드럽게 미소만 지으며 층수 표시등을 바라본다. 누가 먼저 말 걸어주면 반갑게 대답한다.',
        axis: 'energy',
        side: 'I',
      },
    ],
  },
  {
    id: 6,
    chapter: 'EP. 06 · 깜짝 팀 프로젝트',
    emoji: '🧩',
    situation: '제한 시간 2시간 안에 기발한 아이디어를 발표해야 하는 팀 미션이 떨어졌다! 당신이 가장 먼저 하는 행동은?',
    options: [
      {
        label: 'A',
        text: '목표와 역할 분담, 시간 배분표를 화이트보드에 적고 단계별로 착착 진행한다.',
        axis: 'rhythm',
        side: 'J',
      },
      {
        label: 'B',
        text: '떠오르는 아이디어를 마구 쏟아내며 브레인스토밍하다가, 가장 재밌는 방향으로 훅 치고 나간다.',
        axis: 'rhythm',
        side: 'P',
      },
    ],
  },
  {
    id: 7,
    chapter: 'EP. 07 · 영화가 끝난 뒤',
    emoji: '🎬',
    situation: '여운이 남는 영화를 보고 나왔다. 친구가 "어땠어?"라고 물었을 때, 당신의 감상평 스타일은?',
    options: [
      {
        label: 'A',
        text: '"주인공이 마지막에 울 때 나도 같이 울었잖아… 그 감정이 너무 이해됐어." 인물의 감정선에 집중한다.',
        axis: 'decision',
        side: 'F',
      },
      {
        label: 'B',
        text: '"중반부 복선 회수가 깔끔했어. 다만 결말 개연성은 살짝 아쉽더라." 스토리 구조와 연출을 분석한다.',
        axis: 'decision',
        side: 'T',
      },
    ],
  },
  {
    id: 8,
    chapter: 'EP. 08 · 단골 식당의 신메뉴',
    emoji: '🍜',
    situation: '좋아하는 단골 식당에 갔는데, 사장님이 "오늘만 파는 실험적인 퓨전 신메뉴가 있어요!"라고 추천하신다.',
    options: [
      {
        label: 'A',
        text: '"오늘만 판다고요? 무조건 먹어봐야죠!" 호기심에 바로 신메뉴를 주문한다.',
        axis: 'adventure',
        side: 'A',
      },
      {
        label: 'B',
        text: '"음… 그래도 여긴 역시 시그니처 메뉴가 실패 없지." 늘 먹던 최애 메뉴를 시킨다.',
        axis: 'adventure',
        side: 'S',
      },
    ],
  },
  {
    id: 9,
    chapter: 'EP. 09 · 주말 오후의 휴식법',
    emoji: '🌤️',
    situation: '일주일 동안 정말 바쁘게 보냈다. 완벽하게 비어 있는 토요일 오후, 나를 가장 빠르게 회복시켜 주는 것은?',
    options: [
      {
        label: 'A',
        text: '친한 사람들과 만나 수다 떨고 웃으며 활기찬 시간을 보내기!',
        axis: 'energy',
        side: 'E',
      },
      {
        label: 'B',
        text: '아무에게도 방해받지 않고 나만의 공간에서 좋아하는 취미에 푹 빠지기!',
        axis: 'energy',
        side: 'I',
      },
    ],
  },
  {
    id: 10,
    chapter: 'EP. 10 · 여행 중 갑작스러운 소나기',
    emoji: '☔',
    situation: '기대했던 야외 피크닉 당일, 갑자기 소나기가 쏟아지기 시작했다. 이때 당신의 반응은?',
    options: [
      {
        label: 'A',
        text: '"괜찮아! 미리 찾아둔 실내 카페 플랜 B로 바로 이동하자." 준비해 둔 대안을 꺼낸다.',
        axis: 'rhythm',
        side: 'J',
      },
      {
        label: 'B',
        text: '"오히려 운치 있는데? 근처 아무 예쁜 카페나 들어가서 빗소리 듣자!" 즉흥적으로 즐긴다.',
        axis: 'rhythm',
        side: 'P',
      },
    ],
  },
  {
    id: 11,
    chapter: 'EP. 11 · 선물 고르기 대작전',
    emoji: '🎁',
    situation: '소중한 지인의 생일 선물을 고르고 있다. 두 가지 후보 중 당신의 최종 선택은?',
    options: [
      {
        label: 'A',
        text: '우리의 추억이 담긴 감성적인 소품과 정성 가득한 손편지.',
        axis: 'decision',
        side: 'F',
      },
      {
        label: 'B',
        text: '평소 지인이 꼭 필요하다고 했던 실용적이고 성능 좋은 아이템.',
        axis: 'decision',
        side: 'T',
      },
    ],
  },
  {
    id: 12,
    chapter: 'EP. 12 · 인생의 새로운 챕터',
    emoji: '🧭',
    situation: '앞으로 1년 동안 새로운 취미나 프로젝트에 도전할 기회가 생겼다. 당신의 마음이 더 끌리는 쪽은?',
    options: [
      {
        label: 'A',
        text: '한 번도 안 해본 완전히 새로운 분야! 서툴더라도 부딪히며 배우는 재미가 최고다.',
        axis: 'adventure',
        side: 'A',
      },
      {
        label: 'B',
        text: '내가 원래 잘하고 좋아하는 분야를 더 깊고 탄탄하게 갈고닦아 전문가 수준으로 만들기!',
        axis: 'adventure',
        side: 'S',
      },
    ],
  },
];

// 8가지 캐릭터 유형 (E/I + F/T + P/J 조합)
export const CHARACTERS = {
  EFP: {
    code: 'EFP',
    name: '반짝이는 축제의 여우',
    englishName: 'Sparkling Festival Fox',
    tagline: '어디서든 분위기 메이커! 설렘을 쫓는 자유로운 영혼',
    accent: '#FF6B4A',
    bgSoft: '#FFF2EE',
    borderSoft: '#FFD2C6',
    keywords: ['#인간비타민', '#무한공감러', '#즉흥의달인', '#반짝이는영감'],
    summary:
      '당신은 주변을 환하게 밝히는 타고난 에너지의 소유자입니다. 사람들의 감정 변화에 민감하게 공감하면서도, 틀에 박힌 일상보다는 새롭고 흥미진진한 가능성에 눈을 반짝입니다. 계획대로 흘러가지 않아도 "오히려 좋아!"를 외치며 상황을 즐거운 추억으로 바꾸는 마법 같은 매력이 있어요.',
    behaviors: {
      work: '아이디어 회의에서 가장 빛나요! 자유로운 분위기에서 창의력이 폭발하며 팀원들의 사기를 끌어올립니다.',
      social: '처음 본 사람과도 금세 친해지는 친화력 만렙. 진심 어린 리액션으로 상대방의 마음을 엽니다.',
      stress: '답답한 규칙이나 단조로운 반복에 지치기 쉬워요. 기분 전환용 드라이브나 수다가 특효약입니다.',
    },
    bestMatch: 'ITJ',
    cautionMatch: 'ETJ',
    prescription: '반짝이는 아이디어가 떠오를 때마다 메모장에 딱 3줄만 적어두세요. 그중 하나가 대박을 터뜨릴 거예요!',
    luckyItem: '컬러풀한 포스트잇 & 달콤한 라떼',
  },
  EFJ: {
    code: 'EFJ',
    name: '따뜻한 숲속의 골든리트리버',
    englishName: 'Warm Forest Retriever',
    tagline: '모두를 챙기는 든든한 캡틴! 다정함으로 팀을 이끄는 리더',
    accent: '#F59E0B',
    bgSoft: '#FFFBEB',
    borderSoft: '#FDE68A',
    keywords: ['#다정한리더', '#배려의아이콘', '#든든한조율자', '#약속지킴이'],
    summary:
      '사람들을 하나로 모으는 따뜻한 온기와 체계적인 실행력을 모두 갖춘 타입입니다. 누구 하나 소외되지 않도록 세심하게 살피면서도, 목표를 향해 차근차근 나아가는 듬직함이 있어요. 주변 사람들이 고민이 있을 때 가장 먼저 찾게 되는 신뢰의 아이콘입니다.',
    behaviors: {
      work: '팀워크의 중심! 갈등을 부드럽게 조율하고 마감 기한까지 책임감 있게 프로젝트를 완성합니다.',
      social: '모임의 총무나 기획자를 자연스럽게 맡는 편. 친구들의 취향과 기념일을 기가 막히게 기억해요.',
      stress: '남을 챙기느라 정작 내 마음을 돌보지 못할 때 방전됩니다. 가끔은 "아니오"라고 말해도 괜찮아요.',
    },
    bestMatch: 'IFP',
    cautionMatch: 'ITP',
    prescription: '이번 주말엔 다른 사람의 부탁 대신 오직 나만을 위한 작은 선물과 휴식 시간을 예약해 보세요.',
    luckyItem: '향기로운 핸드크림 & 다이어리',
  },
  ETP: {
    code: 'ETP',
    name: '번뜩이는 아이디어 너구리',
    englishName: 'Spark Inventor Raccoon',
    tagline: '일단 저지르고 본다! 유쾌한 돌파력의 트러블슈터',
    accent: '#0EA5E9',
    bgSoft: '#F0F9FF',
    borderSoft: '#BAE6FD',
    keywords: ['#천재적임기응변', '#유쾌한도전자', '#논리적위트', '#판뒤집기장인'],
    summary:
      '호기심과 재치가 넘치는 영리한 전략가입니다. "원래 그렇게 하는 거야"라는 말보다 "이렇게 바꾸면 더 재밌지 않을까?"를 외치며 새로운 길을 개척합니다. 위기 상황에서도 당황하지 않고 특유의 유머와 빠른 두뇌 회전으로 돌파구를 찾아냅니다.',
    behaviors: {
      work: '새로운 프로젝트 런칭이나 난제 해결에 최강자! 단, 마무리 디테일은 동료와 협업하면 완벽합니다.',
      social: '티키타카가 살아있는 대화의 고수. 지적인 토론과 유쾌한 농담을 오가며 좌중을 사로잡아요.',
      stress: '선택권이 없거나 비효율적인 절차를 강요받을 때 답답함을 느낍니다. 새로운 자극이 필요해요.',
    },
    bestMatch: 'IFJ',
    cautionMatch: 'IFP',
    prescription: '벌려둔 10가지 재미있는 일 중 딱 1가지만 끝까지 완주해 보세요. 상상 이상의 성취감이 기다립니다.',
    luckyItem: '멀티툴 키링 & 시원한 탄산수',
  },
  ETJ: {
    code: 'ETJ',
    name: '카리스마 사자 전략가',
    englishName: 'Charisma Lion Strategist',
    tagline: '목표는 반드시 이룬다! 명확한 비전의 추진력 마스터',
    accent: '#E11D48',
    bgSoft: '#FFF1F2',
    borderSoft: '#FECDD3',
    keywords: ['#압도적추진력', '#핵심간파', '#완벽한실행', '#든든한해결사'],
    summary:
      '명확한 목표 의식과 흔들림 없는 결단력을 지닌 천생 리더입니다. 복잡한 문제를 단숨에 구조화하고 가장 효율적인 해결책을 제시하는 능력이 탁월해요. 겉보기에는 단호해 보이지만, 내 사람에게는 누구보다 든든한 방패가 되어주는 의리파입니다.',
    behaviors: {
      work: '큰 그림과 세부 일정을 동시에 장악합니다. 성과가 눈에 보일 때 가장 큰 에너지를 얻어요.',
      social: '솔직하고 뒤끝 없는 쿨한 스타일. 친구가 곤란할 때 말보다 행동으로 바로 도와줍니다.',
      stress: '계획이 틀어지거나 무책임한 태도를 볼 때 스트레스가 커집니다. 운동으로 에너지를 발산해 보세요.',
    },
    bestMatch: 'ITP',
    cautionMatch: 'EFP',
    prescription: '효율도 중요하지만, 가끔은 목적지 없는 산책처럼 "쓸모없는 여유"를 즐겨보는 것도 큰 힘이 됩니다.',
    luckyItem: '깔끔한 메탈 펜 & 에스프레소',
  },
  IFP: {
    code: 'IFP',
    name: '구름 위의 몽상가 고양이',
    englishName: 'Cloud Dreamer Cat',
    tagline: '나만의 감성 우주! 조용하지만 깊은 예술가 영혼',
    accent: '#8B5CF6',
    bgSoft: '#F5F3FF',
    borderSoft: '#DDD6FE',
    keywords: ['#섬세한감성', '#나만의속도', '#진정성가득', '#숨겨진열정'],
    summary:
      '부드럽고 고요한 겉모습 속에 누구보다 다채롭고 깊은 내면 세계를 품고 있습니다. 남들의 시선보다는 내가 진심으로 소중하게 여기는 가치에 따라 움직이며, 사소한 풍경에서도 아름다움을 발견하는 섬세한 감각을 지녔습니다.',
    behaviors: {
      work: '내가 의미를 느끼는 일에는 놀라운 몰입력을 발휘해요. 창의적이고 자율적인 환경에서 빛납니다.',
      social: '넓은 인맥보다 마음이 통하는 소수의 깊은 관계를 선호합니다. 조용하지만 진심 어린 응원자예요.',
      stress: '시끄러운 갈등이나 강압적인 분위기에 쉽게 지칩니다. 좋아하는 음악과 나만의 동굴 시간이 필수예요.',
    },
    bestMatch: 'EFJ',
    cautionMatch: 'ETP',
    prescription: '머릿속에만 담아두었던 멋진 생각들을 글이나 그림, 작은 기록으로 세상에 살짝 꺼내어 보세요.',
    luckyItem: '노이즈캔슬링 이어폰 & 무드등',
  },
  IFJ: {
    code: 'IFJ',
    name: '비밀 정원의 수호 사슴',
    englishName: 'Secret Garden Deer',
    tagline: '섬세한 배려와 깊은 통찰! 마음을 어루만지는 힐러',
    accent: '#10B981',
    bgSoft: '#ECFDF5',
    borderSoft: '#A7F3D0',
    keywords: ['#조용한카리스마', '#깊은통찰력', '#따뜻한완벽주의', '#마음의안식처'],
    summary:
      '차분한 눈빛으로 사람과 상황의 본질을 꿰뚫어 보는 지혜로운 수호자입니다. 겉으로 드러내지 않아도 묵묵히 할 일을 완벽하게 해내며, 주변 사람들의 말하지 않은 속마음까지 헤아리는 놀라운 공감 능력을 가지고 있어요.',
    behaviors: {
      work: '꼼꼼한 준비성과 높은 완성도로 신뢰를 쌓습니다. 장기적인 비전을 세우고 꾸준히 밀고 나갑니다.',
      social: '말을 아끼지만 한마디 한마디에 깊은 울림이 있습니다. 비밀을 가장 잘 지켜주는 든든한 친구예요.',
      stress: '스스로에게 너무 높은 기준을 세워 지칠 때가 많아요. 완벽하지 않아도 충분히 훌륭합니다.',
    },
    bestMatch: 'ETP',
    cautionMatch: 'EFP',
    prescription: '가끔은 속마음을 믿을 수 있는 한 사람에게 털어놓아 보세요. 짐이 절반으로 가벼워질 거예요.',
    luckyItem: '따뜻한 허브티 & 부드러운 담요',
  },
  ITP: {
    code: 'ITP',
    name: '호기심 탐험가 부엉이',
    englishName: 'Curiosity Explorer Owl',
    tagline: '왜 그럴까? 본질을 파고드는 자유로운 지식 탐험가',
    accent: '#6366F1',
    bgSoft: '#EEF2FF',
    borderSoft: '#C7D2FE',
    keywords: ['#본질탐구자', '#독립적사고', '#쿨한객관성', '#덕후기질만렙'],
    summary:
      '세상의 원리를 탐구하는 지적 호기심이 가득한 자유로운 영혼입니다. 감정적으로 휩쓸리기보다 한 발짝 떨어져 객관적으로 상황을 바라보며, 관심 있는 분야에 꽂히면 밤을 새워서라도 끝장을 보는 놀라운 집중력을 보여줍니다.',
    behaviors: {
      work: '복잡한 구조를 분석하고 독창적인 해결책을 찾는 데 천재적입니다. 불필요한 회의보다 핵심에 집중해요.',
      social: '적당한 거리감을 존중해 주는 편한 관계를 좋아합니다. 관심사가 맞으면 끝없이 대화가 이어져요.',
      stress: '논리적이지 않은 감정 소모나 과도한 간섭이 가장 힘듭니다. 혼자 생각하는 시간이 최고의 회복제예요.',
    },
    bestMatch: 'ETJ',
    cautionMatch: 'EFJ',
    prescription: '완벽한 이론을 세우는 것도 좋지만, 오늘 떠오른 작은 아이디어 하나를 가볍게 실험해 보세요!',
    luckyItem: '미니 노트 & 깔끔한 기계식 키보드',
  },
  ITJ: {
    code: 'ITJ',
    name: '별빛 설계자 펭귄',
    englishName: 'Starlight Architect Penguin',
    tagline: '완벽한 설계와 흔들리지 않는 집중력! 조용한 마스터마인드',
    accent: '#2563EB',
    bgSoft: '#EFF6FF',
    borderSoft: '#BFDBFE',
    keywords: ['#치밀한전략가', '#높은기준', '#조용한실력자', '#미래지향적'],
    summary:
      '차분하고 이성적인 시선으로 몇 수 앞을 내다보는 치밀한 설계자입니다. 요란하게 자신을 드러내지 않지만, 결국 가장 높은 완성도의 결과물로 실력을 증명해 보입니다. 스스로 세운 원칙을 지키며 꾸준히 성장하는 멋쟁이예요.',
    behaviors: {
      work: '복잡한 데이터를 정리하고 장기 로드맵을 짜는 데 탁월합니다. 혼자 집중할 때 생산성이 극대화돼요.',
      social: '겉치레보다 진실하고 깊이 있는 대화를 선호합니다. 한 번 마음을 연 사람에게는 끝까지 의리를 지켜요.',
      stress: '예측 불가능한 변수와 무계획한 진행에 피로감을 느낍니다. 나만의 루틴을 정비하면 금세 안정됩니다.',
    },
    bestMatch: 'EFP',
    cautionMatch: 'EFJ',
    prescription: '계획표에 없는 우연한 행운도 인생의 멋진 변수랍니다. 가끔은 즉흥적인 선택을 허락해 주세요.',
    luckyItem: '깔끔한 손목시계 & 블랙 커피',
  },
};

// 4번째 축(모험/안정)에 따른 서브 타이틀 뱃지
export function getAdventureBadge(adventureSide, adventurePct) {
  if (adventureSide === 'A') {
    return {
      title: adventurePct >= 90 ? '무한 직진 개척자' : '설렘을 찾는 탐험가',
      desc: '새로운 경험과 변화를 성장의 기회로 받아들이는 도전적인 기질이 돋보입니다.',
      icon: '🚀',
    };
  }
  return {
    title: adventurePct >= 90 ? '흔들리지 않는 수호자' : '깊이를 더하는 장인',
    desc: '익숙한 것의 가치를 소중히 여기며 안정적이고 단단하게 내실을 다지는 힘이 강합니다.',
    icon: '🛡️',
  };
}

// 8가지 캐릭터별 커스텀 SVG 일러스트 (인쇄 시에도 선명한 벡터 그래픽)
export function getCharacterSvg(code) {
  const svgs = {
    EFP: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="반짝이는 축제의 여우">
        <circle cx="90" cy="90" r="82" fill="#FFF0E8" stroke="#FFD2C6" stroke-width="4"/>
        <circle cx="34" cy="46" r="5" fill="#FBBF24"/>
        <circle cx="148" cy="42" r="6" fill="#FF6B4A"/>
        <path d="M144 134l4-10 4 10 10 4-10 4-4 10-4-10-10-4z" fill="#FBBF24"/>
        <!-- 여우 귀 -->
        <polygon points="48,80 38,34 78,56" fill="#FF6B4A"/>
        <polygon points="51,73 46,45 71,59" fill="#FFF5F0"/>
        <polygon points="132,80 142,34 102,56" fill="#FF6B4A"/>
        <polygon points="129,73 134,45 109,59" fill="#FFF5F0"/>
        <!-- 얼굴 -->
        <ellipse cx="90" cy="100" rx="50" ry="42" fill="#FF6B4A"/>
        <path d="M40,104 C54,96 72,114 90,114 C108,114 126,96 140,104 C136,128 116,142 90,142 C64,142 44,128 40,104 Z" fill="#FFFFFF"/>
        <!-- 눈 & 볼터치 -->
        <circle cx="70" cy="95" r="5.5" fill="#1F2937"/>
        <circle cx="72" cy="93" r="2" fill="#FFFFFF"/>
        <circle cx="110" cy="95" r="5.5" fill="#1F2937"/>
        <circle cx="112" cy="93" r="2" fill="#FFFFFF"/>
        <ellipse cx="58" cy="106" rx="7" ry="4" fill="#FDA4AF" opacity="0.7"/>
        <ellipse cx="122" cy="106" rx="7" ry="4" fill="#FDA4AF" opacity="0.7"/>
        <!-- 코 & 미소 -->
        <polygon points="84,107 96,107 90,114" fill="#1F2937"/>
        <path d="M81,119 Q90,127 99,119" fill="none" stroke="#1F2937" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    EFJ: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="따뜻한 숲속의 골든리트리버">
        <circle cx="90" cy="90" r="82" fill="#FFFBEB" stroke="#FDE68A" stroke-width="4"/>
        <circle cx="38" cy="130" r="5" fill="#F59E0B" opacity="0.5"/>
        <circle cx="146" cy="52" r="5" fill="#34D399" opacity="0.6"/>
        <!-- 처진 귀 -->
        <ellipse cx="44" cy="98" rx="16" ry="32" transform="rotate(14 44 98)" fill="#D97706"/>
        <ellipse cx="136" cy="98" rx="16" ry="32" transform="rotate(-14 136 98)" fill="#D97706"/>
        <!-- 얼굴 -->
        <circle cx="90" cy="96" r="46" fill="#FBBF24"/>
        <ellipse cx="90" cy="112" rx="28" ry="22" fill="#FEF3C7"/>
        <!-- 눈 & 미소 -->
        <path d="M66,90 Q72,83 78,90" fill="none" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M102,90 Q108,83 114,90" fill="none" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="59" cy="102" rx="7" ry="4" fill="#FB923C" opacity="0.5"/>
        <ellipse cx="121" cy="102" rx="7" ry="4" fill="#FB923C" opacity="0.5"/>
        <ellipse cx="90" cy="105" rx="9" ry="6.5" fill="#1F2937"/>
        <path d="M80,116 Q90,126 100,116" fill="none" stroke="#1F2937" stroke-width="3" stroke-linecap="round"/>
        <!-- 스카프 -->
        <path d="M56,136 Q90,152 124,136 L116,154 Q90,164 64,154 Z" fill="#10B981"/>
      </svg>`,
    ETP: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="번뜩이는 아이디어 너구리">
        <circle cx="90" cy="90" r="82" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="4"/>
        <!-- 전구 반짝 -->
        <path d="M90 20v8M72 26l5 6M108 26l-5 6" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
        <!-- 귀 -->
        <circle cx="52" cy="60" r="16" fill="#475569"/>
        <circle cx="52" cy="60" r="9" fill="#CBD5E1"/>
        <circle cx="128" cy="60" r="16" fill="#475569"/>
        <circle cx="128" cy="60" r="9" fill="#CBD5E1"/>
        <!-- 얼굴 -->
        <ellipse cx="90" cy="100" rx="50" ry="42" fill="#94A3B8"/>
        <!-- 너구리 마스크 -->
        <ellipse cx="68" cy="98" rx="18" ry="13" transform="rotate(-12 68 98)" fill="#1E293B"/>
        <ellipse cx="112" cy="98" rx="18" ry="13" transform="rotate(12 112 98)" fill="#1E293B"/>
        <ellipse cx="90" cy="116" rx="22" ry="16" fill="#F8FAFC"/>
        <!-- 눈 -->
        <circle cx="70" cy="97" r="5" fill="#FFFFFF"/>
        <circle cx="71" cy="97" r="2.5" fill="#0F172A"/>
        <circle cx="110" cy="97" r="5" fill="#FFFFFF"/>
        <circle cx="109" cy="97" r="2.5" fill="#0F172A"/>
        <!-- 코 & 씨익 미소 -->
        <ellipse cx="90" cy="109" rx="7" ry="5" fill="#0F172A"/>
        <path d="M82,120 Q92,126 101,117" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    ETJ: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="카리스마 사자 전략가">
        <circle cx="90" cy="90" r="82" fill="#FFF1F2" stroke="#FECDD3" stroke-width="4"/>
        <!-- 갈기 -->
        <circle cx="90" cy="96" r="56" fill="#E11D48"/>
        <circle cx="90" cy="44" r="16" fill="#E11D48"/>
        <circle cx="132" cy="62" r="16" fill="#E11D48"/>
        <circle cx="142" cy="102" r="16" fill="#E11D48"/>
        <circle cx="122" cy="138" r="16" fill="#E11D48"/>
        <circle cx="58" cy="138" r="16" fill="#E11D48"/>
        <circle cx="38" cy="102" r="16" fill="#E11D48"/>
        <circle cx="48" cy="62" r="16" fill="#E11D48"/>
        <!-- 귀 -->
        <circle cx="58" cy="66" r="11" fill="#FBBF24"/>
        <circle cx="122" cy="66" r="11" fill="#FBBF24"/>
        <!-- 얼굴 -->
        <circle cx="90" cy="98" r="38" fill="#FCD34D"/>
        <ellipse cx="90" cy="112" rx="18" ry="13" fill="#FEF3C7"/>
        <!-- 카리스마 눈썹 & 눈 -->
        <line x1="65" y1="84" x2="79" y2="88" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="115" y1="84" x2="101" y2="88" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="73" cy="94" r="4.5" fill="#1F2937"/>
        <circle cx="107" cy="94" r="4.5" fill="#1F2937"/>
        <polygon points="84,104 96,104 90,111" fill="#9F1239"/>
        <path d="M83,117 Q90,122 97,117" fill="none" stroke="#1F2937" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    IFP: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="구름 위의 몽상가 고양이">
        <circle cx="90" cy="90" r="82" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="4"/>
        <!-- 구름 -->
        <ellipse cx="90" cy="144" rx="52" ry="14" fill="#FFFFFF"/>
        <circle cx="62" cy="138" r="14" fill="#FFFFFF"/>
        <circle cx="118" cy="138" r="14" fill="#FFFFFF"/>
        <!-- 별 -->
        <circle cx="42" cy="48" r="4" fill="#A78BFA"/>
        <circle cx="140" cy="54" r="5" fill="#C4B5FD"/>
        <!-- 고양이 귀 -->
        <polygon points="52,78 46,40 80,62" fill="#8B5CF6"/>
        <polygon points="55,72 52,50 72,64" fill="#EDE9FE"/>
        <polygon points="128,78 134,40 100,62" fill="#8B5CF6"/>
        <polygon points="125,72 128,50 108,64" fill="#EDE9FE"/>
        <!-- 얼굴 -->
        <ellipse cx="90" cy="96" rx="44" ry="38" fill="#A78BFA"/>
        <!-- 수염 -->
        <line x1="40" y1="98" x2="56" y2="100" stroke="#4C1D95" stroke-width="2" stroke-linecap="round"/>
        <line x1="42" y1="108" x2="56" y2="106" stroke="#4C1D95" stroke-width="2" stroke-linecap="round"/>
        <line x1="140" y1="98" x2="124" y2="100" stroke="#4C1D95" stroke-width="2" stroke-linecap="round"/>
        <line x1="138" y1="108" x2="124" y2="106" stroke="#4C1D95" stroke-width="2" stroke-linecap="round"/>
        <!-- 눈 & 입 -->
        <circle cx="72" cy="94" r="5.5" fill="#1E1B4B"/>
        <circle cx="74" cy="92" r="2" fill="#FFFFFF"/>
        <circle cx="108" cy="94" r="5.5" fill="#1E1B4B"/>
        <circle cx="110" cy="92" r="2" fill="#FFFFFF"/>
        <polygon points="86,104 94,104 90,108" fill="#F472B6"/>
        <path d="M82,113 Q86,117 90,112 Q94,117 98,113" fill="none" stroke="#1E1B4B" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    IFJ: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="비밀 정원의 수호 사슴">
        <circle cx="90" cy="90" r="82" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="4"/>
        <!-- 사슴 뿔 -->
        <path d="M70,64 L60,34 M64,46 L50,42 M66,52 L74,40" stroke="#92400E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <path d="M110,64 L120,34 M116,46 L130,42 M114,52 L106,40" stroke="#92400E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <!-- 잎사귀 -->
        <ellipse cx="128" cy="36" rx="8" ry="4" transform="rotate(-25 128 36)" fill="#10B981"/>
        <!-- 귀 -->
        <ellipse cx="48" cy="78" rx="15" ry="8" transform="rotate(-25 48 78)" fill="#D97706"/>
        <ellipse cx="132" cy="78" rx="15" ry="8" transform="rotate(25 132 78)" fill="#D97706"/>
        <!-- 얼굴 -->
        <ellipse cx="90" cy="102" rx="40" ry="42" fill="#F59E0B"/>
        <ellipse cx="90" cy="118" rx="22" ry="18" fill="#FEF3C7"/>
        <!-- 반점 -->
        <circle cx="72" cy="74" r="3" fill="#FEF3C7"/>
        <circle cx="108" cy="74" r="3" fill="#FEF3C7"/>
        <circle cx="90" cy="68" r="3.5" fill="#FEF3C7"/>
        <!-- 눈 & 코 -->
        <circle cx="72" cy="96" r="5" fill="#1F2937"/>
        <circle cx="74" cy="94" r="1.8" fill="#FFFFFF"/>
        <circle cx="108" cy="96" r="5" fill="#1F2937"/>
        <circle cx="110" cy="94" r="1.8" fill="#FFFFFF"/>
        <ellipse cx="90" cy="112" rx="7" ry="5" fill="#78350F"/>
        <path d="M84,122 Q90,127 96,122" fill="none" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    ITP: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="호기심 탐험가 부엉이">
        <circle cx="90" cy="90" r="82" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="4"/>
        <!-- 부엉이 몸통/머리 -->
        <ellipse cx="90" cy="104" rx="48" ry="48" fill="#4F46E5"/>
        <!-- 귀 깃털 -->
        <polygon points="48,68 42,40 72,58" fill="#4338CA"/>
        <polygon points="132,68 138,40 108,58" fill="#4338CA"/>
        <!-- 배 깃털 -->
        <ellipse cx="90" cy="128" rx="30" ry="22" fill="#E0E7FF"/>
        <!-- 큰 안경테 같은 눈 -->
        <circle cx="70" cy="90" r="18" fill="#FFFFFF" stroke="#312E81" stroke-width="3.5"/>
        <circle cx="110" cy="90" r="18" fill="#FFFFFF" stroke="#312E81" stroke-width="3.5"/>
        <line x1="88" y1="90" x2="92" y2="90" stroke="#312E81" stroke-width="3.5"/>
        <circle cx="71" cy="90" r="7" fill="#1E1B4B"/>
        <circle cx="73" cy="87" r="2.5" fill="#FFFFFF"/>
        <circle cx="109" cy="90" r="7" fill="#1E1B4B"/>
        <circle cx="111" cy="87" r="2.5" fill="#FFFFFF"/>
        <!-- 부리 -->
        <polygon points="84,104 96,104 90,115" fill="#F59E0B"/>
      </svg>`,
    ITJ: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="별빛 설계자 펭귄">
        <circle cx="90" cy="90" r="82" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="4"/>
        <!-- 반짝이는 별 -->
        <path d="M40 44l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill="#60A5FA"/>
        <circle cx="142" cy="48" r="4" fill="#93C5FD"/>
        <!-- 펭귄 머리/몸 -->
        <ellipse cx="90" cy="102" rx="46" ry="50" fill="#1E3A8A"/>
        <path d="M54,104 C54,74 74,72 90,84 C106,72 126,74 126,104 C126,134 112,150 90,150 C68,150 54,134 54,104 Z" fill="#FFFFFF"/>
        <!-- 눈 -->
        <circle cx="72" cy="96" r="5" fill="#0F172A"/>
        <circle cx="74" cy="94" r="1.8" fill="#FFFFFF"/>
        <circle cx="108" cy="96" r="5" fill="#0F172A"/>
        <circle cx="110" cy="94" r="1.8" fill="#FFFFFF"/>
        <!-- 부리 -->
        <polygon points="82,105 98,105 90,115" fill="#F59E0B"/>
        <!-- 나비넥타이 -->
        <polygon points="74,132 90,138 74,144" fill="#2563EB"/>
        <polygon points="106,132 90,138 106,144" fill="#2563EB"/>
        <circle cx="90" cy="138" r="4" fill="#60A5FA"/>
      </svg>`,
  };
  return svgs[code] || svgs.EFP;
}
