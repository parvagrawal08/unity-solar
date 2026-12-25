import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CircleHelp, Compass, Factory, House, Leaf, Menu, MessageCircle, MoveUpRight, Phone, Sun, TreePine, Wrench, X, Zap } from 'lucide-react';
import { faqs, navLinks, projectPhotos, services, site } from './data/site';

const Logo = ({ compact = false, showName = false }: { compact?: boolean; showName?: boolean }) => (
  <a href="#home" aria-label="Unity Solar home" className="flex items-center gap-2.5">
    <img src="/unity-solar-logo.png" alt="Unity Solar — One Nation One Energy" className={`brand-logo w-auto object-contain ${compact ? 'h-10' : 'h-14'}`} />
    {showName && <span className="whitespace-nowrap font-display text-[13px] font-semibold tracking-[.08em] text-[#102b45] sm:text-sm">UNITY SOLAR</span>}
  </a>
);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState('');
  const [formError, setFormError] = useState('');
  const [pastHero, setPastHero] = useState(false);

  // The floating WhatsApp button stays hidden while the hero is on screen so it never covers it.
  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero || !('IntersectionObserver' in window)) {
      setPastHero(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { rootMargin: '0px 0px -50% 0px' });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const target = hash ? document.getElementById(decodeURIComponent(hash)) : null;
    if (target) {
      target.classList.add('is-visible');
      window.requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }));
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const main = document.querySelector('main');
    if (!main) return;

    const sections = main.querySelectorAll<HTMLElement>(':scope > section:not(#home), :scope > footer');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    main.dataset.scrollReveal = 'enabled';
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setFormStatus('');
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const phone = String(data.get('phone') || '').replace(/[^\d+]/g, '');
    const email = String(data.get('email') || '').trim();
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid phone number with at least 10 digits.');
      form.querySelector<HTMLInputElement>('#phone')?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      form.querySelector<HTMLInputElement>('#email')?.focus();
      return;
    }
    const fields = [
      ['Name', data.get('name')], ['Phone', phone], ['Email', email],
      ['City', data.get('city')], ['Property type', data.get('propertyType')],
      ['Monthly electricity bill', data.get('bill')], ['Message', data.get('message')],
    ];
    const message = `Hello Unity Solar, I would like to enquire about a solar solution.\n\n${fields.map(([key, value]) => `${key}: ${value}`).join('\n')}`;
    const link = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(link, '_blank', 'noopener,noreferrer');
    setFormStatus(link);
  };

  const quote = () => goTo('#contact');
  const actionLink = `https://wa.me/${site.whatsapp}`;

  return (
    <main className="min-h-[100dvh] overflow-x-clip">
      <div className="bg-[#102b45] text-[#e7f4f3]">
        <div className="wrap flex min-h-10 items-center justify-between gap-3 text-[10px] tracking-[.08em] sm:text-[11px]">
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#f5aa2e]" /> Serving homes & businesses across Uttar Pradesh</span>
          <a href={`tel:+91${site.phone}`} className="hidden items-center gap-2 transition-colors hover:text-[#71d9dc] sm:flex"><Phone size={12} /> {site.phoneDisplay}</a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-[#dce4e5] bg-[#f8f8f4]/95 shadow-[0_5px_22px_rgba(19,48,59,.045)] backdrop-blur-xl">
        <div className="wrap flex h-[78px] items-center justify-between">
          <Logo showName />
          <nav className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7" aria-label="Main navigation">
            {navLinks.map((item) => <a key={item.href} href={item.href} className="relative py-2 text-[12px] font-semibold text-[#31475b] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#0b8990] after:transition-transform hover:text-[#078c99] hover:after:scale-x-100">{item.label}</a>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a href={actionLink} target="_blank" rel="noreferrer" aria-label="Message Unity Solar on WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-[#c8d6d9] text-[#126d79] transition hover:bg-[#e5f4f2]"><MessageCircle size={17} /></a>
            <button onClick={quote} className="flex h-11 items-center gap-3 rounded-full bg-[#102b45] px-5 text-xs font-bold text-white transition hover:bg-[#0a7985] focus-ring">Get free quote <ArrowUpRight size={15} /></button>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-[#d3dfe1] text-[#132d45] lg:hidden focus-ring" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
        {menuOpen && <div className="menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-78px)] overflow-y-auto overscroll-contain border-b border-[#dce4e5] bg-[#f8f8f4] px-5 pb-6 shadow-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-lg flex-col">
            {navLinks.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="border-b border-[#e2e9e8] py-3.5 text-sm font-semibold text-[#253b50]">{item.label}</a>)}
            <button onClick={quote} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#102b45] py-3.5 text-sm font-bold text-white">Get free quote <ArrowRight size={16} /></button>
            <div className="mt-4 flex gap-3">
              <a href={`tel:+91${site.phone}`} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#cbd9da] py-3 text-xs font-bold"><Phone size={14} /> Call now</a>
              <a href={actionLink} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#cbd9da] py-3 text-xs font-bold"><MessageCircle size={14} /> WhatsApp</a>
            </div>
          </nav>
        </div>}
      </header>

      <section id="home" className="hero relative flex flex-col overflow-hidden bg-[#102b45] text-white">
        <div className="hero-photo absolute inset-0" />
        <div className="absolute -right-40 -top-32 h-[570px] w-[570px] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-1 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="hero-body wrap relative z-10 grid flex-1 content-center gap-8 py-12 sm:py-16 md:grid-cols-[1.05fr_.95fr] md:items-center">
          <div className="min-w-0 max-w-[690px]">
            <p className="eyebrow reveal text-[#8ce0df]">Solar, made local</p>
            <h1 className="font-display reveal delay-1 hero-title mt-6 max-w-[740px] font-semibold leading-[1.01] tracking-[-.065em]">Powering Uttar Pradesh with <span className="text-[#5bd2d2]">clean energy.</span></h1>
            <p className="reveal delay-2 mt-6 max-w-[510px] text-[15px] leading-7 text-[#e1eaf0] md:text-[17px]">Complete solar EPC for homes and businesses — from thoughtful system design and installation to the support that follows.</p>
            <div className="hero-actions reveal delay-3 mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <button onClick={quote} className="group flex min-h-14 items-center justify-center gap-5 rounded-full bg-[#f4ad38] px-6 text-sm font-bold text-[#142b42] shadow-[0_10px_30px_rgba(244,173,56,.18)] transition hover:-translate-y-0.5 hover:bg-[#ffd17c] focus-ring">Get a free quote <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
              <a href={`tel:+91${site.phone}`} className="flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/35 px-6 text-sm font-bold text-white transition hover:bg-white/10 focus-ring"><Phone size={16} /> Call now</a>
            </div>
            <div className="hero-location mt-10 hidden items-center gap-3 text-xs text-[#c6d8e1] sm:flex"><span className="grid h-8 w-8 place-items-center rounded-full border border-white/25"><Compass size={15} /></span> Lucknow & Auraiya · Service across Uttar Pradesh</div>
          </div>
          <div className="hidden justify-end md:flex">
            <div className="relative mt-0 w-[238px] rounded-[26px] border border-white/20 bg-[#102b45]/72 p-7 shadow-2xl backdrop-blur-md">
              <Sun className="mb-9 text-[#f4ad38]" size={27} strokeWidth={1.5} />
              <p className="font-display text-4xl font-semibold tracking-[-.05em]">{site.projects}</p>
              <p className="mt-2 text-xs leading-5 text-[#d4e1e7]">Solar Projects Completed</p>
              <div className="mt-7 h-px bg-white/20" />
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[.16em] text-[#83dcda]">EPC + AMC</p>
              <p className="mt-1 text-xs text-[#d4e1e7]">Design to ongoing care</p>
              <span className="absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full bg-[#f4ad38] text-[#102b45]"><Zap size={17} /></span>
            </div>
          </div>
        </div>
        <div className="relative z-10 border-t border-white/15 bg-[#0e2941]/65 backdrop-blur">
          <div className="stats-grid wrap grid grid-cols-2 gap-y-2 py-4 md:grid-cols-5">
            {[
              [site.projects, 'Solar Projects Completed'],
              [site.capacityInstalled, 'Capacity Installed'],
              ['2025', 'established'],
              ['UP-wide', 'service area'],
              ['EPC + AMC', 'end-to-end care'],
            ].map(([value, label]) => <div key={label} className="stat min-w-0 px-3 py-2 lg:px-8"><p className="font-display text-lg font-semibold tracking-tight text-white md:text-xl">{value}</p><p className="mt-1 text-[10px] text-[#c5d8e1] md:text-xs">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section id="environmental-impact" className="site-section relative overflow-hidden bg-[#102b45] py-20 text-white md:py-28">
        <div className="soft-grid absolute inset-0 opacity-[.14]" />
        <div className="wrap relative">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-[#88d8d7]">Illustrative environmental impact</p>
              <h2 className="section-title mt-5 max-w-[700px]">Clean Energy. <span className="text-[#5bd2d2]">Greener Tomorrow.</span></h2>
            </div>
            <p className="max-w-[380px] text-sm leading-6 text-[#c8d8e0]">Estimates for a hypothetical 200 kW rooftop solar plant under suitable operating and grid conditions.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-[22px] border border-white/20 bg-[#f8f9f5] p-6 text-[#102b45] shadow-[0_16px_34px_rgba(0,0,0,.12)] md:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#d9f2ed] text-[#087f8b]"><Leaf size={21} aria-hidden="true" /></span>
                <div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#087f8b]">Environmental estimate</p><h3 className="mt-1 font-display text-lg font-semibold">CO₂ Savings</h3></div>
              </div>
              <p className="mt-7 font-display text-[clamp(34px,5vw,54px)] font-semibold tracking-[-.06em]">560–720 <span className="text-lg tracking-normal">kg</span></p>
              <p className="mt-1 text-sm font-semibold">CO₂ saved per day</p>
              <p className="mt-3 text-xs leading-5 text-[#64747b]">Illustrative avoided emissions under suitable operating and grid conditions for a hypothetical 200 kW rooftop system.</p>
            </article>
            <article className="rounded-[22px] border border-white/20 bg-[#f8f9f5] p-6 text-[#102b45] shadow-[0_16px_34px_rgba(0,0,0,.12)] md:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff0d5] text-[#c87517]"><TreePine size={21} aria-hidden="true" /></span>
                <div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#c87517]">Illustrative comparison</p><h3 className="mt-1 font-display text-lg font-semibold">Tree-Equivalent Impact</h3></div>
              </div>
              <p className="mt-7 font-display text-[clamp(34px,5vw,54px)] font-semibold tracking-[-.06em]">9,300–12,000</p>
              <p className="mt-1 text-sm font-semibold">mature tree equivalents</p>
              <p className="mt-3 text-xs leading-5 text-[#64747b]">Approximate annual carbon-absorption comparison; the equivalence depends on assumptions used.</p>
            </article>
          </div>
          <p className="mt-6 max-w-[1000px] text-[11px] leading-5 text-[#c8d8e0]">Illustrative estimates for a hypothetical 200 kW rooftop solar plant only. Actual results depend on sunlight, system performance, location and grid emission factors. Tree equivalence is approximate and depends on the assumptions used. These figures do not imply that Unity Solar operates a 200 kW plant or has achieved these savings.</p>
        </div>
      </section>

      <section id="about" className="site-section relative py-20 md:py-32">
        <div className="wrap grid gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-24">
          <div>
            <p className="eyebrow">A brighter way forward</p>
            <h2 className="section-title mt-5 max-w-[430px]">Energy for the places we call home.</h2>
            <div className="mt-9 flex items-center gap-4 border-t border-[#d8e1df] pt-5">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-[#d9f2ed] text-[#097c86]"><Sun size={20} /></div>
              <div><p className="text-sm font-bold">ONE NATION ONE ENERGY</p><p className="mt-1 text-xs text-[#6d7c83]">Unity Solar · Uttar Pradesh</p></div>
            </div>
          </div>
          <div className="pt-2 md:pt-10">
            <p className="text-[17px] leading-8 text-[#405466]">Unity Solar is a solar EPC company helping residential and commercial customers make better use of the sun. We bring together design, engineering, procurement and construction to take a solar project from the first conversation through installation.</p>
            <p className="mt-5 text-[15px] leading-7 text-[#64737a]">And the relationship does not have to end when the panels are in place. Maintenance, Annual Maintenance Contracts and post-installation support help customers keep their systems cared for over time.</p>
            <a href="#services" className="mt-8 inline-flex items-center gap-3 border-b border-[#078c99] pb-2 text-sm font-bold text-[#087c89]">Explore what we do <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section id="services" className="site-section bg-[#edf3f0] py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div><p className="eyebrow">What we do</p><h2 className="section-title mt-5 max-w-[630px]">One partner, across your solar journey.</h2></div>
            <p className="max-w-[340px] pb-1 text-sm leading-6 text-[#5e7078]">From the first roof assessment to ongoing maintenance, find the support your property needs.</p>
          </div>
          <div className="mt-14 grid gap-3 md:grid-cols-6">
            {services.map((service, index) => {
              const Icon = [House, Factory, Zap, Wrench, Compass][index];
              return <article key={service.number} className={`group flex min-h-[250px] flex-col justify-between rounded-[20px] border border-[#d6e2df] bg-[#f8f9f5] p-6 shadow-[0_5px_20px_rgba(19,48,59,.025)] transition duration-300 hover:-translate-y-1 hover:border-[#81c7c5] hover:bg-white hover:shadow-[0_16px_34px_rgba(19,48,59,.09)] ${index < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
                <div className="flex items-start justify-between"><span className="font-mono text-[11px] tracking-widest text-[#92a3a6]">{service.number}</span><span className="grid h-11 w-11 place-items-center rounded-full bg-[#d9f2ed] text-[#087f8b] transition group-hover:bg-[#f4ad38] group-hover:text-[#17324a]"><Icon size={19} strokeWidth={1.7} /></span></div>
                <div className="mt-10"><h3 className="font-display text-[21px] font-semibold tracking-[-.04em]">{service.title}</h3><p className="mt-3 text-[13px] leading-6 text-[#64747b]">{service.desc}</p><p className="mt-5 text-[10px] font-bold uppercase tracking-[.13em] text-[#087f8b]">{service.tags}</p></div>
              </article>;
            })}
          </div>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[20px] bg-[#102b45] p-6 text-white shadow-[0_14px_35px_rgba(16,43,69,.12)] sm:flex-row sm:items-center sm:px-8">
            <p className="text-sm text-[#dae5e8]">Not sure which system fits? Start with a conversation.</p>
            <button onClick={quote} className="inline-flex items-center gap-2 text-sm font-bold text-[#f7bc57] hover:text-white">Talk to our team <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      <section id="why-unity" className="relative overflow-hidden bg-[#102b45] py-20 text-white md:py-32">
        <div className="soft-grid absolute inset-0 opacity-[.17]" />
        <div className="wrap relative grid gap-14 md:grid-cols-[.9fr_1.1fr]">
          <div><p className="eyebrow text-[#88d8d7]">The Unity difference</p><h2 className="section-title mt-5 max-w-[460px]">Good energy is more than panels.</h2><p className="mt-6 max-w-[390px] text-sm leading-7 text-[#c8d8e0]">A solar project deserves thoughtful planning, capable installation and a team you can reach when you need support.</p>
            <button onClick={quote} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4ad38] px-5 py-3.5 text-xs font-bold text-[#102b45] transition hover:bg-[#ffd17c] focus-ring">Start a conversation <ArrowUpRight size={15} /></button>
          </div>
          <div className="grid gap-0 sm:grid-cols-2">
            {[
              ['Complete EPC', 'Design, engineering, procurement and construction under one roof.'],
              ['Quality brands', 'Supported and installed brands include Havells, Adani, Polycab, Tata and Reliance.'],
              ['Professional installation', 'A considered process from site assessment through installation.'],
              ['Support that stays', 'AMC, maintenance and post-installation support for your system.'],
              ['Guidance on processes', 'Assistance understanding subsidy-related processes and net metering.'],
              ['Rooted in Uttar Pradesh', 'Serving customers across the state, with primary locations in Lucknow and Auraiya.'],
            ].map(([title, text], index) => <div key={title} className="border-t border-white/20 py-6 sm:px-5 sm:even:border-l sm:first:border-t-0 sm:nth-[2]:border-t-0">
              <p className="font-mono text-[10px] tracking-widest text-[#f4ad38]">0{index + 1}</p><h3 className="mt-3 font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-xs leading-5 text-[#c1d2dc]">{text}</p>
            </div>)}
          </div>
        </div>
      </section>

      <section id="projects" className="site-section bg-[#f8f8f4] py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow">Project gallery</p><h2 className="section-title mt-5">Made for Uttar Pradesh.</h2></div><p className="max-w-[360px] text-sm leading-6 text-[#67777d]">A closer look at rooftop solar, system equipment and mounting work from the field.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectPhotos.map((photo) => <figure key={photo.label} className="group min-w-0 overflow-hidden rounded-[18px] border border-[#cfdddc] bg-white shadow-[0_5px_20px_rgba(19,48,59,.035)] transition hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(19,48,59,.09)]">
              <div className="aspect-[4/3] overflow-hidden bg-[#dfe8e5]">
                <img
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035] ${photo.objectPosition}`}
                />
              </div>
              <figcaption className="px-4 py-3 text-xs font-semibold text-[#31495c]">{photo.label}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e0e5df] bg-[#f0f2ec] py-16">
        <div className="wrap grid gap-8 md:grid-cols-[.7fr_1.3fr] md:items-center">
          <div><p className="eyebrow">Supported & installed brands</p><h2 className="mt-4 font-display text-2xl font-semibold tracking-[-.04em]">Equipment options, chosen for your design.</h2><p className="mt-3 text-xs leading-5 text-[#68787c]">Brand availability depends on system design and procurement.</p></div>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5 md:justify-end">{site.brands.map((brand) => <span key={brand} className="font-display text-xl font-bold tracking-[-.045em] text-[#334c60]">{brand}</span>)}</div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f4ac39] py-16 md:py-20">
        <div className="wrap grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-[760px]"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#554012]">PM Surya Ghar</p><h2 className="font-display mt-4 text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-.05em] text-[#142b42]">{site.credential}</h2><p className="mt-3 max-w-[590px] text-sm leading-6 text-[#584820]">For information about applicable assistance, eligibility and process, please speak with our team. Terms and approvals are subject to relevant authorities.</p></div>
          <div className="grid h-[82px] w-[82px] place-items-center rounded-full border border-[#7c601d]/40 text-[#25374a]"><Sun size={35} strokeWidth={1.2} /></div>
        </div>
      </section>

      <section className="site-section bg-[#f8f8f4] py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-12 md:grid-cols-[.9fr_1.1fr]">
            <div><p className="eyebrow">Clear steps, shared upfront</p><h2 className="section-title mt-5 max-w-[440px]">From first hello to ongoing care.</h2><p className="mt-5 max-w-[380px] text-sm leading-6 text-[#64747b]">A practical path that starts with your needs and fits the property.</p></div>
            <ol className="border-t border-[#d8e1df]">
              {[
                ['01', 'Consultation', 'Talk through your needs, location and energy use.'],
                ['02', 'Site assessment', 'Understand the roof, site conditions and requirements.'],
                ['03', 'System design', 'Develop a configuration suited to the property.'],
                ['04', 'Installation', 'Coordinate procurement and solar system installation.'],
                ['05', 'Support & AMC', 'Discuss maintenance and ongoing after-sales support.'],
              ].map(([num, title, text]) => <li key={num} className="grid grid-cols-[45px_1fr] gap-3 border-b border-[#d8e1df] py-5">
                <span className="font-mono text-xs text-[#0b8a92]">{num}</span><div><h3 className="font-display text-base font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-[#708087]">{text}</p></div>
              </li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#eaf1ed] py-20">
        <div className="wrap grid gap-7 md:grid-cols-[1fr_1.25fr] md:items-center">
          <div><p className="eyebrow">Google Business</p><h2 className="font-display mt-5 text-3xl font-semibold tracking-[-.05em] md:text-4xl">Reviews belong to our customers.</h2><p className="mt-4 max-w-[420px] text-sm leading-6 text-[#5f7278]">We do not publish review quotes here until customer feedback is available to share.</p></div>
          <div className="flex flex-col justify-between gap-5 border border-[#ccdbd7] bg-[#f8f9f5] p-7 sm:flex-row sm:items-center md:p-9">
            <div className="flex items-start gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#d7eeeb] text-[#087c89]"><CircleHelp size={20} /></div><div><p className="font-display text-lg font-semibold">Google customer reviews will appear here</p><p className="mt-2 text-xs leading-5 text-[#748187]">No customer reviews or ratings are shown as placeholders.</p></div></div>
            <a href={site.maps} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-[#087c89]">Visit Google Business <MoveUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <section id="faq" className="site-section py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-[.72fr_1.28fr]">
          <div><p className="eyebrow">Questions, answered</p><h2 className="section-title mt-5">A little more clarity.</h2><p className="mt-5 max-w-[330px] text-sm leading-6 text-[#68777d]">Have a question about your roof or bill? Our team can help you work through it.</p><a href={`tel:+91${site.phone}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#087c89]"><Phone size={15} /> Call {site.phoneDisplay}</a></div>
          <div className="border-t border-[#d8e1df]">
            {faqs.map((item, index) => <div key={item.q} className="border-b border-[#d8e1df]">
              <h3><button aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-5 py-5 text-left font-display text-[15px] font-semibold tracking-[-.02em] focus-ring">{item.q}<ChevronDown size={18} className={`shrink-0 text-[#087c89] transition-transform ${openFaq === index ? 'rotate-180' : ''}`} /></button></h3>
              <div id={`faq-answer-${index}`} className="faq-content" data-open={openFaq === index}><div className="faq-inner"><p className="max-w-[650px] pb-5 pr-8 text-[13px] leading-6 text-[#64747b]">{item.a}</p></div></div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#102b45] py-16 text-white md:py-20">
        <div className="absolute -right-28 -top-48 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="wrap relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="eyebrow text-[#8ce0df]">Across the state</p><h2 className="font-display mt-5 text-[clamp(33px,5vw,56px)] font-semibold leading-tight tracking-[-.055em]">Serving Homes &amp; Businesses Across Uttar Pradesh</h2><p className="mt-4 text-sm text-[#c7d8df]">Primary locations in Lucknow and Auraiya. Service available across Uttar Pradesh.</p></div>
          <a href={site.maps} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full border border-white/30 px-5 py-3.5 text-xs font-bold transition hover:bg-white/10">Find us on Google Maps <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <section id="contact" className="site-section bg-[#f2f4ef] py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Let's make a start</p><h2 className="section-title mt-5 max-w-[460px]">Tell us what you're looking to power.</h2><p className="mt-5 max-w-[390px] text-sm leading-6 text-[#62737a]">Share a few details and we'll prepare a WhatsApp message for you to continue the conversation with our team.</p>
            <div className="mt-9 space-y-5 border-t border-[#d6e0dc] pt-6">
              <a href={`tel:+91${site.phone}`} className="group flex items-center gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#087c89]"><Phone size={16} /></span><span><span className="block text-[10px] font-bold uppercase tracking-widest text-[#738187]">Call / WhatsApp</span><span className="mt-1 block text-sm font-semibold group-hover:text-[#087c89]">{site.phoneDisplay}</span></span></a>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#087c89]"><MessageCircle size={16} /></span><span><span className="block text-[10px] font-bold uppercase tracking-widest text-[#738187]">Email</span><span className="mt-1 block text-sm font-semibold group-hover:text-[#087c89]">{site.email}</span></span></a>
              <div className="flex items-center gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#087c89]"><Sun size={16} /></span><span><span className="block text-[10px] font-bold uppercase tracking-widest text-[#738187]">Hours</span><span className="mt-1 block text-sm font-semibold">{site.hours}</span></span></div>
            </div>
            <div className="mt-7 flex gap-3"><a href={site.maps} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#cbd9d5] px-4 py-2.5 text-[11px] font-bold transition hover:bg-white">Google Maps <ArrowUpRight size={13} /></a><a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#cbd9d5] px-4 py-2.5 text-[11px] font-bold transition hover:bg-white">Instagram <ArrowUpRight size={13} /></a></div>
          </div>
          <form onSubmit={onSubmit} className="rounded-[24px] border border-[#dbe3df] bg-[#fbfcf8] p-6 shadow-[0_20px_60px_rgba(26,58,70,.09)] md:p-9" noValidate>
            <div className="mb-7 flex items-center justify-between gap-4"><div><p className="font-display text-xl font-semibold tracking-[-.04em]">Request a solar conversation</p><p className="mt-1 text-xs text-[#748187]">All fields are required.</p></div><span className="grid h-11 w-11 place-items-center rounded-full bg-[#d9f2ed] text-[#087c89]"><Sun size={19} /></span></div>
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-[#405565]">Name<input id="name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" className="mt-2 h-12 w-full rounded-xl border border-[#d6e0dc] bg-white px-4 text-sm text-[#12253c] placeholder:text-[#a0abad] focus:border-[#078c99] focus:outline-none focus:ring-2 focus:ring-[#078c99]/15" /></label>
              <label className="block text-xs font-semibold text-[#405565]">Phone<input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={20} placeholder="+91" className="mt-2 h-12 w-full rounded-xl border border-[#d6e0dc] bg-white px-4 text-sm text-[#12253c] placeholder:text-[#a0abad] focus:border-[#078c99] focus:outline-none focus:ring-2 focus:ring-[#078c99]/15" /></label>
              <label className="block text-xs font-semibold text-[#405565]">Email<input id="email" name="email" type="email" autoComplete="email" required maxLength={150} placeholder="you@example.com" className="mt-2 h-12 w-full rounded-xl border border-[#d6e0dc] bg-white px-4 text-sm text-[#12253c] placeholder:text-[#a0abad] focus:border-[#078c99] focus:outline-none focus:ring-2 focus:ring-[#078c99]/15" /></label>
              <label className="block text-xs font-semibold text-[#405565]">City<input id="city" name="city" autoComplete="address-level2" required maxLength={100} placeholder="Your city" className="mt-2 h-12 w-full rounded-xl border border-[#d6e0dc] bg-white px-4 text-sm text-[#12253c] placeholder:text-[#a0abad] focus:border-[#078c99] focus:outline-none focus:ring-2 focus:ring-[#078c99]/15" /></label>
              <label className="block text-xs font-semibold text-[#405565]">Property type<select id="propertyType" name="propertyType" required defaultValue="" className="mt-2 h-12 w-full rounded-xl border border-[#d6e0dc] bg-white px-4 text-sm text-[#526570] focus:border-[#078c99] focus:outline-none focus:ring-2 focus:ring-[#078c99]/15"><option value="" disabled>Select a property</option><option>Home</option><option>Commercial</option><option>Industrial</option><option>Other</option></select></label>
              <label className="block text-xs font-semibold text-[#405565]">Monthly electricity bill<input id="bill" name="bill" required maxLength={40} placeholder="For example, ₹4,000" className="mt-2 h-12 w-full rounded-xl border border-[#d6e0dc] bg-white px-4 text-sm text-[#12253c] placeholder:text-[#a0abad] focus:border-[#078c99] focus:outline-none focus:ring-2 focus:ring-[#078c99]/15" /></label>
              <label className="block text-xs font-semibold text-[#405565] sm:col-span-2">Message<textarea id="message" name="message" required maxLength={1000} rows={4} placeholder="Tell us a little about what you need..." className="mt-2 w-full resize-y rounded-xl border border-[#d6e0dc] bg-white px-4 py-3 text-sm text-[#12253c] placeholder:text-[#a0abad] focus:border-[#078c99] focus:outline-none focus:ring-2 focus:ring-[#078c99]/15" /></label>
            </div>
            {formError && <p role="alert" className="mt-4 rounded-xl border border-[#e6bcbc] bg-[#fff4f1] px-4 py-3 text-xs text-[#9b3a31]">{formError}</p>}
            {formStatus && <div role="status" className="mt-4 rounded-xl border border-[#b9dcd4] bg-[#e9f6ef] px-4 py-3.5"><p className="flex items-center gap-2 text-sm font-bold text-[#19694e]"><Check size={16} /> Your message is ready in WhatsApp</p><p className="mt-1 text-xs leading-5 text-[#4e7165]">Unity Solar has not received this enquiry yet. WhatsApp will open so you can review and send it.</p><a href={formStatus} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#087c89]">Continue to WhatsApp <ArrowUpRight size={13} /></a></div>}
            <button type="submit" className="mt-6 flex h-13 w-full items-center justify-center gap-3 rounded-full bg-[#102b45] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#087c89] focus-ring"><MessageCircle size={17} /> Prepare WhatsApp enquiry <ArrowRight size={16} /></button>
            <p className="mt-3 text-center text-[10px] leading-5 text-[#899397]">This form prepares a message for WhatsApp; it does not send or email your details.</p>
          </form>
        </div>
      </section>

      <footer className="site-footer bg-[#0d243a] pt-12 text-white">
        <div className="wrap">
          <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.2fr_.8fr_1fr]">
            <div><Logo compact /><p className="mt-4 text-[10px] font-bold tracking-[.18em] text-[#f4ad38]">{site.tagline}</p><p className="mt-4 max-w-[280px] text-xs leading-6 text-[#b9cbd4]">Solar EPC, installation and ongoing support for homes and businesses across Uttar Pradesh.</p></div>
            <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#82d8d6]">Explore</p><div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">{navLinks.map((link) => <a key={link.href} href={link.href} className="text-xs text-[#c4d2d8] transition hover:text-white">{link.label}</a>)}</div></div>
            <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#82d8d6]">Reach us</p><div className="mt-4 space-y-3 text-xs text-[#c4d2d8]"><a className="block hover:text-white" href={`tel:+91${site.phone}`}>{site.phoneDisplay}</a><a className="block hover:text-white" href={`mailto:${site.email}`}>{site.email}</a><p>{site.locations.join(' & ')} · {site.serviceArea}</p><p>{site.hours}</p></div></div>
          </div>
          <div className="flex flex-col justify-between gap-4 pt-6 text-[10px] text-[#92a6b2] sm:flex-row sm:items-center"><p>© {new Date().getFullYear()} Unity Solar. All rights reserved.</p><div className="flex flex-wrap gap-x-5 gap-y-2"><a href={site.maps} target="_blank" rel="noreferrer" className="hover:text-white">Google Maps</a><a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a><span title="Privacy policy details will be added by Unity Solar">Privacy Policy · Details coming soon</span></div></div>
        </div>
      </footer>
      <a href={actionLink} target="_blank" rel="noreferrer" aria-label="Chat with Unity Solar on WhatsApp" className={`floating-whatsapp fixed bottom-6 right-6 z-[60] hidden min-h-14 items-center gap-3 rounded-full bg-[#087c70] px-5 text-sm font-bold !text-white transition-all duration-200 focus-ring lg:inline-flex ${pastHero ? '' : 'invisible translate-y-3 opacity-0'}`}>
        <MessageCircle size={19} strokeWidth={2.2} /> Chat on WhatsApp <ArrowUpRight size={15} />
      </a>
      <div role="group" aria-label="Quick contact actions" className="mobile-actions fixed inset-x-0 bottom-0 z-40 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)] gap-2 border-t border-[#dbe3df] bg-[#f8f8f4]/95 pt-2 backdrop-blur-lg lg:hidden">
        <button type="button" onClick={quote} className="flex min-h-12 items-center justify-center gap-1 rounded-full bg-[#f4ad38] whitespace-nowrap px-2 text-xs font-bold text-[#142b42] focus-ring"><ArrowUpRight size={14} /> Quote</button>
        <a href={`tel:+91${site.phone}`} aria-label={`Call Unity Solar at ${site.phoneDisplay}`} className="flex min-h-12 items-center justify-center gap-1 rounded-full bg-[#102b45] whitespace-nowrap px-2 text-xs font-bold !text-white focus-ring"><Phone size={14} /> Call</a>
        <a href={actionLink} target="_blank" rel="noreferrer" aria-label="Message Unity Solar on WhatsApp" className="flex min-h-12 items-center justify-center gap-1 rounded-full bg-[#087c70] whitespace-nowrap px-2 text-xs font-bold !text-white focus-ring"><MessageCircle size={14} /> WhatsApp</a>
      </div>
    </main>
  );
}

export default App;
