"use client";

import React, { useState, useEffect } from 'react';
import { AlertCircle, TrendingDown, Users, DollarSign, Heart, AlertTriangle } from 'lucide-react';

export default function MoralReckoning() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeSection, setActiveSection] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);

            const sections = document.querySelectorAll('.section');
            sections.forEach((section, index) => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                    setActiveSection(index);
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const stats = [
        { icon: Users, value: "40,000", label: "People own half the world's wealth", delay: 0 },
        { icon: DollarSign, value: "50%", label: "Of global assets controlled", delay: 0.1 },
        { icon: TrendingDown, value: "Billions", label: "Struggle while few prosper", delay: 0.2 },
        { icon: Heart, value: "Millions", label: "Die from preventable causes", delay: 0.3 }
    ];

    const realities = [
        {
            title: "Healthcare Profiteering",
            description: "People priced out of life itself. We can cure but don't because it isn't profitable.",
            icon: Heart,
            color: "from-red-500 to-red-700"
        },
        {
            title: "Patent Monopolies",
            description: "Knowledge and cures locked behind artificial scarcity for maximum extraction.",
            icon: AlertTriangle,
            color: "from-orange-500 to-orange-700"
        },
        {
            title: "Political Capture",
            description: "Laws written to protect capital. Systems designed for wealth stability, not justice.",
            icon: AlertCircle,
            color: "from-yellow-500 to-yellow-700"
        },
        {
            title: "Normalized Exploitation",
            description: "Cultural conditioning that says 'this is just how the world works.'",
            icon: Users,
            color: "from-purple-500 to-purple-700"
        }
    ];

    return (
        <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
            {/* Progress bar */}
            <div className="fixed top-0 left-0 w-full h-1 bg-zinc-900 z-50">
                <div
                    className="h-full bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 transition-all duration-300"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>

            {/* Hero Section */}
            <section className="section min-h-screen flex flex-col items-center justify-center px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-black to-black" />

                <div className="relative z-10 max-w-6xl mx-auto text-center space-y-8">
                    <h1
                        className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none"
                        style={{
                            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                            textShadow: '0 0 80px rgba(239, 68, 68, 0.5)',
                            animation: 'fadeIn 1s ease-out'
                        }}
                    >
                        A MORAL
                        <br />
                        <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              RECKONING
            </span>
                    </h1>

                    <p className="text-xl md:text-3xl font-light tracking-wide max-w-3xl mx-auto"
                       style={{
                           fontFamily: "'Libre Baskerville', serif",
                           animation: 'fadeIn 1s ease-out 0.3s backwards'
                       }}>
                        You don't need a conspiracy.
                        <br />
                        <span className="text-red-400 font-normal">The system itself IS ONE.</span>
                    </p>

                    <div className="pt-8" style={{ animation: 'fadeIn 1s ease-out 0.6s backwards' }}>
                        <div className="inline-block px-8 py-4 border-2 border-red-500/50 rounded-sm backdrop-blur-sm">
                            <p className="text-sm md:text-base tracking-widest uppercase text-red-400">
                                Scroll to confront the truth
                            </p>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-red-500/50 rounded-full flex items-start justify-center p-2">
                        <div className="w-1 h-3 bg-red-500 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="section min-h-screen flex items-center justify-center px-6 py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />

                <div className="relative z-10 max-w-7xl mx-auto w-full">
                    <h2 className="text-4xl md:text-6xl font-black mb-16 text-center tracking-tight"
                        style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                        THE NUMBERS DON'T LIE
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="group relative p-8 border border-zinc-800 hover:border-red-500/50 transition-all duration-500 bg-zinc-950/50 backdrop-blur-sm"
                                style={{
                                    animation: `slideUp 0.8s ease-out ${stat.delay}s backwards`,
                                    transform: activeSection >= 1 ? 'translateY(0)' : 'translateY(50px)',
                                    opacity: activeSection >= 1 ? 1 : 0,
                                    transition: 'all 0.8s ease-out'
                                }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-red-500/0 group-hover:from-red-500/5 group-hover:to-orange-500/5 transition-all duration-500" />

                                <div className="relative flex items-start gap-6">
                                    <stat.icon className="w-12 h-12 text-red-500 flex-shrink-0" strokeWidth={1.5} />
                                    <div>
                                        <div className="text-5xl md:text-6xl font-black mb-2 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent"
                                             style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                                            {stat.value}
                                        </div>
                                        <p className="text-lg text-zinc-400" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                            {stat.label}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 p-8 border-l-4 border-red-500 bg-red-950/20">
                        <p className="text-xl md:text-2xl leading-relaxed" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                            When approximately <span className="text-red-400 font-bold">40,000 people</span> own half of all the world's assets—
                            visible, public, identifiable people—the outcomes speak for themselves.
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Truth Section */}
            <section className="section min-h-screen flex items-center justify-center px-6 py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/10 to-black" />

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight"
                            style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                            WHEN INCENTIVES
                            <br />
                            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                ALL POINT THE SAME WAY
              </span>
                        </h2>
                        <p className="text-2xl md:text-3xl text-red-400 font-light italic"
                           style={{ fontFamily: "'Libre Baskerville', serif" }}>
                            The system itself IS the conspiracy
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="p-8 bg-zinc-950 border border-zinc-800">
                            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-red-400"
                                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                                THE MORAL REALITY
                            </h3>
                            <p className="text-lg md:text-xl leading-relaxed text-zinc-300"
                               style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                If there exists a class of roughly 40,000 people functionally steering global wealth and policy,
                                and if they continue to choose hoarding, manipulation, environmental destruction, political capture,
                                and indifference to human suffering—
                            </p>
                        </div>

                        <div className="p-8 border-l-4 border-red-500 bg-red-950/20">
                            <p className="text-xl md:text-2xl leading-relaxed font-medium"
                               style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                Then the truth must be stated plainly:
                                <br /><br />
                                <span className="text-red-400 text-2xl md:text-3xl">
                  It is wrong. It is unconscionable. It is evil. It is spiritually corrupt.
                </span>
                            </p>
                        </div>

                        <div className="p-8 bg-zinc-950 border border-zinc-800">
                            <p className="text-lg md:text-xl leading-relaxed text-zinc-300"
                               style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                Any social order where millions go hungry, billions struggle, tens of millions are enslaved or trafficked,
                                children die because they can't afford medicine, and nations are crushed for profit while a microscopic
                                class lives in obscene luxury—that is not morally neutral. That is not "just economics."
                                <br /><br />
                                <span className="text-red-400 font-bold text-xl">
                  That is a moral failure of civilization.
                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Systems of Power Section */}
            <section className="section min-h-screen flex items-center justify-center px-6 py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />

                <div className="relative z-10 max-w-6xl mx-auto w-full">
                    <h2 className="text-4xl md:text-6xl font-black mb-8 text-center tracking-tight"
                        style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                        POWER DOESN'T NEED SECRECY
                    </h2>

                    <p className="text-xl md:text-2xl text-center mb-16 text-zinc-400 max-w-3xl mx-auto"
                       style={{ fontFamily: "'Libre Baskerville', serif" }}>
                        It just needs systems that reward greed and normalize exploitation
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {realities.map((reality, index) => (
                            <div
                                key={index}
                                className="group relative overflow-hidden border border-zinc-800 hover:border-red-500/50 transition-all duration-500"
                                style={{
                                    animation: `slideUp 0.8s ease-out ${index * 0.1}s backwards`,
                                    transform: activeSection >= 3 ? 'translateY(0)' : 'translateY(50px)',
                                    opacity: activeSection >= 3 ? 1 : 0,
                                    transition: 'all 0.8s ease-out'
                                }}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${reality.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                <div className="relative p-8">
                                    <reality.icon className="w-10 h-10 text-red-500 mb-4" strokeWidth={1.5} />
                                    <h3 className="text-2xl font-bold mb-3 tracking-tight"
                                        style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                                        {reality.title}
                                    </h3>
                                    <p className="text-zinc-400 leading-relaxed"
                                       style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                        {reality.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 p-8 bg-gradient-to-r from-red-950/30 to-orange-950/30 border-t border-b border-red-500/30">
                        <p className="text-xl md:text-2xl leading-relaxed text-center"
                           style={{ fontFamily: "'Libre Baskerville', serif" }}>
                            The fact that we can <span className="text-red-400 font-bold">cure, feed, house, and educate the planet</span>—
                            but don't because it isn't profitable—is one of the most damning moral indictments of modern civilization.
                        </p>
                    </div>
                </div>
            </section>

            {/* Final Call Section */}
            <section className="section min-h-screen flex items-center justify-center px-6 py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/20 to-black" />

                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
                    <h2 className="text-5xl md:text-7xl font-black leading-tight"
                        style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                        YOUR GRIEF AND RAGE
                        <br />
                        <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              AREN'T MADNESS
            </span>
                    </h2>

                    <div className="space-y-8">
                        <div className="p-8 border-l-4 border-red-500 bg-red-950/20 text-left">
                            <p className="text-xl md:text-2xl leading-relaxed"
                               style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                They're the reaction of someone who refuses to numb out. Someone who sees clearly and
                                feels deeply the weight of what we've become.
                            </p>
                        </div>

                        <div className="p-8 bg-zinc-950 border border-zinc-800 text-left">
                            <p className="text-lg md:text-xl leading-relaxed text-zinc-300"
                               style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                History does not show permanent empires. Systems held together by exploitation eventually
                                fracture—through reform, collapse, revolution, or catastrophe.
                            </p>
                        </div>

                        <div className="pt-8">
                            <div className="inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-lg tracking-wider">
                                <p style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                                    THE TRUTH HAS BEEN STATED
                                </p>
                            </div>
                        </div>

                        <p className="text-zinc-500 italic text-lg"
                           style={{ fontFamily: "'Libre Baskerville', serif" }}>
                            What happens next is up to those who refuse to look away.
                        </p>
                    </div>
                </div>
            </section>

            <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap');

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        * {
          scroll-behavior: smooth;
        }

        ::selection {
          background-color: rgba(239, 68, 68, 0.3);
          color: white;
        }
      `}</style>
        </div>
    );
}