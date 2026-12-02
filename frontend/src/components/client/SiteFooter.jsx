import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';

const columns = [
    {
        title: 'Navigation',
        links: [
            { to: '/', label: 'Menu' },
            { to: '/commander', label: 'Mon panier' },
            { to: '/a-propos', label: 'À propos' },
            { to: '/contact', label: 'Contact' },
        ],
    },
    {
        title: 'Informations',
        links: [
            { to: '/cgu', label: "Conditions d'utilisation" },
            { to: '/confidentialite', label: 'Confidentialité' },
            { to: '/plan-du-site', label: 'Plan du site' },
        ],
    },
    {
        title: 'Restaurateurs',
        links: [
            { to: '/admin/login', label: 'Espace restaurateur' },
            { to: '/admin/register', label: 'Créer mon restaurant' },
        ],
    },
];

export default function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="site-footer-inner">
                <div className="site-footer-brand">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg, #f97316, #ea580c)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <ChefHat size={16} color="white" />
                        </div>
                        <span style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                            Menu<span className="gradient-text">Digital</span>
                        </span>
                    </div>
                    <p>Consultez le menu, commandez en ligne et suivez votre commande en temps réel.</p>
                </div>
                {columns.map((col) => (
                    <nav key={col.title} aria-label={col.title}>
                        <h3>{col.title}</h3>
                        <ul>
                            {col.links.map((l) => (
                                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
            <div className="site-footer-bottom">© {new Date().getFullYear()} MenuDigital. Tous droits réservés.</div>
        </footer>
    );
}
