import { Link } from 'react-router-dom';
import ClientLayout from '../../layouts/ClientLayout';

export default function StaticPage({ title, subtitle, breadcrumb, updatedAt, sections, children }) {
    return (
        <ClientLayout>
            <div className="static-page">
                <nav className="static-breadcrumb" aria-label="Fil d'Ariane">
                    <Link to="/">Menu</Link> <span>›</span> <span>{breadcrumb || title}</span>
                </nav>
                <h1 className="static-title">{title}</h1>
                {subtitle && <p className="static-subtitle">{subtitle}</p>}
                {updatedAt && <p className="static-updated">Dernière mise à jour : {updatedAt}</p>}

                {sections && (
                    <div className="static-layout">
                        <aside className="static-toc" aria-label="Sommaire">
                            <h2>Sommaire</h2>
                            <ol>
                                {sections.map((s) => (
                                    <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
                                ))}
                            </ol>
                        </aside>
                        <article className="static-content">
                            {sections.map((s) => (
                                <section key={s.id} id={s.id}>
                                    <h2>{s.title}</h2>
                                    {s.content}
                                </section>
                            ))}
                        </article>
                    </div>
                )}
                {children}
            </div>
        </ClientLayout>
    );
}
