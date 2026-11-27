import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { categories, messenger, products } from './catalog.js';
import './style.css';

const catalogPath = '/produktet';
const isCatalog = location.pathname.replace(/\/$/, '') === catalogPath;
const homeAnchor = (id) => isCatalog ? `/#${id}` : `#${id}`;
const photoPath = (photo) => `/foto/${photo.file}`;

function Icon({ name, size = 24 }) {
  const shapes = {
    bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
    droplet: <path d="M12 2c4 5 7 8.3 7 12a7 7 0 0 1-14 0c0-3.7 3-7 7-12Z M9 15a3 3 0 0 0 3 3" />,
    message: <path d="M21 11.5a9 9 0 0 1-9.3 9 10 10 0 0 1-3-.5L4 22v-4a9 9 0 1 1 17-6.5Z M8 12h8 M8 15h5" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    previous: <path d="m15 5-7 7 7 7" />,
    next: <path d="m9 5 7 7-7 7" />,
    image: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="1.5" /><path d="m21 16-5-5L6 21" /></>,
  };

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {shapes[name]}
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="/" aria-label="Elektro Edi, ballina">
      <img src="/shenje.svg" alt="" width="44" height="44" />
      <span>ELEKTRO <strong>EDI</strong></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        event.currentTarget.querySelector('.menu-toggle').focus();
      }
    }}>
      <div className="shell header-inner">
        <Brand />
        <button className="menu-toggle icon-button" type="button" aria-controls="navigimi"
          aria-label={open ? 'Mbyll menynë' : 'Hap menynë'} aria-expanded={open}
          onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="navigimi" className={open ? 'nav nav-open' : 'nav'} aria-label="Menyja kryesore">
          <a href="/" aria-current={isCatalog ? undefined : 'page'}>Ballina</a>
          <a href={homeAnchor('sherbimet')} onClick={() => setOpen(false)}>Shërbimet</a>
          <a href={catalogPath} aria-current={isCatalog ? 'page' : undefined}>Produktet</a>
          <a className="button nav-contact" href={homeAnchor('kontakti')} onClick={() => setOpen(false)}>Kontakti</a>
        </nav>
      </div>
    </header>
  );
}

function Contact() {
  return (
    <section className="contact" id="kontakti" aria-labelledby="titulli-kontakti">
      <div className="shell contact-inner">
        <div>
          <p className="eyebrow">Kontakti</p>
          <h2 id="titulli-kontakti">Ke një projekt në mendje?</h2>
          <p>Na shkruaj për punën që të duhet, vendndodhjen dhe afatin. Nëse ke foto, mund t’i dërgosh në Messenger.</p>
        </div>
        <a className="button button-accent" href={messenger}><Icon name="message" size={21} /> Shkruaj në Messenger</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <Brand />
        <span>Instalime elektrike dhe sanitari</span>
        <a href="https://www.facebook.com/edison.ismajli.5">Facebook</a>
      </div>
    </footer>
  );
}

const services = [
  {
    icon: 'bolt',
    title: 'Instalime elektrike',
    description: 'Shtrirje e rrjetit elektrik, montim i prizave, ndërprerësve dhe paneleve shpërndarëse.',
    filter: 'elektrike',
  },
  {
    icon: 'droplet',
    title: 'Sanitari e bardhë',
    description: 'Montim i pajisjeve sanitare për banjë, nga lavamanët e tualetet deri te pajisjet për ngrohjen e ujit.',
    filter: 'sanitare',
  },
];

function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Elektrikë dhe sanitari</p>
            <h1>Instalime për<br className="desktop-break" /> <em>shtëpinë tënde.</em></h1>
            <p>Punime elektrike dhe montim i pajisjeve sanitare, nga instalimi i parë deri te detajet e fundit.</p>
            <div className="hero-actions">
              <a className="button button-accent" href={catalogPath}>Shiko produktet</a>
              <a className="button button-outline" href="#kontakti">Na kontakto</a>
            </div>
          </div>
          <figure className="hero-visual">
            <picture>
              <source media="(max-width: 650px)" srcSet="/foto/banjo-760.webp" />
              <img src="/foto/banjo.webp" alt="Banjë me lavaman të bardhë dhe pasqyrë të rrumbullakët me ndriçim" width="1280" height="850" fetchPriority="high" />
            </picture>
            <figcaption>Pamje ilustruese</figcaption>
          </figure>
        </div>
      </section>
      <section className="shell services section" id="sherbimet" aria-labelledby="titulli-sherbimet">
        <div className="section-heading">
          <p className="eyebrow">Shërbimet</p>
          <h2 id="titulli-sherbimet">Çfarë bëjmë</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service" key={service.filter}>
              <span className="service-icon"><Icon name={service.icon} size={29} /></span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="text-link" href={`${catalogPath}?kategoria=${service.filter}`}>Shiko në katalog</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="about" aria-labelledby="titulli-rreth">
        <div className="shell about-inner">
          <img src="/foto/rrjeti-1.jpg" alt="Edi duke punuar në një instalim elektrik" width="500" height="420" loading="lazy" />
          <div>
            <p className="eyebrow">Rreth Elektro Edi</p>
            <h2 id="titulli-rreth">Përshëndetje, jam Edi.</h2>
            <p>Merrem me instalime elektrike dhe montim të pajisjeve sanitare. Më trego çfarë të duhet dhe bashkë mund të përcaktojmë punën që kërkon hapësira jote.</p>
            <a className="text-link" href="#kontakti">Bisedo me Edin</a>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}

