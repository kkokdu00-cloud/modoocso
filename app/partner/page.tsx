import type { Metadata } from 'next'
import Link from 'next/link'

const FORM_URL = 'https://smore.im/form/HFZNJ4cA6N'
const KAKAO_URL = 'http://pf.kakao.com/_uxiUfn'

export const metadata: Metadata = {
  title: '파트너 가입하기',
  description:
    '모두의CSO 파트너 가입 신청. 수수료에서 빼는 건 없습니다. 신청서를 남기면 담당자가 직접 연락드려 조건과 수수료 기준을 안내합니다.',
  keywords: ['CSO 파트너', 'CSO 가입', 'CSO 딜러 모집', 'CSO 수수료', '모두의CSO'],
  alternates: { canonical: 'https://www.modoocso.kr/partner' },
  openGraph: {
    title: '모두의CSO 파트너 가입하기',
    description: '수수료에서 빼는 건 없습니다. 신청서 한 장이면 시작합니다.',
    url: 'https://www.modoocso.kr/partner',
    images: [{ url: '/og-home.png', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
}

// 헤드라인 한 줄씩. 글자마다 0.028s 간격으로 올라오고, 줄이 바뀔 때 살짝 쉼.
const HEADLINE: { text: string; accent?: boolean; start: number }[] = [
  { text: '수수료에서', start: 0.12 },
  { text: '빼는 건', start: 0.29 },
  { text: '없습니다', accent: true, start: 0.42 },
]

const STEPS = [
  { no: '01', title: '신청서 작성', desc: '양식에 기본 정보만 남겨주세요' },
  { no: '02', title: '담당자 연락', desc: '조건과 수수료 기준을 직접 설명드립니다' },
  { no: '03', title: '계약 · 정산 시작', desc: '계약부터 정산까지 한 흐름으로 관리합니다' },
]

function Line({ text, accent, start }: { text: string; accent?: boolean; start: number }) {
  let i = 0
  return (
    <span className={accent ? 'pt-line accent' : 'pt-line'} aria-hidden="true">
      {text.split('').map((ch, idx) => {
        if (ch === ' ') return <span key={idx}> </span>
        const delay = start + 0.028 * i++
        return (
          <span className="hc" key={idx}>
            <span style={{ animationDelay: `${delay.toFixed(3)}s` }}>{ch}</span>
          </span>
        )
      })}
      {accent && (
        <span className="hc hq">
          <span>.</span>
        </span>
      )}
    </span>
  )
}

export default function PartnerPage() {
  return (
    <div className="pt-root">
      <style>{css}</style>

      <header className="pt-nav">
        <Link href="/" className="pt-logo">
          모두의<b>CSO</b>
        </Link>
        <div className="pt-links" role="navigation" aria-label="주요 링크">
          <Link href="/#services">서비스</Link>
          <Link href="/#insights">정보센터</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/#contact">문의하기</Link>
        </div>
        <a className="pt-talk" href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
          상담하기
        </a>
      </header>

      <main className="pt-main">
        <section className="pt-copy">
          <p className="pt-eyebrow up" style={{ animationDelay: '.05s' }}>파트너 가입</p>
          <h1 className="pt-h1" aria-label="수수료에서 빼는 건 없습니다.">
            {HEADLINE.map((l) => (
              <Line key={l.text} {...l} />
            ))}
          </h1>
          <p className="pt-lead up" style={{ animationDelay: '.62s' }}>
            신청서 한 장이면 시작합니다.<br />
            나머지는 담당자가 직접 연락드려 안내합니다.
          </p>

          <ol className="pt-steps">
            {STEPS.map((s, i) => (
              <li key={s.no} className="up" style={{ animationDelay: `${(0.72 + i * 0.08).toFixed(2)}s` }}>
                <span className="pt-no">{s.no}</span>
                <div>
                  <strong>{s.title}</strong>
                  <span>{s.desc}</span>
                </div>
              </li>
            ))}
          </ol>

          <p className="pt-contact up" style={{ animationDelay: '.96s' }}>
            먼저 물어보고 싶다면{' '}
            <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer" className="u">카카오톡 상담</a>
            {' '}· <a href="tel:01056746574">010-5674-6574</a>
          </p>
        </section>

        <section className="pt-card card-in" aria-label="파트너 가입 신청서">
          <div className="pt-card-head">
            <span>파트너 가입 신청서</span>
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer">새 창에서 열기 ↗</a>
          </div>
          <iframe src={FORM_URL} title="모두의CSO 파트너 가입 신청서" allow="clipboard-write" />
        </section>
      </main>
    </div>
  )
}

const css = `
.pt-root{--paper:#f8f8f6;--ink:#0a0a0a;--accent:#5157f6;--muted:#6b6b6b;--line:#0a0a0a1f;background:var(--paper);color:var(--ink);min-height:100vh;font-family:var(--font);}
.pt-root *{box-sizing:border-box;}
.pt-root a{color:inherit;text-decoration:none;}
.pt-nav{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:1.75rem 4.7vw;}
.pt-logo{font-size:1rem;font-weight:800;letter-spacing:-.07em;}
.pt-logo b{color:var(--accent);font-size:1.3rem;font-weight:900;margin-left:.18rem;letter-spacing:-.08em;}
.pt-links{display:flex;gap:2.2rem;font-size:.95rem;font-weight:650;}
.pt-links a:hover{color:var(--accent);}
.pt-talk{display:inline-flex;align-items:center;height:2.75rem;padding:0 1.5rem;border:1px solid var(--ink);border-radius:999px;font-size:.95rem;font-weight:650;transition:background-color .18s,color .18s;}
.pt-talk:hover{background:var(--ink);color:var(--paper)!important;}
.pt-main{display:flex;flex-wrap:wrap;gap:64px;max-width:1240px;margin:0 auto;padding:56px 4.7vw 96px;align-items:flex-start;}
.pt-copy{flex:1 1 420px;min-width:0;padding-top:24px;}
.pt-eyebrow{margin:0 0 24px;color:var(--accent);font-size:15px;font-weight:720;}
.pt-h1{margin:0 0 28px;font-size:clamp(2.6rem,4.6vw,4rem);line-height:1.12;font-weight:760;letter-spacing:-.075em;}
.pt-line{display:block;white-space:nowrap;}
.pt-line.accent{color:var(--accent);}
.pt-lead{margin:0 0 56px;font-size:18px;line-height:1.75;color:#4a4a4a;letter-spacing:-.02em;max-width:420px;}
.pt-steps{list-style:none;margin:0 0 48px;padding:0;border-top:1px solid var(--line);}
.pt-steps li{display:flex;gap:24px;align-items:baseline;padding:20px 0;border-bottom:1px solid var(--line);}
.pt-no{font-size:13px;font-weight:800;color:var(--accent);width:28px;flex:none;}
.pt-steps strong{display:block;font-size:18px;font-weight:720;letter-spacing:-.03em;}
.pt-steps span:not(.pt-no){font-size:14px;color:var(--muted);}
.pt-contact{margin:0;font-size:14px;color:var(--muted);}
.pt-contact a{color:var(--ink);font-weight:700;}
.pt-contact a.u{text-decoration:underline;text-underline-offset:3px;}
.pt-contact a:hover{color:var(--accent);}
.pt-card{flex:1 1 480px;min-width:0;background:#fff;border-radius:28px;overflow:hidden;box-shadow:0 40px 80px -40px #0a0a0a33,0 0 0 1px #0a0a0a0f;}
.pt-card-head{display:flex;justify-content:space-between;align-items:center;padding:20px 28px;border-bottom:1px solid #0a0a0a12;font-size:14px;font-weight:720;}
.pt-card-head a{font-size:13px;font-weight:500;color:var(--muted);}
.pt-card-head a:hover{color:var(--accent);}
.pt-card iframe{display:block;width:100%;height:600px;border:0;}

.hc{display:inline-block;overflow:hidden;vertical-align:top;padding:.06em .12em .14em;margin:-.06em -.12em -.14em;}
.hc>span{display:inline-block;animation:mh-rise 1s cubic-bezier(.16,1,.3,1) backwards;}
.hc.hq{overflow:visible;}
.hc.hq>span{animation:mh-drop .9s cubic-bezier(.34,1.56,.64,1) .78s backwards;transform-origin:50% 90%;}
.up{animation:mh-up .9s cubic-bezier(.16,1,.3,1) backwards;}
.card-in{animation:mh-in-r 1s cubic-bezier(.16,1,.3,1) .3s backwards;}
@keyframes mh-rise{from{transform:translateY(110%)}}
@keyframes mh-drop{0%{transform:translateY(-115%) rotate(-24deg);opacity:0}55%{opacity:1}to{transform:none}}
@keyframes mh-up{from{opacity:0;transform:translateY(1.2rem)}}
@keyframes mh-in-r{from{opacity:0;transform:translateX(2.5rem)}}
@media (prefers-reduced-motion:reduce){.hc>span,.up,.card-in{animation:none!important}}

@media (width<=900px){
.pt-nav{padding:1.4rem 1.25rem;}
.pt-links{gap:1.35rem;font-size:.88rem;}
.pt-talk{height:2.5rem;padding:0 1.15rem;font-size:.82rem;}
.pt-main{gap:48px;padding:40px 1.25rem 72px;}
.pt-copy{padding-top:0;}
.pt-lead{margin-bottom:40px;}
}
@media (width<=520px){
.pt-nav{gap:.85rem 1rem;padding:1.1rem 1.25rem;}
.pt-links{order:3;width:100%;justify-content:space-between;gap:.5rem;font-size:.82rem;}
.pt-lead{font-size:16px;}
.pt-card{border-radius:18px;}
.pt-card-head{padding:16px 20px;}
.pt-card iframe{height:560px;}
}
`
