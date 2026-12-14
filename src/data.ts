import type { SimpleIcon } from 'simple-icons';
import {
  siChartdotjs, siClaude, siCss, siFigma, siGit, siGithub, siGitlab, siHtml5, siJavascript, siJira,
  siJquery, siNuxt, siPnpm, siPuppeteer, siReact, siReactrouter, siSass, siStyledcomponents,
  siTailwindcss, siTypescript, siVite, siVitest, siVuedotjs, siVuetify,
} from 'simple-icons';

export const EMAIL = 'lemoncloud@naver.com';

export const services = [
  { n: '01', title: '신규 화면 구축', desc: '시맨틱 마크업과 반응형 레이아웃에 인터랙션·모션까지 더해 PC·모바일·웹뷰 화면을 처음부터 만듭니다.' },
  { n: '02', title: '운영과 고도화', desc: '기존 코드와 디자인 가이드를 지키면서 화면을 고치고 넓혀 갑니다.' },
  { n: '03', title: '퍼블리싱 리딩', desc: '가이드 수립, 일정 관리, 개발·디자인과의 협업까지 퍼블리싱 파트를 이끕니다.' },
  { n: '04', title: 'AI 활용 개발', desc: 'Claude 코딩 에이전트로 네이버 BAND Open API를 연동해 밴드 모집글을 파싱하는 웹앱 ‘해죠’를 직접 만들었어요. 작업 규칙 문서와 테스트로 AI가 만든 결과물을 검수합니다.' },
];

export type Skill = { name: string; icon?: SimpleIcon };
export const skillGroups: { group: string; items: Skill[] }[] = [
  { group: '마크업 · 스타일', items: [
    { name: 'HTML5', icon: siHtml5 }, { name: 'CSS3', icon: siCss }, { name: 'SCSS', icon: siSass },
    { name: 'Tailwind CSS', icon: siTailwindcss }, { name: '웹표준 · 웹접근성' }, { name: '반응형 · 적응형' },
    { name: 'CSS 애니메이션 · 인터랙션' },
  ] },
  { group: '스크립트', items: [
    { name: 'JavaScript ES6+', icon: siJavascript }, { name: 'TypeScript', icon: siTypescript }, { name: 'jQuery', icon: siJquery },
  ] },
  { group: '프레임워크 · UI', items: [
    { name: 'Vue 2 · 3', icon: siVuedotjs }, { name: 'Vue Router', icon: siVuedotjs }, { name: 'Nuxt 3', icon: siNuxt },
    { name: 'React', icon: siReact }, { name: 'React Router', icon: siReactrouter },
    { name: 'Styled-components', icon: siStyledcomponents }, { name: 'Vuetify', icon: siVuetify },
    { name: 'Element UI' }, { name: 'Solid 2.0 디자인시스템' },
  ] },
  { group: '빌드 · 협업', items: [
    { name: 'Vite', icon: siVite }, { name: 'pnpm 모노레포', icon: siPnpm }, { name: 'Git', icon: siGit },
    { name: 'GitHub', icon: siGithub }, { name: 'GitLab', icon: siGitlab }, { name: 'Jira', icon: siJira },
    { name: 'Figma', icon: siFigma }, { name: 'Zeplin' },
  ] },
  { group: 'AI · 테스트', items: [
    { name: 'Claude 코딩 에이전트', icon: siClaude }, { name: 'Vitest', icon: siVitest },
    { name: 'Puppeteer', icon: siPuppeteer }, { name: 'Chart.js', icon: siChartdotjs },
    { name: '망분리 환경 AI 작업 흐름 설계' },
  ] },
];

export const featured = [
  { title: '신한투자증권 슈퍼SOL 증권메뉴', now: true, sub: '퍼블리싱 PL · Vue3 · Vite · TypeScript · Solid 2.0 디자인시스템 · 바인소프트', yr: '/26' },
  { title: '케이카 C2C 구축', sub: '주요 화면 퍼블리싱 · Vue 컴포넌트 · 엠투엠글로벌', yr: '/25' },
  { title: '삼성화재 책무 시스템 리뉴얼', sub: '사내 모니터링 시스템 화면 개발 · 아이티피엠', yr: '/25' },
  { title: '삼성화재 모니모 앱·웹 리뉴얼', sub: '디자인 가이드 정합성 · 기존 코드 개선 · 플립', yr: '/24' },
  { title: '하나생명 변액보험 계약관리', sub: '스마트 계약관리 서비스 구축 · 퓨즈', yr: '/23' },
  { title: 'KB 개인정보보호 통합관리', sub: '관리 시스템 리뉴얼 · 프로엔', yr: '/22' },
  { title: 'BMW MyFinCar 2차 구축', sub: '대출·계약 화면 퍼블리싱 · 퓨즈', yr: '/21' },
];

