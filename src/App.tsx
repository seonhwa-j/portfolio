import { useEffect, useId, useState } from 'react';
import { EMAIL, aiRows, allProjects, featured, services, skillGroups, steps } from './data';

const MAILTO = `mailto:${EMAIL}`;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ['#about', '소개'], ['#skills', '기술'], ['#work', '프로젝트'], ['#how', '일하는 방식'], ['#ai', 'AI'], ['#contact', '연락하기'],
  ];
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width: 761px)');
    const onMq = () => { if (mq.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);
  return (
    <header className={`header${open ? ' is-open' : ''}`}>
      <div className="wrap header__in">
        <a className="en header__name" href="#top">Jeong Seonhwa</a>
        <nav className="nav" aria-label="주요 메뉴">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <button
          className="burger"
          type="button"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
        </button>
      </div>
      <nav id="mobile-menu" className="mnav" aria-label="모바일 메뉴" inert={!open}>
        {links.map(([href, label], i) => (
          <a key={href} href={href} style={{ transitionDelay: open ? `${80 + i * 40}ms` : '0ms' }} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="dim" aria-hidden="true" onClick={() => setOpen(false)} />
    </header>
  );
}

const WORD = 'Publisher'.split('');
const GLYPHS = '<>/{}=#;:._-[]*';

function useScramble() {
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [chars, setChars] = useState(() => WORD.map(ch => (reduce() ? { ch, ok: true } : { ch: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], ok: false })));
  useEffect(() => {
    if (reduce()) return;
    let t = 0;
    const id = window.setInterval(() => {
      t++;
      setChars(WORD.map((ch, i) => (t > 6 + i * 3
        ? { ch, ok: true }
        : { ch: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], ok: false })));
      if (t > 6 + WORD.length * 3) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, []);
  return chars;
}

function Hero() {
  const chars = useScramble();
  return (
    <section className="wrap hero" id="about">
      <h1 className="en hero__word" aria-label="Publisher">
        {chars.map((c, i) => (
          <span key={i} aria-hidden="true" className={c.ok ? 'ok' : undefined}>{c.ch}</span>
        ))}
      </h1>
      <div className="hero__grid" data-reveal>
        <div>
          <p className="lead">
            금융·보험·플랫폼 프로젝트를 주로 해 온 16년차 퍼블리셔예요. 퍼블리싱 PL로서 파트 리딩, 산출물 검수, QA 대응까지 경험했어요.
            Vue와 React로 SPA 화면을 만들고, AI 에이전트 기반 개발 workflow를 직접 설계해 운영해요.
          </p>
          <p className="hero__cta"><a className="pill" href={MAILTO}>프로젝트 문의하기 <i aria-hidden="true" /></a></p>
        </div>
        <div className="hero__side">
          <p className="muted">연락처</p>
          <p className="hero__mail"><a href={MAILTO}>{EMAIL}</a></p>
          <p className="hero__tags">웹 퍼블리싱 · 인터랙션·모션 · 웹 접근성 · Vue/React 컴포넌트 · PL</p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="wrap section">
      <h2 className="h-big" data-reveal>이런 일을 맡을 수 있어요</h2>
      <div className="svc">
        {services.map((s) => (
          <div key={s.n} className="svc__item" data-reveal>
            <p className="en svc__n">{s.n}</p>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="wrap section" id="skills">
      <div className="head-row" data-reveal>
        <h2 className="h-big">다룰 수 있는 기술</h2>
        <p className="muted">실무 프로젝트에서 직접 써 본 것만 적었어요</p>
      </div>
      {skillGroups.map((g) => (
        <div className="skrow" key={g.group} data-reveal>
          <h3>{g.group}</h3>
          <ul className="sklist">
            {g.items.map((k) => (
              <li className="sk" key={k.name}>
                {k.icon && (
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill={`#${k.icon.hex}`}>
                    <path d={k.icon.path} />
                  </svg>
                )}
                {k.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function Work() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'fin'>('all');
  const finCount = allProjects.filter((p) => p.fin).length;
  const list = filter === 'fin' ? allProjects.filter((p) => p.fin) : allProjects;
  return (
    <section className="wrap section" id="work">
      <div className="head-row head-row--line">
        <h2 className="h-mid">주요 프로젝트 <sup className="en">({featured.length})</sup></h2>
        <p className="muted hide-m">금융·보험 프로젝트를 중심으로 골랐어요</p>
      </div>
      <ul className="plist">
        {featured.map((p) => (
          <li className="prow" key={p.title} data-reveal>
            <span>
              <span className="ptitle">
                {p.title}
                {p.now && <span className="now">진행 중</span>}
              </span>
              <span className="psub">{p.sub}</span>
            </span>
            <span className="en yr">{p.yr}</span>
          </li>
        ))}
      </ul>

      {!open ? (
        <div className="morebar">
          <div>
            <p className="h-mid">더 많은 프로젝트가 궁금하신가요?</p>
            <p className="muted">2010년부터 지금까지 {allProjects.length}개 프로젝트를 모두 볼 수 있어요.</p>
          </div>
          <button className="ghost" type="button" aria-expanded={false} aria-controls="all-projects" onClick={() => setOpen(true)}>
            전체 프로젝트 보기 <span className="en">({allProjects.length})</span>
          </button>
        </div>
      ) : (
        <div className="all" id="all-projects">
          <div className="all__head">
            <div>
              <h2 className="h-big">전체 프로젝트</h2>
              <p className="muted">2010 – 2026 · 경력 16년 5개월 · 최신순</p>
            </div>
            <div role="group" aria-label="프로젝트 분류" className="chips">
              <button type="button" className={`chip${filter === 'all' ? ' on' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                전체 <span className="en">{allProjects.length}</span>
              </button>
              <button type="button" className={`chip${filter === 'fin' ? ' on' : ''}`} aria-pressed={filter === 'fin'} onClick={() => setFilter('fin')}>
                금융·보험 <span className="en">{finCount}</span>
              </button>
            </div>
          </div>
          <div className="arow ahead" aria-hidden="true">
            <span>기간</span><span>프로젝트</span><span>역할</span><span>기술</span>
          </div>
          <ul className="alist">
            {list.map((r) => (
              <li className="arow" key={r.title}>
                <span className="en aper">{r.per}</span>
                <span className="atitle">{r.title}{r.tag && <span className="tag">{r.tag}</span>}</span>
                <span className="ameta">{r.role}</span>
                <span className="ameta">{r.tech}</span>
              </li>
            ))}
          </ul>
          <p className="all__close">
            <button className="ghost" type="button" aria-expanded={true} aria-controls="all-projects" onClick={() => { setOpen(false); document.getElementById('work')?.scrollIntoView(); }}>
              접기
            </button>
          </p>
        </div>
      )}
    </section>
  );
}

function AccItem({ n, title, desc }: { n: number; title: string; desc: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className={`acc${open ? ' is-open' : ''}`}>
      <button type="button" className="acc__btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        <span><span className="en acc__n">{String(n).padStart(2, '0')}.</span>{title}</span>
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M1 7h12" /><path className="acc__v" d="M7 1v12" />
        </svg>
      </button>
      <div id={id} className="acc__panel" role="region">
        <div><p>{desc}</p></div>
      </div>
    </li>
  );
}

function How() {
  return (
    <section className="wrap section two" id="how">
      <div data-reveal>
        <h2 className="h-big">일하는 방식</h2>
        <p className="body-s">한 서비스를 8년 동안 운영하며 기능 추가부터 레거시 정리까지 화면이 쌓이고 바뀌는 과정을 끝까지 겪어 봤어요. 그래서 처음부터 유지보수하기 쉬운 구조로 만들고, 맡은 화면은 오픈 이후까지 책임져요.</p>
      </div>
      <ul className="acclist" data-reveal>
        {steps.map((s, i) => <AccItem key={s.title} n={i + 1} title={s.title} desc={s.desc} />)}
      </ul>
    </section>
  );
}

function WithAi() {
  return (
    <>
      <section className="wrap section two" id="ai">
        <div data-reveal>
          <p className="en eyebrow">WITH AI <i aria-hidden="true" /></p>
          <h2 className="h-big">AI는 이렇게<br />함께 써요</h2>
          <p className="body-s">Claude 코딩 에이전트를 실무에서 매일 써요. 대신 기준과 검증은 사람이 쥐고 있어요.</p>
        </div>
        <ol className="ailist">
          {aiRows.map((r, i) => (
            <li className="airow" key={r.title} data-reveal>
              <span className="en muted">{String(i + 1).padStart(2, '0')}</span>
              <span><span className="airow__t">{r.title}</span><span className="airow__d">{r.desc}</span></span>
            </li>
          ))}
        </ol>
      </section>
      <section className="wrap section statement" data-reveal>
        <p className="h-huge">AI가 짠 코드도,<br />마지막 확인은 제가 해요.</p>
      </section>
    </>
  );
}

function Contact() {
  return (
    <section className="wrap section contact" id="contact">
      <div className="contact__row" data-reveal>
        <p className="h-huge">새 프로젝트나 협업 제안을 편하게 이야기해 주세요</p>
        <a className="pill" href={MAILTO}>메일 보내기 <i aria-hidden="true" /></a>
      </div>
      <footer className="foot">
        <span>© 2026 정선화. 직접 마크업했어요.</span>
        <a href={MAILTO}>{EMAIL}</a>
        <a href="#top">맨 위로</a>
      </footer>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="page" id="top">
      <a className="skip" href="#about">본문 바로가기</a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Skills />
        <Work />
        <How />
        <WithAi />
        <Contact />
      </main>
    </div>
  );
}
