// ─── Image assets from Figma ────────────────────────────────────────────────
const IMG_HOST_PHOTO   = "https://www.figma.com/api/mcp/asset/0b1762f8-1a65-4696-9e74-dcd24ffb8806"
const IMG_HOST_PHOTO_2 = "https://www.figma.com/api/mcp/asset/0babb0c0-e4ab-486e-a854-8c8e87cc0e88"
const IMG_EP_26        = "https://www.figma.com/api/mcp/asset/26163467-5365-45c1-bd75-ff518c3dd982"
const IMG_EP_27        = "https://www.figma.com/api/mcp/asset/fa24eff7-379b-4d62-b7b5-6d470c745de3"
const IMG_EP_28        = "https://www.figma.com/api/mcp/asset/af09f4ea-7a85-42c3-a2b3-0eb8196a2ea5"
const IMG_EP_29        = "https://www.figma.com/api/mcp/asset/4e8c1802-5c99-4fa3-8f15-b1f8df6e6741"
const IMG_QUOTE        = "https://www.figma.com/api/mcp/asset/6c574757-1a2b-46c7-a4af-039d61c39ccb"
const IMG_SHOWCASE_1   = "https://www.figma.com/api/mcp/asset/77be6034-9ea3-4d9e-90d7-129eee9d3990"
const IMG_PLAY         = "https://www.figma.com/api/mcp/asset/68055084-8c71-4fa4-8f2f-fca01d15fce1"
const IMG_LOGO_MUSIKGO = "https://www.figma.com/api/mcp/asset/54f00d27-58cb-4a8a-9ec3-6659ba500a61"
const IMG_LOGO_RIPPLE  = "https://www.figma.com/api/mcp/asset/c1f2c741-d6b3-4747-ac61-7efc0f760f38"
const IMG_LOGO_VUE     = "https://www.figma.com/api/mcp/asset/6ab15acd-2e2a-4a45-9391-439284434d0b"

// ─── Shared class helpers ────────────────────────────────────────────────────
const ANTON  = "font-[family-name:var(--font-anton-sc)] not-italic"
const INTER  = "font-[family-name:var(--font-inter)]"
const BRICO  = "font-[family-name:var(--font-bricolage)]"
const TITLE  = "text-[#bbdbfa]"
const BODY   = "text-[#bbb]"

// ─── Sub-components ──────────────────────────────────────────────────────────

function BracketBtn({ children, dim = false }: { children: string; dim?: boolean }) {
  return (
    <button className={`${INTER} font-medium text-[16px] tracking-[2.56px] uppercase py-[10px] flex gap-[10px] items-center ${dim ? "text-white/40" : "text-white"}`}>
      <span>[</span><span>{children}</span><span>]</span>
    </button>
  )
}

