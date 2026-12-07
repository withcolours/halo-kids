// 일정 바로가기 — 기본 학습 서비스 목록(누구나 아는 공개 주소). 주소는 2026-12-07 에 열어 보고 확인함.
// 가족이 직접 넣은 서비스(AR 퀴즈 등)와 일정에 고른 연결은 Firebase(userPlanLinks, userPlanWeeks)에만 저장.
// app: 앱스토어 주소(앱 번호를 확인한 것만). 웹 주소로 앱을 바로 여는 기능(유니버설 링크)이 있는 곳은 없었음.
const SVC_GROUPS = ['영어 읽기', '영어 단어·문법', '신문', '과학', '책·전자책', '수학·전과목', '코딩·체스'];
const SVC = [
  { id: 'readinggate', n: '리딩게이트', g: '영어 읽기', u: 'https://www.readinggate.com/ko', app: 'https://apps.apple.com/kr/app/id1207688674' },
  { id: 'readingn', n: '리딩앤', g: '영어 읽기', u: 'https://www.readingn.com', app: 'https://apps.apple.com/kr/app/id1128287708' },
  { id: 'myon', n: 'myON', g: '영어 읽기', u: 'https://www.myon.com' },
  { id: 'epic', n: 'Epic!', g: '영어 읽기', u: 'https://www.getepic.com' },
  { id: 'vooks', n: 'Vooks', g: '영어 읽기', u: 'https://www.vooks.com' },
  { id: 'littlefox', n: '리틀팍스', g: '영어 읽기', u: 'https://www.littlefox.co.kr' },
  { id: 'leedovoca', n: '리도보카', g: '영어 단어·문법', u: 'https://www.leedovoca.com', app: 'https://apps.apple.com/kr/app/id1470191217' },
  { id: 'vocaon', n: '보카온', g: '영어 단어·문법', u: '', app: 'https://apps.apple.com/kr/app/id6740057236' },
  { id: 'nebooks', n: '능률 NE Books', g: '영어 단어·문법', u: 'https://www.nebooks.co.kr' },
  { id: 'ebse', n: 'EBSe', g: '영어 단어·문법', u: 'https://www.ebse.co.kr' },
  { id: 'kidsdonga', n: '어린이동아', g: '신문', u: 'https://kids.donga.com' },
  { id: 'kidchosun', n: '어린이조선일보', g: '신문', u: 'https://kid.chosun.com' },
  { id: 'kidshankook', n: '소년한국일보', g: '신문', u: 'https://www.kidshankook.kr' },
  { id: 'econoi', n: '어린이경제신문', g: '신문', u: 'https://www.econoi.com' },
  { id: 'sgsg', n: '생글생글(한경)', g: '신문', u: 'https://sgsg.hankyung.com' },
  { id: 'netimes', n: 'NE Times', g: '신문', u: 'https://www.netimes.co.kr' },
  { id: 'kidstimes', n: '키즈타임즈', g: '신문', u: 'https://www.kidstimes.net' },
  { id: 'dongascience', n: '동아사이언스', g: '과학', u: 'https://www.dongascience.com' },
  { id: 'millie', n: '밀리의서재', g: '책·전자책', u: 'https://www.millie.co.kr', app: 'https://apps.apple.com/kr/app/id1213788923' },
  { id: 'kyoboebook', n: '교보 eBook', g: '책·전자책', u: 'https://ebook.kyobobook.co.kr' },
  { id: 'yes24ebook', n: 'YES24 eBook', g: '책·전자책', u: 'https://www.yes24.com/Mall/Main/eBook/017' },
  { id: 'ixl', n: 'IXL', g: '수학·전과목', u: 'https://www.ixl.com' },
  { id: 'ebsprimary', n: 'EBS 초등', g: '수학·전과목', u: 'https://primary.ebs.co.kr' },
  { id: 'edunet', n: '에듀넷', g: '수학·전과목', u: 'https://www.edunet.net' },
  { id: 'homelearn', n: '아이스크림 홈런', g: '수학·전과목', u: 'https://www.home-learn.co.kr' },
  { id: 'milkt', n: '밀크T', g: '수학·전과목', u: 'https://www.milkt.co.kr' },
  { id: 'chesskid', n: 'ChessKid', g: '코딩·체스', u: 'https://www.chesskid.com' },
  { id: 'chesscom', n: 'Chess.com', g: '코딩·체스', u: 'https://www.chess.com' },
  { id: 'entry', n: '엔트리', g: '코딩·체스', u: 'https://playentry.org' },
  { id: 'scratch', n: '스크래치', g: '코딩·체스', u: 'https://scratch.mit.edu' },
];
// 일정에 저장하는 연결: go = { s: 서비스 id 또는 'c:<키>', n: 이름, u: 여는 주소, app: 1(앱스토어로) | 0, lb: 버튼 이름(선택) }
const svcSafeUrl = u => /^https:\/\/[^\s"'<>]+$/.test(u || '') ? u : '';