function Gallery({ product, onClose }) {
  const dialog = useRef(null);
  const swipeStart = useRef(null);
  const [index, setIndex] = useState(0);
  const { photos, title } = product;
  const multiple = photos.length > 1;

  function move(offset) {
    setIndex((current) => (current + offset + photos.length) % photos.length);
  }

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    document.body.classList.add('modal-open');
    return () => {
      if (element.open) element.close();
      document.body.classList.remove('modal-open');
    };
  }, []);

  return (
    <dialog ref={dialog} className="gallery" aria-labelledby="titulli-galerise"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (!multiple || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className="gallery-inner">
        <header className="gallery-header">
          <div>
            <h2 id="titulli-galerise">{title}</h2>
            <p aria-live="polite">Foto {index + 1} nga {photos.length}{product.illustrative && ' · Pamje ilustruese'}</p>
          </div>
          <button type="button" className="icon-button" aria-label="Mbyll galerinë" onClick={onClose} autoFocus><Icon name="close" /></button>
        </header>
        <div className="gallery-stage" onTouchStart={(event) => { swipeStart.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            if (!multiple || swipeStart.current === null) return;
            const delta = event.changedTouches[0].clientX - swipeStart.current;
            swipeStart.current = null;
            if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
          }}>
          <img src={photoPath(photos[index])} alt={photos[index].alt} />
          {multiple && <>
            <button className="icon-button gallery-previous" type="button" onClick={() => move(-1)} aria-label="Fotoja e mëparshme"><Icon name="previous" /></button>
            <button className="icon-button gallery-next" type="button" onClick={() => move(1)} aria-label="Fotoja tjetër"><Icon name="next" /></button>
          </>}
        </div>
        {multiple && <div className="gallery-thumbnails" aria-label="Zgjidh fotografinë">
          {photos.map((photo, number) => (
            <button type="button" key={photo.file} aria-pressed={index === number}
              aria-label={`Hap foton ${number + 1}`} onClick={() => setIndex(number)}>
              <img src={photoPath(photo)} alt="" />
            </button>
          ))}
        </div>}
      </div>
    </dialog>
  );
}

function currentCategory() {
  const category = new URLSearchParams(location.search).get('kategoria');
  return Object.hasOwn(categories, category) ? category : 'te-gjitha';
}

function Catalog() {
  const [filter, setFilter] = useState(currentCategory);
  const [selected, setSelected] = useState(null);
  const galleryTrigger = useRef(null);
  const filters = { 'te-gjitha': 'Të gjitha', ...categories };
  const visible = products.filter((product) => filter === 'te-gjitha' || product.type === filter);

  useEffect(() => {
    document.title = 'Produktet | Elektro Edi';
    const syncFilter = () => setFilter(currentCategory());
    addEventListener('popstate', syncFilter);
    return () => removeEventListener('popstate', syncFilter);
  }, []);

  function changeFilter(category) {
    if (filter === category) return;
    const url = new URL(location.href);
    if (category === 'te-gjitha') url.searchParams.delete('kategoria');
    else url.searchParams.set('kategoria', category);
    history.pushState(null, '', url);
    setFilter(category);
  }

  function closeGallery() {
    setSelected(null);
    requestAnimationFrame(() => galleryTrigger.current?.focus());
  }

  return (
    <>
      <section className="catalog-intro">
        <div className="shell">
          <p className="eyebrow">Katalogu</p>
          <h1>Produktet</h1>
          <p>Shfleto fotografitë e instalimeve elektrike dhe pajisjeve sanitare. Zgjidh një kategori ose hap galerinë e një produkti.</p>
        </div>
      </section>
      <section className="shell catalog section" aria-label="Katalogu i produkteve">
        <div className="filter-bar" role="group" aria-label="Filtro sipas kategorisë">
          {Object.entries(filters).map(([id, label]) => (
            <button type="button" key={id} aria-pressed={filter === id} onClick={() => changeFilter(id)}>{label}</button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} grupe fotografish</p>
        <div className="product-grid">
          {visible.map((product) => (
            <article className="product" key={product.id}>
              <button type="button" className="product-photo" aria-label={`Hap galerinë për ${product.title}`}
                onClick={(event) => { galleryTrigger.current = event.currentTarget; setSelected(product); }}>
                <img src={photoPath(product.photos[0])} alt="" width="420" height="310" loading="lazy" />
                <span><Icon name="image" size={17} /> {product.photos.length} fotografi</span>
              </button>
              <div className="product-copy">
                <p className="eyebrow">{categories[product.type]}</p>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                {product.illustrative && <p className="photo-note">Pamje ilustruese</p>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Contact />
      {selected && <Gallery product={selected} onClose={closeGallery} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <>
    <a className="skip-link" href="#permbajtja">Kalo te përmbajtja</a>
    <Header />
    <main id="permbajtja" tabIndex={-1}>{isCatalog ? <Catalog /> : <Home />}</main>
    <Footer />
  </>,
);
