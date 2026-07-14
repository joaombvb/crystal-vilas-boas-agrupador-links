import {
  ArrowUpRight,
  CalendarDays,
  ClipboardList,
  Instagram,
  type LucideIcon,
} from 'lucide-react';
import profileImage from './assets/crystal-profile.png';
import logoImage from './assets/crystal-logo.png';

type LinkItem = {
  title: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
  featured?: boolean;
};

const links: LinkItem[] = [
  {
    title: 'Consultoria',
    subtitle: 'Planos acessíveis com equipe especializada e suporte contínuo.',
    href: 'https://crystalvilasboas.com',
    icon: ClipboardList,
    featured: true,
  },
  {
    title: 'Agendar consulta',
    subtitle: 'Atendimento exclusivo com reuniões diretas e acompanhamento personalizado.',
    href: 'https://wa.me/5562999733616?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20consulta%20com%20a%20Dra.%20Crystal.',
    icon: CalendarDays,
  },
  {
    title: 'Instagram',
    subtitle: 'Conheça meu perfil, veja resultados, rotina e fisiculturismo.',
    href: 'https://www.instagram.com/nutricrystalvilasboas/',
    icon: Instagram,
  },
];

function LinkButton({ item }: { item: LinkItem }) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      className={`link-card group ${item.featured ? 'link-card--featured' : ''}`}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${item.title}: ${item.subtitle}`}
    >
      <span className="link-card__icon" aria-hidden="true">
        <Icon size={22} strokeWidth={1.8} />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="link-card__title">{item.title}</span>
        <span className="link-card__subtitle">{item.subtitle}</span>
      </span>

      <span className="link-card__arrow" aria-hidden="true">
        <ArrowUpRight size={19} strokeWidth={1.8} />
      </span>
    </a>
  );
}

export default function App() {
  return (
    <main className="page-shell">
      <div className="background-noise" aria-hidden="true" />
      <div className="orb orb--top" aria-hidden="true" />
      <div className="orb orb--middle" aria-hidden="true" />
      <div className="orb orb--bottom" aria-hidden="true" />

      <section className="profile-card" aria-labelledby="profile-title">
        <header className="profile-header">
          <div className="portrait-frame">
            <div className="portrait-halo" aria-hidden="true" />
            <img
              className="portrait"
              src={profileImage}
              alt="Retrato profissional da nutricionista Crystal Vilas-Bôas"
            />
          </div>

          <p className="eyebrow">Nutricionista esportiva</p>
          <h1 id="profile-title">Crystal Vilas-Bôas</h1>
          <a
            className="username"
            href="https://www.instagram.com/nutricrystalvilasboas/"
            target="_blank"
            rel="noreferrer noopener"
          >
            @nutricrystalvilasboas
          </a>

        </header>

        <nav className="links-list" aria-label="Links principais">
          {links.map((item) => (
            <LinkButton item={item} key={item.title} />
          ))}
        </nav>

        <footer className="profile-footer">
          <div className="footer-divider" aria-hidden="true">
            <span />
            <span className="footer-divider__diamond" />
            <span />
          </div>

          <img
            className="brand-logo"
            src={logoImage}
            alt="Crystal Vilas-Bôas Nutricionista"
          />


        </footer>
      </section>
    </main>
  );
}
