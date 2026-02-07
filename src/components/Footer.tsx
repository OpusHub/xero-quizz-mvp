'use client';

import Link from 'next/link';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-white/50 border-t border-gray-100 mt-auto">
            <div className="max-w-6xl mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-xeroso-orange rounded-md flex items-center justify-center text-[8px] text-white shadow-sm">
                            {'\uD83E\uDDF4'}
                        </div>
                        <span className="font-poppins font-bold text-sm text-charcoal">Xero!</span>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        <Link href="/" className="hover:text-xeroso-orange transition-colors">
                            Início
                        </Link>
                        <Link href="/quiz" className="hover:text-xeroso-orange transition-colors">
                            Fazer Quiz
                        </Link>
                        <a href="mailto:contato@xero.com.br" className="hover:text-xeroso-orange transition-colors">
                            Contato
                        </a>
                    </div>

                    {/* Copyright */}
                    <p className="text-[10px] text-gray-300 font-medium">
                        {'\u00A9'} {currentYear} Xero! Todos os direitos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
