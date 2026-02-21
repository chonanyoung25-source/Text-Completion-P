'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, X, Star, Info, Pin } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function RelativesPage() {
    const [activeTab] = useState('관계대명사');

    const tabs = [
        { name: '등위 접속사', href: '/coordinating' },
        { name: '명사절 접속사', href: '/' },
        { name: '부사절 접속사', href: '/adverbial' },
        { name: '관계대명사', href: '/relatives' }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-purple-100 selection:text-purple-900">
            <div className="max-w-6xl mx-auto p-3 md:p-6 bg-gradient-to-b from-purple-100 via-purple-300 to-purple-100 rounded-[48px] shadow-inner space-y-8">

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
                                        className="absolute inset-0 bg-purple-500 rounded-[16px]"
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
                    className="relative overflow-hidden bg-white rounded-[32px] p-8 md:p-10 border border-white shadow-[0_20px_40px_-10px_rgba(168,85,247,0.06)] h-[220px] flex items-center"
                >
                    {/* Layered Decoration */}
                    <div className="absolute bottom-0 right-48 flex items-end justify-center pointer-events-none">
                        <div className="absolute w-80 h-40 bg-gradient-to-l from-purple-300/80 via-purple-200/40 to-transparent rounded-t-full -mb-0" />
                        <div className="absolute w-56 h-28 bg-gradient-to-r from-purple-600/60 via-purple-400/30 to-transparent rounded-t-full -mb-0" />
                    </div>

                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-10 bg-purple-500 rounded-full" />
                            <h1 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
                                관계대명사
                            </h1>
                        </div>
                        <p className="text-[22px] text-slate-500 font-medium leading-relaxed max-w-xl">
                            선행사를 수식하며 문장을 연결하는 대명사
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

                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-purple-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                관계대명사의 개념
                            </h2>
                        </div>
                        <div className="space-y-4 pl-1">
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">
                                <span className="text-purple-500 font-black">접속사</span>(연결)와 <span className="text-purple-500 font-black">대명사</span>(대신함)의 역할을 동시에 하는 말입니다.
                            </p>
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">
                                두 문장을 하나로 연결하며, 앞에 있는 명사(<span className="font-bold">선행사</span>)를 자세히 설명해주는 <span className="text-purple-500 font-black underline underline-offset-4 decoration-2">형용사절</span>을 만듭니다.
                            </p>
                        </div>

                        {/* Antecedent Box */}
                        <div className="bg-purple-100/50 rounded-2xl p-5 border border-purple-100 flex items-start gap-3">
                            <Pin className="w-5 h-5 text-purple-500 mt-1 flex-shrink-0" />
                            <p className="text-[20px] font-bold text-slate-600 leading-relaxed">
                                <span className="text-purple-500 mr-1 underline underline-offset-2 decoration-purple-200">선행사(Antecedent):</span>
                                관계대명사 앞에 위치하는 명사로, 관계사절의 수식을 받는 대상입니다.
                            </p>
                        </div>

                        {/* Table */}
                        <div className="overflow-hidden rounded-3xl border border-purple-100 shadow-sm mt-4 text-[19px]">
                            <table className="w-full text-center border-collapse bg-white">
                                <thead>
                                    <tr className="bg-purple-100/50 border-b border-purple-100">
                                        <th className="py-5 font-black text-purple-500">선행사</th>
                                        <th className="py-5 font-black text-purple-500">주격</th>
                                        <th className="py-5 font-black text-purple-500">목적격</th>
                                        <th className="py-5 font-black text-purple-500">소유격</th>
                                    </tr>
                                </thead>
                                <tbody className="font-bold text-slate-700">
                                    <tr className="border-b border-purple-50/50 hover:bg-purple-50/20 transition-colors">
                                        <td className="py-5 text-slate-800">사람</td>
                                        <td className="py-5 font-medium">who</td>
                                        <td className="py-5 font-medium">who(m)</td>
                                        <td className="py-5 font-medium">whose</td>
                                    </tr>
                                    <tr className="border-b border-purple-50/50 hover:bg-purple-50/20 transition-colors">
                                        <td className="py-5 text-slate-800">사물 / 동물</td>
                                        <td className="py-5 font-medium">which</td>
                                        <td className="py-5 font-medium">which</td>
                                        <td className="py-5 font-medium">whose</td>
                                    </tr>
                                    <tr className="hover:bg-purple-50/20 transition-colors">
                                        <td className="py-5 text-slate-800">사람 + 사물</td>
                                        <td className="py-5 font-medium">that</td>
                                        <td className="py-5 font-medium">that</td>
                                        <td className="py-5 font-medium text-slate-300">-</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>

                {/* Card 2: 4.1 Subject Case Relative Pronoun Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-purple-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                4.1 주격 관계대명사
                            </h2>
                        </div>

                        {/* Formula Box */}
                        <div className="bg-purple-100/40 border border-purple-100 rounded-2xl py-6 text-center">
                            <p className="text-[26px] font-black text-slate-800">
                                선행사 + <span className="text-purple-500">주격관계대명사</span> + 동사
                            </p>
                        </div>

                        {/* Usage Examples */}
                        <div className="grid gap-6">
                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-purple-100 space-y-3">
                                <div className="inline-block px-3 py-1 bg-purple-100 rounded-full text-[17px] font-bold text-purple-500 mb-2">
                                    사람 (Who / That)
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        I know the man <span className="text-purple-500 underline underline-offset-4 decoration-2">who</span> wrote this book.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(나는 이 책을 쓴 남자를 안다.)</p>
                                </div>
                            </div>

                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-purple-100 space-y-3">
                                <div className="inline-block px-3 py-1 bg-purple-100 rounded-full text-[17px] font-bold text-purple-500 mb-2">
                                    사물 (Which / That)
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        The bus <span className="text-purple-500 underline underline-offset-4 decoration-2">which</span> goes to the airport is late.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(공항으로 가는 버스가 늦고 있다.)</p>
                                </div>
                            </div>
                        </div>

                        {/* Tip Box 1: S-V Agreement */}
                        <div className="bg-purple-100/40 border border-purple-100/50 rounded-[32px] p-6 md:p-8 space-y-6">
                            <div className="flex items-center gap-2 text-purple-500 font-bold">
                                <Info className="w-5 h-5" />
                                주격관계대명사의 수일치
                            </div>
                            <div className="space-y-4">
                                <div className="bg-white/60 rounded-2xl p-6 border border-dashed border-purple-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <p className="text-[20px] font-black text-slate-700">Anyone / Everyone / Someone</p>
                                        <span className="px-2 py-0.5 bg-purple-100 text-purple-500 text-[16px] font-bold rounded-md">단수 취급</span>
                                    </div>
                                    <p className="text-[21px] text-slate-500 font-medium">
                                        Anyone who <span className="text-purple-500 font-bold">wants</span> to join must apply now.
                                    </p>
                                </div>
                                <div className="bg-white/60 rounded-2xl p-6 border border-dashed border-purple-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <p className="text-[20px] font-black text-slate-700">Those (~하는 사람들)</p>
                                        <span className="px-2 py-0.5 bg-purple-100 text-purple-500 text-[16px] font-bold rounded-md">복수 취급</span>
                                    </div>
                                    <p className="text-[21px] text-slate-500 font-medium">
                                        Those who <span className="text-purple-500 font-bold">want</span> to join should contact us.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Tip Box 2: Ellipsis */}
                        <div className="bg-purple-100/40 border border-purple-100/50 rounded-[32px] p-6 md:p-8 space-y-6">
                            <div className="flex items-center gap-2 text-purple-500 font-bold">
                                <Info className="w-5 h-5" />
                                주격관계대명사 + be동사 생략
                            </div>
                            <div className="space-y-4">
                                <p className="text-[19px] text-slate-500 font-medium leading-relaxed pl-1">
                                    주격 관대 + be동사는 함께 생략 가능하며, 뒤에 <span className="text-purple-500 font-bold">분사(ing/p.p)</span>나 <span className="text-purple-500 font-bold">형용사구</span>가 남습니다.
                                </p>
                                <div className="space-y-3 bg-white/60 rounded-2xl p-6 border border-dashed border-purple-200">
                                    <p className="text-[21px] text-slate-600 font-medium">
                                        The girl <span className="text-slate-300 line-through decoration-slate-200 decoration-2">who is</span> playing the piano is my sister.
                                    </p>
                                    <p className="text-[21px] text-slate-600 font-medium">
                                        The book <span className="text-slate-300 line-through decoration-slate-200 decoration-2">which was</span> written by him is famous.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 3: 4.2 Object Case Relative Pronoun Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-purple-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                4.2 목적격 관계대명사
                            </h2>
                        </div>

                        <div className="bg-purple-100/40 border border-purple-100 rounded-2xl py-6 text-center">
                            <p className="text-[26px] font-black text-slate-800">
                                선행사 + <span className="text-purple-500">목적격관계대명사</span> + 주어 + 타동사 <span className="text-lg text-slate-400 font-medium">(목적어X)</span>
                            </p>
                        </div>

                        <div className="grid gap-6">
                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-purple-100 space-y-3">
                                <div className="inline-block px-3 py-1 bg-purple-100 rounded-full text-[17px] font-bold text-purple-500 mb-2">
                                    사람 (Whom / Who / That)
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        The girl <span className="text-purple-500 underline underline-offset-4 decoration-2">whom</span> I met is kind.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(내가 만난 소녀는 친절하다.)</p>
                                </div>
                            </div>
                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-purple-100 space-y-3">
                                <div className="inline-block px-3 py-1 bg-purple-100 rounded-full text-[17px] font-bold text-purple-500 mb-2">
                                    사물 (Which / That)
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        This is the book <span className="text-purple-500 underline underline-offset-4 decoration-2">which</span> I bought.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(이것은 내가 산 책이다.)</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-purple-100/40 border border-purple-100/50 rounded-[32px] p-6 md:p-8 space-y-6">
                            <div className="flex items-center gap-2 text-purple-500 font-bold">
                                <Info className="w-5 h-5" />
                                목적격관계대명사 생략
                            </div>
                            <div className="space-y-4">
                                <p className="text-[19px] text-slate-500 font-medium leading-relaxed pl-1">
                                    목적격 관계대명사가 생략되면 <span className="text-purple-500 font-bold">명사 + 명사</span>(선행사+주어)가 이어지는 패턴이 나타납니다.
                                </p>
                                <div className="space-y-3 bg-white/60 rounded-2xl p-6 border border-dashed border-purple-200">
                                    <p className="text-[21px] text-slate-600 font-medium">
                                        This is the book <span className="text-slate-300 line-through decoration-slate-200 decoration-2">(which)</span> I bought.
                                    </p>
                                    <p className="text-[21px] text-slate-600 font-medium">
                                        The girl <span className="text-slate-300 line-through decoration-slate-200 decoration-2">(whom)</span> Tom met is kind.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 4: 4.3 Possessive Case Relative Pronoun Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-purple-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                4.3 소유격 관계대명사
                            </h2>
                        </div>

                        <div className="bg-purple-100/40 border border-purple-100 rounded-2xl py-6 text-center">
                            <p className="text-[26px] font-black text-slate-800">
                                선행사 + <span className="text-purple-500">소유격관계대명사</span> + 주어(<span className="text-purple-500">무관사명사</span>) + 동사 + 보/목
                            </p>
                        </div>

                        <div className="grid gap-6">
                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-purple-100 space-y-3">
                                <div className="inline-block px-3 py-1 bg-purple-100 rounded-full text-[17px] font-bold text-purple-500 mb-2">
                                    사람 (Whose)
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        I have a friend <span className="text-purple-500 underline underline-offset-4 decoration-2">whose</span> father is a doctor.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(나는 아버지가 의사인 친구가 있다.)</p>
                                </div>
                            </div>
                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-purple-100 space-y-3">
                                <div className="inline-block px-3 py-1 bg-purple-100 rounded-full text-[17px] font-bold text-purple-500 mb-2">
                                    사물 (Whose / Of which)
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                        Look at the house <span className="text-purple-500 underline underline-offset-4 decoration-2">whose</span> roof is red.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(지붕이 빨간 저 집을 봐라.)</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-purple-100/40 border border-purple-100/50 rounded-[32px] p-6 md:p-8 space-y-6">
                            <div className="flex items-center gap-2 text-purple-500 font-bold">
                                <Info className="w-5 h-5" />
                                소유격관계대명사 + 완전한 문장
                            </div>
                            <div className="space-y-4">
                                <p className="text-[19px] text-slate-500 font-medium leading-relaxed pl-1">
                                    <span className="text-purple-500 font-bold">Whose</span>는 소유관형사(his, her, its)의 역할을 하므로 뒤에 <span className="text-purple-500 font-bold">완전한 문장</span> 구조가 옵니다.
                                </p>
                                <div className="space-y-5 bg-white/60 rounded-2xl p-6 border border-dashed border-purple-200">
                                    <div className="space-y-1">
                                        <p className="text-[21px] text-slate-700 font-bold">
                                            I have a friend <span className="text-purple-500">whose</span> <span className="bg-purple-100/50 px-1.5 py-0.5 rounded text-purple-500 text-[20px]">father is a doctor</span> .
                                        </p>
                                        <p className="text-[17px] text-slate-400 font-medium pl-1">→ (His) father is a doctor (완전)</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[21px] text-slate-700 font-bold">
                                            Look at the house <span className="text-purple-500">whose</span> <span className="bg-purple-100/50 px-1.5 py-0.5 rounded text-purple-500 text-[20px]">roof is red</span> .
                                        </p>
                                        <p className="text-[17px] text-slate-400 font-medium pl-1">→ (Its) roof is red (완전)</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 5: 4.4 Object vs Possessive Comparison */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-purple-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                4.4 목적격 관계대명사 vs 소유격 관계대명사
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-purple-100/40 rounded-3xl p-6 border border-purple-100 space-y-4">
                                <h3 className="text-[20px] font-black text-purple-500 underline underline-offset-4 decoration-2">목적격 관계대명사 조건</h3>
                                <ul className="space-y-2 text-[20px] text-slate-600 font-medium">
                                    <li>1. 관사</li>
                                    <li>2. 타동사</li>
                                    <li>3. 목적어 X</li>
                                </ul>
                            </div>
                            <div className="bg-purple-100/40 rounded-3xl p-6 border border-purple-100 space-y-4">
                                <h3 className="text-[20px] font-black text-purple-500 underline underline-offset-4 decoration-2">소유격 관계대명사 조건</h3>
                                <ul className="space-y-2 text-[20px] text-slate-600 font-medium">
                                    <li>1. 무관사</li>
                                    <li>2. 주어 → 1형식, 2형식 동사</li>
                                    <li>3. 선행사 '의' ~주어(명사)</li>
                                </ul>
                            </div>
                        </div>

                        <div className="grid gap-4">
                            <div className="bg-slate-50/50 rounded-2xl p-5 border border-dashed border-purple-200 flex items-center gap-4">
                                <span className="px-2.5 py-1 bg-purple-100 text-purple-500 text-[16px] font-bold rounded-lg flex-shrink-0">목적격</span>
                                <p className="text-[21px] text-slate-600 font-medium">
                                    The man <span className="text-purple-500 font-bold">whom</span> <span className="bg-blue-50 px-1 rounded text-blue-500 font-bold">the</span> girl met is my teacher.
                                </p>
                            </div>
                            <div className="bg-slate-50/50 rounded-2xl p-5 border border-dashed border-purple-200 flex items-center gap-4">
                                <span className="px-2.5 py-1 bg-purple-100 text-purple-500 text-[16px] font-bold rounded-lg flex-shrink-0">소유격</span>
                                <p className="text-[21px] text-slate-600 font-medium">
                                    The man <span className="text-purple-500 font-bold">whose</span> <span className="bg-blue-50 px-1 rounded text-blue-500 font-bold">the</span> car was stolen called the police.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 6: 4.5 Other Relative Pronouns */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-purple-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                4.5 기타 관계대명사
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-dashed border-purple-200 space-y-5">
                                <div className="flex items-center gap-3">
                                    <span className="px-2.5 py-1 bg-red-100 text-red-500 text-[16px] font-bold rounded-lg">주의</span>
                                    <span className="text-[20px] font-black text-slate-700">계속적 용법 풀기</span>
                                </div>
                                <div className="bg-white rounded-2xl p-5 border border-dashed border-purple-200 space-y-2 text-center">
                                    <p className="text-[26px] font-black text-slate-800">
                                        , <span className="text-purple-500">that</span> <span className="text-red-400 font-black">(X)</span>
                                    </p>
                                    <p className="text-[18px] text-slate-400 font-medium">콤마(,) 뒤에는 that를 쓸 수 없음</p>
                                </div>
                                <div className="bg-white rounded-2xl p-5 border border-dashed border-purple-200 space-y-2">
                                    <p className="text-[21px] text-slate-700 font-bold leading-relaxed">
                                        He said nothing, <span className="text-purple-500 underline underline-offset-4 decoration-2">which</span> made me angry.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(그는 아무 말도 안 했고, 그것이 나를 화나게 했다.)</p>
                                </div>
                            </div>

                            <div className="bg-slate-50/50 rounded-3xl p-6 border border-dashed border-purple-200 space-y-5">
                                <div className="flex items-center gap-3">
                                    <span className="px-2.5 py-1 bg-orange-100 text-orange-500 text-[16px] font-bold rounded-lg">삽입절</span>
                                    <span className="text-[20px] font-black text-slate-700">자주 쓰이는 표현</span>
                                </div>
                                <div className="bg-white rounded-2xl p-5 border border-dashed border-purple-200 space-y-2 text-center">
                                    <p className="text-[26px] font-black text-slate-800">
                                        S+V+O + <span className="text-purple-500">주격관대</span> + (S+Vt) + V
                                    </p>
                                </div>
                                <div className="bg-white rounded-2xl p-5 border border-dashed border-purple-200">
                                    <p className="text-[19px] text-purple-500 font-bold text-center">
                                        I think, I believe, I understand, I suppose
                                    </p>
                                </div>
                                <div className="bg-white rounded-2xl p-5 border border-dashed border-purple-200 space-y-2">
                                    <p className="text-[21px] text-slate-700 font-bold leading-relaxed">
                                        I met the man <span className="text-purple-500">who</span> <span className="text-slate-400 font-medium">(I think)</span> is honest.
                                    </p>
                                    <p className="text-[17px] text-slate-400 font-medium">(나는 내가 생각하기에 정직한 그 남자를 만났다.)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <footer className="mt-8 text-center text-slate-400 text-sm font-medium">© {new Date().getFullYear()} Text Completion Learning Page</footer>
            </div>
        </div>
    );
}