function EpisodeRow({ num, img, title }: { num: string; img: string | null; title: string }) {
  return (
    <div className="border-t border-b border-[#343543] flex gap-[48px] items-center py-[24px] w-full">
      {/* Thumbnail */}
      <div className="relative w-[240px] h-[162px] overflow-hidden shrink-0">
        {img
          ? <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover" />
          : <div className="absolute inset-0 bg-[#1a1a2e]" />
        }
        <div className="absolute top-0 left-0 bg-[#bbdbfa] flex items-center justify-center w-[44px] h-[40px] p-[10px]">
          <span className={`${ANTON} text-[#010314] text-[16px] tracking-[-0.48px] uppercase`}>{num}</span>
        </div>
      </div>
      {/* Info */}
      <div className="flex flex-col gap-[24px] flex-1 min-w-0">
        <p className={`${ANTON} text-[40px] ${TITLE} tracking-[-1.2px] uppercase leading-[1.2]`}>{num} The sound of silence</p>
        <div className="flex gap-[32px] items-center">
          <div className="flex gap-[12px] items-center">
            <img src={IMG_PLAY} alt="play" className="w-[24px] h-[24px]" />
            <BracketBtn>Play</BracketBtn>
          </div>
          <BracketBtn dim>Download</BracketBtn>
        </div>
      </div>
    </div>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="bg-[#010314]">

      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative h-[1024px] bg-[#181a1f] overflow-hidden">
        {/* Dark gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0e14] via-[#181a1f] to-[#181a1f]" />

        {/* Nav */}
        <nav className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-[60px] py-[24px]">
          <span className={`${ANTON} text-[#bbdbfa] text-[30px] tracking-[-0.9px] uppercase`}>Lyria</span>
          <div className="flex items-center gap-[64px]">
            <div className={`flex gap-[40px] ${INTER} font-medium text-[14px] text-white tracking-[2.24px] uppercase`}>
              <a href="#" className="hover:opacity-60 transition-opacity">Home</a>
              <a href="#" className="hover:opacity-60 transition-opacity">About Us</a>
              <a href="#" className="hover:opacity-60 transition-opacity">Contact Us</a>
            </div>
            <div className="bg-white w-[8px] h-[8px] shrink-0" />
            <span className={`${INTER} font-medium text-[14px] text-white tracking-[2.24px] uppercase`}>Menu</span>
          </div>
        </nav>

        {/* Giant LYRIA */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className={`${ANTON} text-[#bbdbfa] uppercase leading-none select-none`}
            style={{ fontSize: 'clamp(8rem, 29.7vw, 428px)', letterSpacing: '-0.03em' }}>
            Lyria
          </h1>
        </div>

        {/* Bottom row */}
        <div className="absolute bottom-[80px] left-[60px] right-[60px] flex items-end justify-between gap-[40px]">
          <p className={`${INTER} ${BODY} text-[16px] leading-[24px] tracking-[-0.48px] uppercase max-w-[424px]`}>
            Unrehearsed. Unscripted. Unpredictable. A home for the sonic adventurers and the stories that linger after the last note fades
          </p>
          <div className={`flex gap-[41px] items-center shrink-0`}>
            <BracketBtn>Spotify</BracketBtn>
            <BracketBtn>Apple podcast</BracketBtn>
            <BracketBtn>Youtube</BracketBtn>
          </div>
        </div>
      </section>

      {/* ── 2. ABOUT HOST ───────────────────────────────────────────────── */}
      <section className="bg-[#010314] px-[60px] py-[80px] overflow-hidden">
        <div className="flex flex-col gap-[50px] items-end max-w-[1320px] mx-auto">

          {/* Header row */}
          <div className="flex items-start justify-between w-full">
            <div className="py-[8px]">
              <p className={`${INTER} font-medium text-[16px] text-white tracking-[2.56px] uppercase`}>About your host</p>
            </div>
            <div className={`${ANTON} text-[72px] ${TITLE} tracking-[-2.16px] uppercase leading-[1.2] w-[984px]`}>
              <p>After 10 years coaching podcasters and musicians,</p>
              <p className="pl-[112px]">he&apos;s still nerding out about how sound connects us.</p>
            </div>
          </div>

          {/* Content row */}
          <div className="flex gap-[24px] items-start w-full">
            {/* 2015 box */}
            <div className="bg-[#bbdbfa] flex items-center justify-center p-[24px] shrink-0">
              <span className={`${ANTON} text-[#010314] text-[200px] tracking-[-6px] uppercase leading-[1.2]`}>2015</span>
            </div>

            {/* Photo + text column */}
            <div className="flex flex-col gap-[20px] w-[424px] shrink-0">
              <div className="h-[456px] overflow-hidden relative">
                <img src={IMG_HOST_PHOTO} alt="Host" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <p className={`${INTER} font-normal ${BODY} text-[16px] leading-[24px] tracking-[-0.48px] uppercase`}>
                A former NPR producer, he now blends investigative journalism with cinematic sound design, creating podcasts that linger like a half-remembered melody.
              </p>
              <BracketBtn>Learn More</BracketBtn>
            </div>

            {/* Second photo */}
            <div className="h-[255px] w-[312px] overflow-hidden relative shrink-0">
              <img src={IMG_HOST_PHOTO_2} alt="Host" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. MARQUEE TICKER ───────────────────────────────────────────── */}
      <section className="bg-[#bbdbfa] px-[60px] py-[24px] overflow-hidden">
        {[
          "justify-center",
          "justify-start pl-[60px]",
          "justify-end",
        ].map((justify, i) => (
          <div key={i} className={`flex gap-[50px] items-center w-full ${justify}`}>
            {["Podcast", "*", "Music", "*", "Live", "*", "Podcast", "*", "Music", "*", "Live"].map((word, j) => (
              <span key={j} className={`${ANTON} text-[#010314] text-[160px] tracking-[-4.8px] uppercase leading-[1.2] shrink-0`}>
                {word}
              </span>
            ))}
          </div>
        ))}
      </section>

      {/* ── 4. FRESH ON THE AIR ─────────────────────────────────────────── */}
      <section className="bg-[#010314] px-[60px] py-[80px]">
        <div className="flex flex-col gap-[64px] items-start max-w-[872px] mx-auto w-full">

          {/* Section header */}
          <div className="flex flex-col gap-[12px] w-full">
            <p className={`${INTER} font-medium text-[16px] text-white tracking-[2.56px] uppercase py-[8px]`}>Latest</p>
            <h2 className={`${ANTON} text-[100px] ${TITLE} tracking-[-3px] uppercase leading-[1.2]`}>Fresh on the air</h2>
            <p className={`${INTER} font-normal ${BODY} text-[16px] leading-[24px] tracking-[-0.48px] uppercase`}>
              Dive into our latest exploration of sound and silence. Discover the reasons behind our addiction to background noise and how to find peace.
            </p>
          </div>

          {/* Episodes */}
          <div className="flex flex-col w-full">
            <EpisodeRow num="#26" img={IMG_EP_26}  title="#26 The sound of silence" />
            <EpisodeRow num="#27" img={IMG_EP_27}  title="#27 The sound of silence" />
            <EpisodeRow num="#28" img={IMG_EP_28}  title="#28 The sound of silence" />
            <EpisodeRow num="#29" img={IMG_EP_29}  title="#29 The sound of silence" />
          </div>
        </div>
      </section>

      {/* ── 5. LISTENER STORIES ─────────────────────────────────────────── */}
      <section className="bg-[#010314] relative overflow-hidden min-h-[700px] flex flex-col items-center justify-end px-[60px] py-[80px]">
        {/* Massive bg text */}
        <p className={`${ANTON} absolute top-[-20px] left-[-25px] text-[#bbdbfa] uppercase leading-[1.2] whitespace-nowrap pointer-events-none select-none`}
          style={{ fontSize: 'clamp(6rem, 17.3vw, 249px)', letterSpacing: '-0.03em' }}>
          Listener Stories
        </p>

        {/* Content */}
        <div className="relative z-10 flex gap-[120px] items-start w-full max-w-[1320px] mx-auto">
          <div className="flex-1 min-w-0 h-[255px] overflow-hidden relative">
            <img src={IMG_QUOTE} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className={`${ANTON} text-[72px] ${TITLE} tracking-[-2.16px] uppercase leading-[1.2] w-[984px] shrink-0`}>
            <p>&ldquo;Every note holds a narrative. Every silence, a secret.</p>
            <p className="pl-[224px]">This is where we listen deeper to the stories music tells, and the ones we tell through it&rdquo;</p>
          </div>
        </div>
      </section>

      {/* ── 6. LATEST EPISODES SHOWCASE ─────────────────────────────────── */}
      <section className="bg-[#010314] px-[60px] py-[80px]">
        <div className="flex flex-col gap-[64px] w-full">

          {/* Header */}
          <div className="flex flex-col gap-[12px]">
            <p className={`${INTER} font-medium text-[16px] text-white tracking-[2.56px] uppercase py-[8px]`}>Portfolio</p>
            <h2 className={`${ANTON} text-[100px] ${TITLE} tracking-[-3px] uppercase leading-[1.2] whitespace-nowrap`}>Latest Episodes Showcase</h2>
            <p className={`${INTER} font-normal ${BODY} text-[16px] leading-[24px] tracking-[-0.48px] uppercase`}>
              Discover captivating stories and insights.
            </p>
          </div>

          {/* Row 1 — The sound of silence */}
          <div className="border-t border-b border-[#343543] flex gap-[48px] items-center py-[24px] w-full">
            <div className="flex flex-col gap-[32px] flex-1 min-w-0">
              <div className="flex flex-col gap-[12px]">
                <p className={`${ANTON} text-[40px] ${TITLE} tracking-[-1.2px] uppercase leading-[1.2]`}>The sound of silence</p>
                <p className={`${INTER} font-normal ${BODY} text-[16px] leading-[24px] tracking-[-0.48px] uppercase`}>Why we&apos;re addicted to background noise.</p>
              </div>
              <BracketBtn>View more</BracketBtn>
            </div>
            <div className="flex-1 min-w-0 h-[484px] overflow-hidden relative">
              <img src={IMG_SHOWCASE_1} alt="The sound of silence" className="absolute inset-0 w-full h-full object-cover" />
              {/* Overlay text */}
              <p className={`${BRICO} font-medium absolute top-[20px] left-[25px] text-[52px] text-white tracking-[-1.56px] uppercase leading-[1.2]`}>The</p>
              <p className={`${BRICO} font-medium absolute top-[20px] left-[436px] text-[52px] text-white tracking-[-1.56px] uppercase leading-[1.2]`}>sound</p>
              <p className={`${BRICO} font-bold absolute bottom-[30px] left-0 right-0 text-center text-[108px] text-white tracking-[-3.24px] uppercase leading-[1.2]`}>of silence</p>
            </div>
          </div>

          {/* Row 2 — Voices of change */}
          <div className="border-t border-b border-[#343543] flex gap-[48px] items-center py-[24px] w-full">
            <div className="flex flex-col gap-[32px] flex-1 min-w-0">
              <div className="flex flex-col gap-[12px]">
                <p className={`${ANTON} text-[40px] ${TITLE} tracking-[-1.2px] uppercase leading-[1.2]`}>Voices of change</p>
                <p className={`${INTER} font-normal ${BODY} text-[16px] leading-[24px] tracking-[-0.48px] uppercase`}>Highlighting stories that inspire and provoke thought.</p>
              </div>
              <BracketBtn>View more</BracketBtn>
            </div>
            <div className="flex-1 min-w-0 h-[484px] overflow-hidden relative bg-[#1a1a2e]">
              {/* Gradient overlay text */}
              <p className={`${ANTON} absolute top-[24px] left-0 right-0 text-center text-[101px] uppercase leading-[1.2] tracking-[-3.04px]`}
                style={{ background: 'linear-gradient(to bottom, #fff, rgba(255,255,255,0.2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Voices of change
              </p>
            </div>
          </div>

          {/* Row 3 — Echoes of time */}
          <div className="border-t border-b border-[#343543] flex gap-[48px] items-center py-[24px] w-full">
            <div className="flex flex-col gap-[32px] flex-1 min-w-0">
              <div className="flex flex-col gap-[12px]">
                <p className={`${ANTON} text-[40px] ${TITLE} tracking-[-1.2px] uppercase leading-[1.2]`}>Echoes of time</p>
                <p className={`${INTER} font-normal ${BODY} text-[16px] leading-[24px] tracking-[-0.48px] uppercase`}>A deep dive into the stories that shape our history.</p>
              </div>
              <BracketBtn>View more</BracketBtn>
            </div>
            <div className="flex-1 min-w-0 h-[484px] overflow-hidden relative bg-[#1a1a2e]">
              <div className={`${ANTON} absolute top-[20px] right-0 text-right text-white uppercase leading-[1.2] tracking-[-3.04px]`}>
                <p style={{ fontSize: '101px' }}>Echoes</p>
                <p style={{ fontSize: '101px' }}>of Time</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── 7. STAY IN THE FREQUENCY ────────────────────────────────────── */}
      <section className="bg-[#bbdbfa] px-[60px] py-[80px] overflow-hidden">
        <div className="flex flex-col gap-[200px]">

          {/* Big heading */}
          <h2 className={`${ANTON} text-[#010314] uppercase leading-[1.2] w-full`}
            style={{ fontSize: 'clamp(3rem, 11.5vw, 165px)', letterSpacing: '-0.03em' }}>
            Stay in the frequency
          </h2>

          {/* Platform rows */}
          <div className="flex flex-col">
            {[
              { name: "musikgo",    logo: IMG_LOGO_MUSIKGO },
              { name: "ripple tube", logo: IMG_LOGO_RIPPLE },
              { name: "vue podcast", logo: IMG_LOGO_VUE },
            ].map(({ name, logo }) => (
              <div key={name} className="border-t border-b border-[#97b2ce] flex items-center justify-between py-[24px]">
                <p className={`${ANTON} text-[#010314] text-[64px] tracking-[-1.92px] uppercase leading-[1.2] whitespace-nowrap`}>
                  [ {name} ]
                </p>
                <img src={logo} alt={name} className="w-[64px] h-[64px] object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="bg-[#010314] px-[60px] py-[80px] overflow-hidden relative min-h-[600px]">
        {/* Giant bg "Lyria" */}
        <p className={`${ANTON} absolute bottom-[180px] left-0 text-[#bbdbfa] uppercase leading-[1.2] pointer-events-none select-none`}
          style={{ fontSize: 'clamp(8rem, 53vw, 765px)', letterSpacing: '-0.03em', opacity: 1 }}>
          Lyria
        </p>

        <div className="relative z-10 flex flex-col gap-[64px]">
          {/* Top row */}
          <div className="flex items-start justify-between w-full">
            <span className={`${ANTON} text-[#bbdbfa] text-[54px] tracking-[-1.61px] uppercase leading-[1.2]`}>Lyria</span>

            <div className="flex gap-[80px]">
              {[
                { heading: "Quick links", links: ["Home v.1", "Home v.2", "Home v.3", "About Us"] },
                { heading: "Quick links", links: ["Episodes V.1", "Episodes V.2", "Episodes V.3", "Internal episodes"] },
                { heading: "Quick links", links: ["Blogs", "Internal blogs", "Contact v.1", "Contact v.2", "Contact v.3"] },
              ].map(({ heading, links }, i) => (
                <div key={i} className="flex flex-col gap-[20px]">
                  <p className={`${INTER} font-medium text-[20px] text-white tracking-[3.2px] uppercase`}>{heading}</p>
                  <div className="flex flex-col gap-[26px]">
                    {links.map((l) => (
                      <a key={l} href="#" className={`${INTER} font-medium text-[16px] text-[#676872] tracking-[2.56px] uppercase hover:text-white transition-colors`}>{l}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <p className={`${INTER} font-normal text-[16px] ${BODY} leading-[24px] tracking-[-0.48px]`}>
            © 2025 temlis. All right Reserved
          </p>
        </div>
      </footer>

    </main>
  )
}
