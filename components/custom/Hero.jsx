"use client"
import Lookup from '@/data/Lookup';
import { MessagesContext } from '@/context/MessagesContext';
import { ArrowRight, Link, Sparkles, Send, Wand2, Loader2 } from 'lucide-react';
import React, { useContext, useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useRouter } from 'next/navigation';

function Hero() {
    const [userInput, setUserInput] = useState('');
    const [isEnhancing, setIsEnhancing] = useState(false);
    const { messages, setMessages } = useContext(MessagesContext);
    const CreateWorkspace = useMutation(api.workspace.CreateWorkspace);
    const router = useRouter();

    const onGenerate = async (input) => {
        const msg = {
            role: 'user',
            content: input
        }
        setMessages([msg]);
        const workspaceID = await CreateWorkspace({
            messages: [msg]
        });
        router.push('/workspace/' + workspaceID);
    }

    const enhancePrompt = async () => {
        if (!userInput) return;
        
        setIsEnhancing(true);
        try {
            const response = await fetch('/api/enhance-prompt', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt: userInput }),
            });

            const data = await response.json();
            if (data.enhancedPrompt) {
                setUserInput(data.enhancedPrompt);
            }
        } catch (error) {
            console.error('Error enhancing prompt:', error);
        } finally {
            setIsEnhancing(false);
        }
    };

    const onSuggestionClick = (suggestion) => {
        setUserInput(suggestion);
    };

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4755692e_1px,transparent_1px),linear-gradient(to_bottom,#4755692e_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-1/2 top-0 h-[500px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(circle_400px_at_50%_300px,#6366f125,transparent)]" />
                <div className="absolute right-0 top-1/2 h-[400px] w-[600px] -translate-y-1/2 bg-[radial-gradient(circle_300px_at_100%_50%,#10b98115,transparent)]" />
            </div>

            <div className="container mx-auto px-4 py-16 relative z-10">
                <div className="flex flex-col items-center justify-center space-y-12">
                    {/* Hero Header */}
                    <div className="text-center space-y-6">
                        <div className="inline-flex items-center justify-center space-x-2 bg-indigo-500/20 rounded-full px-6 py-3 mb-6 border border-indigo-500/30 backdrop-blur-sm">
                            <Sparkles className="h-5 w-5 text-indigo-400" />
                            <span className="text-indigo-300 text-sm font-semibold tracking-wide">
                                AI-POWERED DEVELOPMENT
                            </span>
                        </div>
                        <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-[linear-gradient(135deg,#6366f1_0%,#8b5cf6_50%,#06b6d4_100%)] leading-tight">
                            Build Websites <br className="md:hidden" />with AI
                        </h1>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto font-medium tracking-tight">
                            Transform your ideas into production-ready code with intelligent AI assistance
                        </p>
                    </div>

                    {/* Modified Input Section */}
                    <div className="w-full max-w-3xl bg-slate-900/60 backdrop-blur-2xl rounded-2xl border border-slate-700/50 shadow-[0_0_40px_5px_rgba(99,102,241,0.1)]">
                        <div className="p-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl">
                            <div className="bg-slate-900/90 p-6 rounded-xl">
                                <div className="flex gap-4">
                                    <textarea
                                        placeholder="Describe your vision..."
                                        value={userInput}
                                        onChange={(e) => setUserInput(e.target.value)}
                                        className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-base h-40 resize-none transition-all duration-300 hover:border-slate-600"
                                        disabled={isEnhancing}
                                    />
                                    <div className="flex flex-col gap-2">
                                        {userInput && (
                                            <>
                                                <button
                                                    onClick={enhancePrompt}
                                                    disabled={isEnhancing}
                                                    className={`flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-xl px-4 py-4 transition-all duration-200 shadow-lg shadow-emerald-500/20 ${isEnhancing ? 'opacity-70 cursor-not-allowed' : ''}`}
                                                >
                                                    {isEnhancing ? (
                                                        <Loader2 className="h-5 w-5 animate-spin text-white" />
                                                    ) : (
                                                        <Wand2 className="h-5 w-5 text-white" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => onGenerate(userInput)}
                                                    disabled={isEnhancing}
                                                    className={`flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-xl px-4 py-4 transition-all duration-200 shadow-lg shadow-indigo-500/20 ${isEnhancing ? 'opacity-70 cursor-not-allowed' : ''}`}
                                                >
                                                    <Send className="h-5 w-5 text-white" />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Suggestions Grid */}
                    <div className="w-full max-w-5xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {Lookup?.SUGGSTIONS.map((suggestion, index) => (
                                <button
                                    key={index}
                                    onClick={() => onSuggestionClick(suggestion)}
                                    className="group relative p-6 bg-slate-900/60 hover:bg-slate-800/80 border border-slate-700/50 rounded-xl text-left transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_20px_2px_rgba(99,102,241,0.15)] backdrop-blur-sm"
                                >
                                    <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_50%,rgba(99,102,241,0.1))] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                                    <span className="text-slate-300 group-hover:text-indigo-300 font-medium text-sm tracking-wide transition-colors duration-300 relative z-10">
                                        {suggestion}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
