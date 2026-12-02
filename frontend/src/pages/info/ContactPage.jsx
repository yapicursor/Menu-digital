import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import StaticPage from '../../components/client/StaticPage';
import { contactService } from '../../services/contactService';

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contact@menudigital.ma';
const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE || '+212 5 00 00 00 00';
const CONTACT_ADDRESS = import.meta.env.VITE_CONTACT_ADDRESS || 'Casablanca, Maroc';

const schema = z.object({
    name: z.string().min(2, 'Nom requis'),
    email: z.string().email('Email invalide'),
    subject: z.string().optional(),
    message: z.string().min(10, 'Message trop court (10 caractères minimum)'),
    consent: z.boolean().refine((v) => v === true, 'Vous devez accepter la politique de confidentialité'),
});

const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' };
const errorStyle = { color: '#ef4444', fontSize: '0.72rem', marginTop: 3 };

export default function ContactPage() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(schema),
        defaultValues: { consent: false },
    });

    const mutation = useMutation({
        mutationFn: contactService.send,
        onSuccess: () => reset(),
    });

    const infos = [
        { icon: Mail, label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
        { icon: Phone, label: 'Téléphone', value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, '')}` },
        { icon: MapPin, label: 'Adresse', value: CONTACT_ADDRESS },
    ];

    return (
        <StaticPage title="Contact" subtitle="Une question, une remarque ou une demande de démonstration ? Écrivez-nous.">
            <div className="contact-grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {infos.map(({ icon: Icon, label, value, href }) => (
                        <div key={label} className="about-card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                            <div className="about-icon" style={{ marginBottom: 0 }}><Icon size={18} color="#f97316" /></div>
                            <div>
                                <div style={{ fontSize: '0.72rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
                                {href ? <a href={href} style={{ color: 'var(--color-text)', textDecoration: 'none', fontWeight: 600 }}>{value}</a> : <span style={{ fontWeight: 600 }}>{value}</span>}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 20, padding: 28 }}>
                    {mutation.isSuccess && (
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 10, padding: '12px 16px', color: '#22c55e', fontSize: '0.85rem', marginBottom: 16 }}>
                            <CheckCircle size={16} /> Message envoyé ! Nous vous répondrons rapidement.
                        </div>
                    )}
                    <form onSubmit={handleSubmit((d) => mutation.mutate(d))} style={{ display: 'flex', flexDirection: 'column', gap: 16 }} noValidate>
                        <div className="contact-row">
                            <div>
                                <label style={labelStyle} htmlFor="contact-name">Nom *</label>
                                <input id="contact-name" className={`input ${errors.name ? 'input-error' : ''}`} placeholder="Votre nom" {...register('name')} />
                                {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
                            </div>
                            <div>
                                <label style={labelStyle} htmlFor="contact-email">Email *</label>
                                <input id="contact-email" type="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="vous@exemple.com" {...register('email')} />
                                {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
                            </div>
                        </div>
                        <div>
                            <label style={labelStyle} htmlFor="contact-subject">Sujet</label>
                            <input id="contact-subject" className="input" placeholder="Objet de votre message" {...register('subject')} />
                        </div>
                        <div>
                            <label style={labelStyle} htmlFor="contact-message">Message *</label>
                            <textarea id="contact-message" rows={5} className={`input ${errors.message ? 'input-error' : ''}`} placeholder="Votre message..." {...register('message')} />
                            {errors.message && <p style={errorStyle}>{errors.message.message}</p>}
                        </div>
                        <div>
                            <label className="consent-label">
                                <input type="checkbox" {...register('consent')} />
                                <span>
                                    J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la{' '}
                                    <Link to="/confidentialite" target="_blank">politique de confidentialité</Link>.
                                </span>
                            </label>
                            {errors.consent && <p style={errorStyle}>{errors.consent.message}</p>}
                        </div>

                        {mutation.isError && (
                            <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '12px 16px', color: '#ef4444', fontSize: '0.85rem' }}>
                                {mutation.error?.response?.data?.message || "Erreur lors de l'envoi"}
                            </div>
                        )}

                        <button type="submit" disabled={mutation.isPending} className="btn btn-primary" style={{ justifyContent: 'center', padding: 13 }}>
                            <Send size={16} /> {mutation.isPending ? 'Envoi...' : 'Envoyer'}
                        </button>
                    </form>
                </div>
            </div>
        </StaticPage>
    );
}
