'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, X, Star } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function CoordinatingConjunctionPage() {
    const [activeTab] = useState('등위 접속사');

    const tabs = [
        { name: '등위 접속사', href: '/coordinating' },
        { name: '명사절 접속사', href: '/' },
        { name: '부사절 접속사', href: '/adverbial' },
        { name: '관계대명사', href: '/relatives' }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-green-100 selection:text-green-900">
            <div className="max-w-6xl mx-auto p-3 md:p-6 bg-gradient-to-b from-green-50 via-green-400 to-green-50 rounded-[48px] shadow-inner space-y-8">

                {/* Navigation Tabs */}
                <nav className="flex justify-center">
                    <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-[24px] shadow-md border border-slate-200/60 flex items-center gap-1.5">
                        {tabs.map((tab) => (
                            <Link
                                key={tab.name}
                                href={tab.href}
                                className={cn(
                                    "px-10 py-4 rounded-[22px] text-[18px] font-bold transition-all duration-300 relative",
                                    activeTab === tab.name
                                        ? "text-white shadow-md"
                                        : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                                )}
                            >
                                {activeTab === tab.name && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-green-600 rounded-[16px]"
                                        transition={{ type: "spring", duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{tab.name}</span>
                            </Link>
                        ))}
                    </div>
                </nav>

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden bg-white rounded-[32px] p-8 md:p-10 border border-white shadow-[0_20px_40px_-10px_rgba(34,197,94,0.06)] h-[220px] flex items-center"
                >
                    {/* Layered Decoration */}
                    <div className="absolute bottom-0 right-48 flex items-end justify-center pointer-events-none">
                        <div className="absolute w-80 h-40 bg-gradient-to-l from-green-300/80 via-green-200/40 to-transparent rounded-t-full -mb-0" />
                        <div className="absolute w-56 h-28 bg-gradient-to-r from-green-600/60 via-green-400/30 to-transparent rounded-t-full -mb-0" />
                    </div>

                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-10 bg-green-500 rounded-full" />
                            <h1 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
                                등위 접속사
                            </h1>
                        </div>
                        <p className="text-[22px] text-slate-500 font-medium leading-relaxed max-w-xl">
                            고득점으로 가는 Shortcut, <span className="text-green-600 font-bold">병렬 구조의 이해</span>
                        </p>
                    </div>
                </motion.div>

                {/* Card 1: Concept Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-green-200/50 rounded-bl-full pointer-events-none" />
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-green-600 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                등위접속사의 개념
                            </h2>
                        </div>
                        <div className="space-y-4 pl-1">
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">
                                등위접속사는 문장에서 <span className="text-green-600 font-black underline underline-offset-4 decoration-2">단어와 단어, 구와 구, 절과 절</span>을 대등하게 연결하는 역할을 합니다.
                            </p>
                        </div>
                    </div>

                    {/* Phrase vs Clause Bubbles */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-green-50/20 rounded-[32px] p-8 border border-green-100/30 flex flex-col items-center justify-center space-y-4 shadow-sm">
                            <div className="bg-green-600 text-white px-6 py-2 rounded-2xl font-black text-lg shadow-sm flex items-center gap-2">
                                구 (Phrase)
                            </div>
                            <div className="flex items-center gap-2 text-xl font-bold text-slate-400">
                                S + V <X className="w-6 h-6 text-red-400 stroke-[3px]" />
                            </div>
                        </div>
                        <div className="bg-green-50/20 rounded-[32px] p-8 border border-green-100/30 flex flex-col items-center justify-center space-y-4 shadow-sm">
                            <div className="bg-green-700 text-white px-6 py-2 rounded-2xl font-black text-lg shadow-sm flex items-center gap-2">
                                절 (Clause)
                            </div>
                            <div className="flex items-center gap-2 text-xl font-bold text-slate-400">
                                S + V <Check className="w-6 h-6 text-green-600 stroke-[3px]" />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 2: 1.1 Basic Conjunctions Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-green-200/50 rounded-bl-full pointer-events-none" />
                    <div className="space-y-8">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-8 bg-green-600 rounded-full" />
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                    1.1 기본 등위 접속사 (FANBOYS)
                                </h2>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-3">
                                {[
                                    { name: 'and', info: '' },
                                    { name: 'but', info: '' },
                                    { name: 'yet', info: '' },
                                    { name: 'or', info: '' },
                                    { name: 'so', info: '(절 + 절)' }
                                ].map((item) => (
                                    <div key={item.name} className="flex items-center gap-2 px-6 py-2 bg-green-50/60 text-green-600/80 rounded-2xl border border-green-100/50 font-black text-lg shadow-sm">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-300" />
                                        {item.name}
                                        {item.info && <span className="text-green-600/60 text-[16px] font-bold ml-1">{item.info}</span>}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Example Cards */}
                        <div className="grid gap-4">
                            {[
                                {
                                    num: '①',
                                    name: 'and',
                                    eng: <>The company develops innovative products <span className="text-green-600 font-black">and</span> provides excellent customer service.</>,
                                    kor: '그 회사는 혁신적인 제품을 개발하고 우수한 고객 서비스를 제공한다.'
                                },
                                {
                                    num: '②',
                                    name: 'but',
                                    eng: <>The project was challenging <span className="text-green-600 font-black">but</span> ultimately rewarding for all team members.</>,
                                    kor: '그 프로젝트는 도전적이었지만 결국 모든 팀원에게 보람 있었다.'
                                },
                                {
                                    num: '③',
                                    name: 'yet',
                                    eng: <>She had little experience in the field, <span className="text-green-600 font-black">yet</span> she managed to complete the task successfully.</>,
                                    kor: '그녀는 그 분야에서 경험이 거의 없었지만, 그 과제를 성공적으로 완수해냈다.'
                                },
                                {
                                    num: '④',
                                    name: 'or',
                                    eng: <>Employees can submit their reports online <span className="text-green-600 font-black">or</span> deliver them directly to the manager's office.</>,
                                    kor: '직원들은 보고서를 온라인으로 제출하거나 매니저 사무실에 직접 전달할 수 있다.'
                                },
                                {
                                    num: '⑤',
                                    name: 'so',
                                    eng: <>The demand for electric vehicles has increased significantly, <span className="text-green-600 font-black">so</span> many manufacturers are expanding their production lines.</>,
                                    kor: '전기차에 대한 수요가 크게 증가했기 때문에, 많은 제조업체들이 생산 라인을 확장하고 있다.'
                                }
                            ].map((item) => (
                                <div key={item.name} className="bg-white/80 p-6 rounded-[24px] border border-dashed border-green-200/60 space-y-3 hover:bg-white hover:border-green-300 transition-all shadow-sm group">
                                    <div className="flex flex-col gap-2">
                                        <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                            <span className="text-green-400 font-black mr-2 opacity-60 group-hover:opacity-100 transition-opacity">{item.num}</span>
                                            <span className="text-green-600 font-black mr-2 underline underline-offset-4 decoration-2">{item.name}:</span>
                                            {item.eng}
                                        </p>
                                        <p className="text-[17px] text-slate-400 font-medium pl-10">
                                            ({item.kor})
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 3: 1.2 rather than */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-8 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-green-200/50 rounded-bl-full pointer-events-none" />
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-green-600 rounded-full" />
                            <div className="flex items-center gap-3">
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">1.2 rather than</h2>
                                <div className="flex gap-0.5">
                                    {[1, 2, 3].map((s) => <Star key={s} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <div className="px-4 py-1.5 bg-green-50 text-green-600 rounded-xl border border-green-100 font-bold text-sm">rather: 부사</div>
                            <div className="px-4 py-1.5 bg-green-50 text-green-600 rounded-xl border border-green-100 font-bold text-sm">than: 접속사 / 전치사</div>
                        </div>

                        <div className="grid gap-6">
                            {/* Rather Than Part 1 */}
                            <div className="bg-green-50/20 rounded-[32px] p-6 md:p-8 border border-green-100/40 space-y-6">
                                <div className="flex items-center gap-3 text-slate-400 font-bold">
                                    <span className="text-2xl font-black text-slate-800">①</span>
                                    <span className="text-green-700/70 bg-green-50 px-3 py-1 rounded-lg text-sm">등위 접속사</span>
                                    <span className="text-slate-800">병렬 구조</span>
                                </div>
                                <div className="bg-white rounded-2xl p-6 border border-green-100/50 shadow-sm text-center space-y-3">
                                    <p className="text-[26px] font-black text-slate-800 tracking-wider">A <span className="text-green-700">rather than</span> B</p>
                                    <p className="text-[17px] text-slate-400 font-medium">A와 B는 문법적으로 대등해야 함</p>
                                </div>
                                <div className="p-4 bg-white/60 rounded-2xl border-2 border-dashed border-green-200/50 space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        The board decided to invest in renewable energy <span className="text-green-700 font-black underline underline-offset-4 decoration-2">rather than</span> continue with traditional methods.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(이사회는 전통적인 방식을 계속하기보다는 재생 에너지에 투자하기로 결정했다.)</p>
                                </div>
                            </div>

                            {/* Rather Than Part 2 */}
                            <div className="bg-green-50/20 rounded-[32px] p-6 md:p-8 border border-green-100/40 space-y-6">
                                <div className="flex items-center gap-3 text-slate-400 font-bold">
                                    <span className="text-2xl font-black text-slate-800">②</span>
                                    <span className="text-green-600/70 bg-green-50 px-3 py-1 rounded-lg text-sm">전치사</span>
                                    <span className="text-slate-800">= instead of</span>
                                </div>
                                <div className="bg-white rounded-2xl p-6 border border-green-100/50 shadow-sm text-center space-y-3">
                                    <p className="text-[26px] font-black text-slate-800 tracking-wider"><span className="text-green-500/80">rather than</span> Noun / -ing</p>
                                    <p className="text-[17px] text-slate-400 font-medium">뒤에 명사나 동명사가 옴</p>
                                </div>
                                <div className="p-4 bg-white/60 rounded-2xl border-2 border-dashed border-green-200/50 space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        <span className="text-green-600 font-black underline underline-offset-4 decoration-2">Rather than</span> waiting for the perfect moment, you should start working on your goals right now.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(완벽한 때를 기다리기보다는, 지금 바로 목표를 위해 노력을 시작해야 한다.)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 4: 1.3 등위상관 접속사 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-8 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-green-200/50 rounded-bl-full pointer-events-none" />
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-green-600 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">1.3 등위상관 접속사</h2>
                        </div>

                        <div className="overflow-hidden rounded-[24px] border border-green-100/50 shadow-sm">
                            <table className="w-full text-center border-collapse bg-white">
                                <thead>
                                    <tr className="bg-green-50/50">
                                        <th className="py-7 px-4 text-slate-800 text-[20px] border-b border-r border-green-100/50 font-black">표현</th>
                                        <th className="py-7 px-4 text-slate-800 text-[20px] border-b border-r border-green-100/50 font-black">의미</th>
                                        <th className="py-7 px-4 text-green-700 font-extrabold text-[20px] border-b border-green-100/50 uppercase">수 일치 (동사)</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[19px] font-bold text-slate-700">
                                    {[
                                        { exp: 'Both A and B', mean: 'A와 B 둘 다', match: '항상 복수', color: 'red' },
                                        { exp: 'Either A or B', mean: 'A 또는 B 둘 중 하나', match: 'B에 수 일치', color: 'green' },
                                        { exp: 'Neither A nor B', mean: 'A도 B도 아닌', match: 'B에 수 일치', color: 'green' },
                                        { exp: 'Not only A but (also) B', mean: 'A뿐만 아니라 B도', match: 'B에 수 일치', color: 'green' },
                                        { exp: 'B as well as A', mean: 'A뿐만 아니라 B도', match: 'B에 수 일치', color: 'green' },
                                        { exp: 'Not A but B', mean: 'A가 아니라 B', match: 'B에 수 일치', color: 'green' }
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-green-50/10 transition-colors">
                                            <td className="py-6 px-4 border-b border-r border-green-100/50 font-black text-slate-800">{row.exp}</td>
                                            <td className="py-6 px-4 border-b border-r border-green-100/50 text-slate-500 font-medium">{row.mean}</td>
                                            <td className="py-6 px-4 border-b border-green-100/50 text-center">
                                                <span className={cn(
                                                    "px-4 py-1.5 rounded-full text-[15px] font-black inline-block whitespace-nowrap",
                                                    row.color === 'red' ? "bg-red-50 text-red-500 border border-red-100" : "bg-green-50 text-green-500 border border-green-100"
                                                )}>
                                                    {row.match}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>

                <footer className="mt-8 text-center text-slate-400 text-sm font-medium">© {new Date().getFullYear()} Text Completion Learning Page</footer>
            </div>
        </div>
    );
}
