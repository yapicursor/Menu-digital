import { Link } from 'react-router-dom';
import StaticPage from '../../components/client/StaticPage';

const sections = [
    { id: 'donnees', title: 'Données collectées', content: (
        <ul>
            <li><strong>Clients :</strong> nom, email, téléphone, numéro de table et commentaire saisis lors d'une commande.</li>
            <li><strong>Restaurateurs :</strong> nom du restaurant, email, mot de passe (chiffré), téléphone et adresse.</li>
            <li><strong>Formulaire de contact :</strong> nom, email, sujet et message.</li>
        </ul>
    ) },
    { id: 'finalites', title: 'Finalités', content: (
        <ul>
            <li>Transmettre et suivre les commandes, et envoyer les emails de confirmation.</li>
            <li>Gérer le compte restaurateur et son tableau de bord.</li>
            <li>Répondre aux messages envoyés via le formulaire de contact.</li>
        </ul>
    ) },
    { id: 'consentement', title: 'Consentement', content: (
        <p>Le consentement est demandé explicitement à l'inscription d'un restaurateur et avant l'envoi du formulaire de contact.
            Il peut être retiré à tout moment via la <Link to="/contact">page Contact</Link>.</p>
    ) },
    { id: 'destinataires', title: 'Destinataires', content: (
        <p>Les données d'une commande ne sont accessibles qu'au restaurant concerné. Aucune donnée n'est vendue ni cédée à des tiers à des fins commerciales.</p>
    ) },
    { id: 'conservation', title: 'Durée de conservation', content: (
        <p>Les commandes sont conservées pour l'historique et les statistiques du restaurant ; les comptes restaurateurs tant qu'ils sont actifs ;
            les messages de contact au maximum 12 mois.</p>
    ) },
    { id: 'securite', title: 'Sécurité', content: (
        <p>Mots de passe hachés (bcrypt), authentification par jeton JWT et accès aux données limité au restaurant propriétaire.</p>
    ) },
    { id: 'droits', title: 'Vos droits', content: (
        <p>Vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition sur vos données. Le restaurateur peut modifier
            ses informations depuis son profil ; pour toute autre demande, <Link to="/contact">contactez-nous</Link>.</p>
    ) },
    { id: 'cookies', title: 'Cookies et stockage local', content: (
        <p>Aucun cookie publicitaire n'est utilisé. Le navigateur stocke localement votre panier et, pour les restaurateurs, le jeton de connexion.</p>
    ) },
];

export default function PrivacyPage() {
    return (
        <StaticPage
            title="Politique de confidentialité"
            breadcrumb="Confidentialité"
            subtitle="Quelles données nous collectons, pourquoi, et comment nous les protégeons."
            updatedAt="2 décembre 2026"
            sections={sections}
        />
    );
}