export type Project = { per: string; title: string; tag?: string; role: string; co: string; tech: string; fin?: boolean };
export const allProjects: Project[] = [
  { per: '2026.06 – 2026.12', title: '신한투자증권 슈퍼SOL 증권메뉴 운영·고도화', tag: '진행 중', role: '퍼블리싱 PL', co: '바인소프트', tech: 'Vue3 · Vite · TypeScript · SCSS · pnpm 모노레포 · Solid 2.0 디자인시스템', fin: true },
  { per: '2026.12 –', title: '해죠 · 밴드 멤버용 웹앱', tag: '개인', role: '기획 · 디자인 · 퍼블리싱 · 프론트', co: '개인', tech: 'Nuxt 3 · TypeScript · BAND Open API' },
  { per: '2025.11 – 2026.04', title: '케이카 C2C 구축', role: '웹퍼블리셔 · 프론트엔드', co: '엠투엠글로벌', tech: 'Vue2/3 · TypeScript · Element UI' },
  { per: '2025.06 – 2025.09', title: '삼성화재 책무 시스템 리뉴얼', role: '웹퍼블리셔', co: '아이티피엠', tech: 'HTML · CSS · JavaScript', fin: true },
  { per: '2024.02 – 2025.03', title: '삼성화재 모니모 앱·웹 리뉴얼', role: '웹퍼블리셔', co: '플립', tech: 'HTML · SCSS · 반응형', fin: true },
  { per: '2023.09 – 2023.11', title: '파워젠 업무포탈 리뉴얼', role: '프론트엔드 · 퍼블리셔', co: '퓨즈', tech: 'React · Styled-components' },
  { per: '2023.05 – 2023.08', title: '하나생명 변액보험 스마트 계약관리 서비스 구축', role: '웹퍼블리셔', co: '퓨즈', tech: 'HTML · CSS · Chart.js · 반응형', fin: true },
  { per: '2022.12 – 2023.03', title: '허비서 렌트카 플랫폼 구축', role: '웹퍼블리셔', co: '디자인나인', tech: 'Vue · HTML · CSS' },
  { per: '2022.07 – 2022.10', title: 'KB국민은행 개인정보보호 통합관리시스템', role: '웹퍼블리셔', co: '프로엔', tech: 'HTML · SCSS · JavaScript', fin: true },
  { per: '2022.04 – 2022.07', title: 'KB국민은행 DAM 유지보수 및 테마 변경', role: '웹퍼블리셔', co: '프로엔', tech: 'Vue · SCSS · 차트', fin: true },
  { per: '2022.02 – 2022.04', title: '에자이 헬피서비스 리뉴얼', role: '웹퍼블리셔', co: '메디네트웍스', tech: 'SCSS · JavaScript · 반응형' },
  { per: '2022.01 – 2022.02', title: 'KB국민은행 그룹 마이데이터 통합 분석 플랫폼 구축', role: '웹퍼블리셔', co: '상원소프트', tech: 'Vue · SCSS · JavaScript', fin: true },
  { per: '2021.11 – 2021.12', title: 'KT Skylife Home System 리뉴얼', role: '웹퍼블리셔', co: 'PD Soft', tech: 'Vue · SCSS · JavaScript' },
  { per: '2021.10 – 2021.12', title: 'SEENARIO 글쓰기 플랫폼 웹앱 구축', role: '웹퍼블리셔', co: 'SEENARIO', tech: 'HTML · SCSS · JavaScript' },
  { per: '2021.06 – 2021.11', title: 'BMW MyFinCar 2차 구축', role: '웹퍼블리셔', co: '퓨즈', tech: 'HTML · SCSS · JavaScript', fin: true },
  { per: '2020.12 – 2021.05', title: '한양대 리뉴얼 · 제이에스티나 운영', role: '웹퍼블리셔', co: '퓨즈 · 모노얼라이언스', tech: 'HTML · CSS · JavaScript' },
  { per: '2020.02 – 2020.09', title: '캐니킷 밀키트 쇼핑몰 구축', role: '웹퍼블리셔', co: '캐니킷', tech: 'SCSS · JavaScript · 반응형' },
  { per: '2012.02 – 2020.01', title: '아프리카TV · Apro HTS · 샵 구축과 운영', tag: '정규직 8년', role: '웹퍼블리셔', co: '아프리카TV', tech: 'HTML · CSS · jQuery' },
  { per: '2010.01 – 2012.02', title: '스타벅스 · 베이비페어 등 에이전시 프로젝트', tag: '정규직', role: '웹퍼블리셔', co: '엘루오C&C', tech: 'HTML · CSS · jQuery' },
];

export const steps = [
  { title: '마크업 구조 설계', desc: '시맨틱 태그와 웹표준·웹접근성 기준으로 화면 구조부터 잡아요.' },
  { title: '디자인 가이드 대응', desc: 'Figma 시안과 디자인시스템 토큰을 기준으로 실제 화면과의 차이를 검토하고 맞춰요.' },
  { title: '인터랙션과 모션', desc: 'CSS 애니메이션과 트랜지션으로 자연스러운 움직임을 만들고, 모션 줄이기 설정도 지켜요.' },
  { title: '컴포넌트 퍼블리싱', desc: 'Vue·React 컴포넌트 단위로 재사용할 수 있는 UI를 만들어요.' },
  { title: '운영과 유지보수', desc: '오픈 이후에도 개발·현업 요청을 받아 화면을 계속 다듬어요.' },
];

export const aiRows = [
  { title: '망분리에서도 쓰는 흐름', desc: '외부망에서 AI로 고친 결과를 브랜치별 rsync 스크립트로 내부망 작업 브랜치에 반영해요.' },
  { title: '규칙은 문서로', desc: 'HIG·Material 3·WCAG 2.2를 근거로 UX 규칙 문서를 만들어 AI 결과물의 기준으로 써요.' },
  { title: '결과는 직접 검증', desc: '개인 프로젝트 해죠에서 실제 게시글 32건 정답 비교 테스트와 모바일 화면 캡처 검수를 돌려요.' },
];
