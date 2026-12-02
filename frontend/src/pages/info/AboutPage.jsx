import { Link } from 'react-router-dom';
import { Utensils, Smartphone, Clock, ShieldCheck } from 'lucide-react';
import StaticPage from '../../components/client/StaticPage';

const features = [
    { icon: Utensils, title: 'Un menu toujours à jour', text: 'Plats, prix et disponibilités sont mis à jour en direct par le restaurant.' },
    { icon: Smartphone, title: 'Commande depuis votre téléphone', text: 'Scannez, choisissez, commandez : pas besoin de télécharger une application.' },
    { icon: Clock, title: 'Suivi en temps réel', text: 'Suivez chaque étape de votre commande, de la validation au service.' },
    { icon: ShieldCheck, title: 'Données protégées', text: 'Vos informations servent uniquement au traitement de votre commande.' },
];

export default function AboutPage() {
    return (
        <StaticPage
            title="À propos"
            subtitle="MenuDigital est un menu digital et un système de commande en ligne pensé pour les restaurants et leurs clients."
        >
            <div className="about-grid">
                {features.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="about-card">
                        <div className="about-icon"><Icon size={20} color="#f97316" /></div>
                        <h2>{title}</h2>
                        <p>{text}</p>
                    </div>
                ))}
            </div>

            <div className="static-content" style={{ marginTop: 40 }}>
                <section>
                    <h2>Notre mission</h2>
                    <p>
                        Simplifier la prise de commande en salle comme à emporter : le client consulte le menu à son rythme,
                        le restaurateur reçoit des commandes claires et gère sa carte depuis un tableau de bord unique.
                    </p>
                </section>
                <section>
                    <h2>Vous êtes restaurateur ?</h2>
                    <p>
                        <Link to="/admin/register">Créez votre restaurant</Link> en quelques minutes ou{' '}
                        <Link to="/contact">contactez-nous</Link> pour une démonstration.
                    </p>
                </section>
            </div>
        </StaticPage>
    );
}
