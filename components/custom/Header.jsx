import React from 'react';
import { Code, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

function Header() {
    const router = useRouter();

    return (
        <header className="border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo and Title */}
                    <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => router.push('/')}>
                        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-2 rounded-lg group-hover:from-indigo-600 group-hover:to-purple-600 transition-all duration-200 shadow-lg shadow-indigo-500/20">
                            <Code className="h-5 w-5 text-white" />
                        </div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            Novexa AI
                        </h1>
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center">
                        <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm">
                            <Sparkles className="h-4 w-4" />
                            <span>AI Ready</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;