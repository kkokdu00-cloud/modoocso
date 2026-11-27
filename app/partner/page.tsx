import type { Metadata } from 'next'
import Link from 'next/link'

const FORM_URL = 'https://smore.im/form/HFZNJ4cA6N'

export const metadata: Metadata = {
  title: '파트너 가입하기',
  description:
    '모두의CSO 파트너 가입 신청. 추가 차감 없이 업계 최고 수준의 수수료로 함께합니다. 신청서를 남기면 담당자가 확인 후 연락드립니다.',
  keywords: ['CSO 파트너', 'CSO 가입', 'CSO 딜러 모집', 'CSO 수수료', '모두의CSO'],
  alternates: { canonical: 'https://www.modoocso.kr/partner' },
  openGraph: {
    title: '모두의CSO 파트너 가입하기',
    description: '추가 차감 없이, 업계 최고 수준의 수수료로 함께합니다.',
    url: 'https://www.modoocso.kr/partner',
    images: [{ url: '/og-home.png', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
}

export default function PartnerPage() {
  return (
    <div className="pt-root">
      <style>{css}</style>

      <header className="pt-nav">
        <Link href="/" className="pt-logo">
          모두의<b>CSO</b>
        </Link>
        <Link href="/" className="pt-back">← 홈으로</Link>
      </header>

      <main className="pt-main">
        <section className="pt-head">
          <span className="pt-eyebrow">파트너 가입</span>
          <h1 className="pt-h1">
            같이 일할 준비,<br />
            <span className="accent">여기서 시작합니다</span>
          </h1>
          <p className="pt-lead">
            신청서를 남기시면 담당자가 확인 후 연락드립니다.
          </p>
        </section>

        <section className="pt-form" aria-label="파트너 가입 신청서">
          <iframe
            src={FORM_URL}
            title="모두의CSO 파트너 가입 신청서"
            loading="lazy"
            allow="clipboard-write"
          />
        </section>

        <p className="pt-fallback">
          신청서가 보이지 않으면{' '}
          <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
            새 창에서 열기 ↗
          </a>
          {' '}· 문의{' '}
          <a href="http://pf.kakao.com/_uxiUfn" target="_blank" rel="noopener noreferrer">
            카카오톡 상담
          </a>
          {' '}·{' '}
          <a href="tel:01056746574">010-5674-6574</a>
        </p>
      </main>
    </div>
  )
}

const css = `
.pt-root{--paper:#f8f8f6;--ink:#0a0a0a;--accent:#5157f6;--muted:#6b6b6b;--line:#0a0a0a14;background:var(--paper);color:var(--ink);min-height:100vh;font-family:'Gothic A1',"Noto Sans KR","Apple SD Gothic Neo",sans-serif;}
.pt-root *{box-sizing:border-box;}
.pt-nav{border-bottom:1px solid var(--line);padding:1.1rem 4.7vw;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;background:#f8f8f6e6;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);z-index:10;}
.pt-logo{font-weight:800;font-size:1rem;letter-spacing:-.07em;color:var(--ink);text-decoration:none;}
.pt-logo b{color:var(--accent);font-size:1.3rem;font-weight:900;margin-left:.18rem;letter-spacing:-.08em;}
.pt-back{font-size:.88rem;font-weight:650;color:var(--ink);text-decoration:none;opacity:.7;}
.pt-back:hover{opacity:1;}
.pt-main{max-width:760px;margin:0 auto;padding:72px 5% 96px;}
.pt-head{margin-bottom:2.5rem;}
.pt-eyebrow{display:inline-block;font-size:.85rem;font-weight:720;color:var(--accent);margin-bottom:1.2rem;}
.pt-h1{font-size:clamp(2.1rem,5vw,3.2rem);font-weight:760;letter-spacing:-.06em;line-height:1.18;margin:0 0 1.2rem;}
.pt-h1 .accent{color:var(--accent);}
.pt-lead{font-size:1.02rem;line-height:1.8;color:var(--muted);margin:0;}
.pt-form{background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:0 24px 60px -32px #0a0a0a40;}
.pt-form iframe{display:block;width:100%;height:min(860px,82vh);min-height:640px;border:0;}
.pt-fallback{margin:1.4rem 0 0;font-size:.88rem;color:var(--muted);text-align:center;line-height:1.8;}
.pt-fallback a{color:var(--ink);font-weight:650;text-decoration:underline;text-underline-offset:3px;}
.pt-fallback a:hover{color:var(--accent);}
@media (width<=520px){
.pt-main{padding:48px 1.25rem 72px;}
.pt-form{border-radius:14px;}
.pt-form iframe{height:78vh;min-height:600px;}
}
`
