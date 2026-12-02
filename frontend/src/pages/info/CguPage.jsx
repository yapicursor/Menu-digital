import { Link } from 'react-router-dom';
import StaticPage from '../../components/client/StaticPage';

const sections = [
    { id: 'mentions-legales', title: 'Mentions légales', content: (
        <p>Le service MenuDigital est édité par l'équipe MenuDigital. Pour toute question : <Link to="/contact">page Contact</Link>.
            Chaque restaurant utilisant MenuDigital reste responsable des informations (plats, prix, allergènes) qu'il publie.</p>
    ) },
    { id: 'objet', title: 'Objet', content: (
        <p>Les présentes conditions générales d'utilisation (CGU) encadrent l'utilisation du menu digital et du service de commande en ligne,
            par les clients comme par les restaurateurs. Utiliser le service implique leur acceptation.</p>
    ) },
    { id: 'clients', title: 'Commandes des clients', content: (
        <ul>
            <li>Une commande est transmise au restaurant, qui peut l'accepter ou la refuser.</li>
            <li>Les prix affichés sont ceux fixés par le restaurant au moment de la commande.</li>
            <li>Le client s'engage à fournir un nom, un email et un téléphone exacts pour le suivi de sa commande.</li>
        </ul>
    ) },
    { id: 'restaurateurs', title: 'Compte restaurateur', content: (
        <ul>
            <li>La création d'un compte restaurateur nécessite l'acceptation des présentes CGU et de la <Link to="/confidentialite">politique de confidentialité</Link>.</li>
            <li>Le restaurateur garde ses identifiants confidentiels et est responsable de l'activité de son compte.</li>
            <li>Il s'engage à publier des informations exactes et à traiter les commandes reçues.</li>
        </ul>
    ) },
    { id: 'responsabilite', title: 'Responsabilité', content: (
        <p>MenuDigital fournit un outil technique et ne peut être tenu responsable de la préparation, de la qualité ou de la livraison des plats.
            Le service est fourni « en l'état », sans garantie d'absence totale d'interruption.</p>
    ) },
    { id: 'propriete', title: 'Propriété intellectuelle', content: (
        <p>Le logo, le design et le code de MenuDigital sont protégés. Les photos et descriptions des plats appartiennent à leurs restaurants respectifs.</p>
    ) },
    { id: 'modification', title: 'Modification des CGU', content: (
        <p>Les CGU peuvent évoluer ; la date de mise à jour figure en haut de cette page. En cas de désaccord, le restaurateur peut supprimer son compte à tout moment.</p>
    ) },
];

export default function CguPage() {
    return (
        <StaticPage
            title="Conditions générales d'utilisation"
            breadcrumb="CGU"
            subtitle="Les règles d'utilisation du menu digital et du service de commande."
            updatedAt="2 décembre 2026"
            sections={sections}
        />
    );
}
