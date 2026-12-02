import { Link } from 'react-router-dom';
import StaticPage from '../../components/client/StaticPage';

const groups = [
    { title: 'Commander', links: [['/', 'Menu'], ['/commander', 'Mon panier']] },
    { title: 'Informations', links: [['/a-propos', 'À propos'], ['/contact', 'Contact'], ['/cgu', "Conditions d'utilisation"], ['/confidentialite', 'Politique de confidentialité']] },
    { title: 'Restaurateurs', links: [['/admin/login', 'Connexion'], ['/admin/register', 'Créer mon restaurant'], ['/admin/forgot-password', 'Mot de passe oublié']] },
    { title: 'Tableau de bord', links: [['/admin/dashboard', 'Dashboard'], ['/admin/orders', 'Commandes'], ['/admin/dishes', 'Plats'], ['/admin/categories', 'Catégories'], ['/admin/stats', 'Statistiques'], ['/admin/profile', 'Profil']] },
];

export default function SitemapPage() {
    return (
        <StaticPage title="Plan du site" subtitle="Toutes les pages sont accessibles en 3 clics maximum depuis le menu.">
            <div className="about-grid">
                {groups.map((g) => (
                    <nav key={g.title} className="about-card" aria-label={g.title}>
                        <h2>{g.title}</h2>
                        <ul className="sitemap-list">
                            {g.links.map(([to, label]) => (
                                <li key={to}><Link to={to}>{label}</Link></li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
        </StaticPage>
    );
}
