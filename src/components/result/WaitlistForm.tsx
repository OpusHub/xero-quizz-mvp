'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { WaitlistSubmission } from '@/types';

interface WaitlistFormProps {
    email: string;
    onComplete: (data: WaitlistSubmission) => void;
    ctaText?: string;
}

export function WaitlistForm({ email, onComplete, ctaText = 'RECEBER MEUS PERFUMES →' }: WaitlistFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, handleSubmit, formState: { errors }, setValue } = useForm<WaitlistSubmission>({
        defaultValues: {
            email,
            name: '',
            whatsapp: '',
            source: '',
        }
    });

    const handleWhatsAppChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        setValue('whatsapp', value);
    };

    const onSubmit = async (data: WaitlistSubmission) => {
        setIsSubmitting(true);
        try {
            await onComplete(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-xeroso-gray mb-1">Email</label>
                <div className="relative">
                    <input
                        type="email"
                        value={email}
                        readOnly
                        className="input-field bg-gray-50 text-gray-500 cursor-not-allowed"
                    />
                    <span className="absolute right-3 top-3 text-xeroso-green">✓</span>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-xeroso-gray mb-1">Nome completo *</label>
                <input
                    type="text"
                    {...register('name', { required: 'Nome é obrigatório' })}
                    className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Seu nome"
                />
                {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
            </div>

            <div>
                <label className="block text-sm font-medium text-xeroso-gray mb-1">WhatsApp *</label>
                <input
                    type="tel"
                    {...register('whatsapp', { required: 'WhatsApp é obrigatório' })}
                    onChange={handleWhatsAppChange}
                    className={`input-field ${errors.whatsapp ? 'border-red-500' : ''}`}
                    placeholder="(11) 98765-4321"
                />
                <p className="text-xs text-xeroso-amber mt-1 flex items-center gap-1">
                    💡 Te avisaremos quando lançar + cupom exclusivo
                </p>
            </div>

            <div>
                <label className="block text-sm font-medium text-xeroso-gray mb-1">Como chegou até aqui? *</label>
                <select
                    {...register('source', { required: 'Selecione uma opção' })}
                    className={`input-field ${errors.source ? 'border-red-500' : ''}`}
                >
                    <option value="">Selecione...</option>
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="youtube">YouTube</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="chatgpt">ChatGPT</option>
                    <option value="gemini">Gemini</option>
                    <option value="grok">Grok</option>
                    <option value="x">X (Twitter)</option>
                    <option value="friend">Um amigo compartilhou</option>
                    <option value="google">Google / Pesquisa</option>
                    <option value="ad">Anúncio</option>
                    <option value="other">Outro</option>
                </select>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full mt-4"
            >
                {isSubmitting ? 'Enviando...' : ctaText}
            </button>
        </form>
    );
}
