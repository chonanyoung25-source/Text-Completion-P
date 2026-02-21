'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, BookOpen, ChevronRight, Info } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function NounClausePage() {
    const [activeTab, setActiveTab] = useState('명사절 접속사');

    const tabs = [
        { name: '등위 접속사', href: '/coordinating' },
        { name: '명사절 접속사', href: '/' },
        { name: '부사절 접속사', href: '/adverbial' },
        { name: '관계대명사', href: '/relatives' }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-amber-100 selection:text-amber-900">
            <div className="max-w-6xl mx-auto p-3 md:p-6 bg-gradient-to-b from-amber-50 via-amber-200 to-amber-50 rounded-[48px] shadow-inner space-y-8">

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
                                        className="absolute inset-0 bg-amber-400 rounded-[16px]"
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
                    className="relative overflow-hidden bg-white rounded-[32px] p-8 md:p-10 border border-white shadow-[0_20px_40px_-10px_rgba(245,158,11,0.08)] h-[220px] flex items-center"
                >
                    {/* Layered Decoration */}
                    <div className="absolute bottom-0 right-48 flex items-end justify-center pointer-events-none">
                        <div className="absolute w-80 h-40 bg-gradient-to-l from-amber-300/80 via-amber-200/40 to-transparent rounded-t-full -mb-0" />
                        <div className="absolute w-56 h-28 bg-gradient-to-r from-amber-500/60 via-amber-400/30 to-transparent rounded-t-full -mb-0" />
                    </div>


                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-10 bg-amber-500 rounded-full" />
                            <h1 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
                                명사절 접속사
                            </h1>
                        </div>
                        <p className="text-[22px] text-slate-500 font-medium leading-relaxed max-w-xl">
                            What 뒤엔 불완전, That 뒤엔 완전. <span className="text-amber-500 font-bold">1초 만에 끝내는 공식</span>
                        </p>
                    </div>
                </motion.div>

                {/* Card 1: Concept & Position Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/50 rounded-bl-full pointer-events-none" />

                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-amber-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                명사절 접속사의 개념
                            </h2>
                        </div>
                        <div className="space-y-4 pl-1">
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">
                                명사절 접속사는 문장 내에서 마치 하나의 <span className="text-amber-600 font-black underline underline-offset-4 decoration-2">'명사'</span>처럼 쓰이는 절(주어+동사)을 이끄는 일입니다.
                            </p>
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">
                                쉽게 말해, "어떤 긴 문장 내용을 통째로 <span className="text-orange-500 font-black underline underline-offset-4 decoration-2">주어, 목적어, 보어 자리</span>에 넣고 싶을 때" 앞에 붙이는 표지판이라고 생각하면 쉽습니다.
                            </p>
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <Scale className="w-7 h-7 text-amber-500" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                명사절 접속사의 위치
                            </h2>
                        </div>
                        <div className="grid gap-6">
                            {[
                                { num: '1.', title: '주어 자리', formula: '[ 접속사 + S + V ] + 동사 + 목적어/보어' },
                                { num: '2.', title: '타동사의 목적어 자리', formula: 'S + 타동사 + [ 접속사 + S + V ]' },
                                { num: '3.', title: '전치사의 목적어 자리', formula: 'S + V + 전치사 + [ 접속사 + S + V ]' },
                                { num: '4.', title: '보어 자리', formula: 'S + 2형식 동사 + [ 접속사 + S + V ]' }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.01, x: 5 }}
                                    className="bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 flex items-center shadow-sm hover:shadow-md transition-all group"
                                >
                                    <div className="w-12 h-12 flex items-center justify-center text-xl font-black text-amber-500">
                                        {item.num}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="text-[17px] font-bold text-slate-400 uppercase tracking-wider">{item.title}</div>
                                        <div className="text-[21px] font-bold text-slate-700 font-mono tracking-tight">
                                            {item.formula.split('[').map((part, i) => {
                                                if (part.includes(']')) {
                                                    const [highlighted, rest] = part.split(']');
                                                    return (
                                                        <span key={i}>
                                                            <span className="text-amber-600 bg-amber-50/80 px-2 py-0.5 rounded-lg border border-amber-100">[ {highlighted} ]</span>
                                                            {rest}
                                                        </span>
                                                    );
                                                }
                                                return part;
                                            })}
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-amber-400 transition-colors" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 2: 2.1 That Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 space-y-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/50 rounded-bl-full pointer-events-none" />

                    <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="bg-amber-400 text-white px-4 py-1.5 rounded-xl font-black text-xl shadow-sm">
                                2.1 That
                            </div>
                            <div className="text-slate-400 font-bold text-lg">~라는 것</div>
                            <div className="px-3 py-1 bg-blue-50 text-blue-500 rounded-lg text-xs font-bold border border-blue-100">
                                + 완전한 문장
                            </div>
                        </div>
                        <div className="space-y-2 pl-1">
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">
                                가장 대표적인 명사절 접속사로, <span className="text-orange-500 font-black underline underline-offset-4 decoration-2">확실한 사실</span> 이나 정보를 전달할 때 사용합니다.
                            </p>
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">
                                <span className="text-red-500 font-black underline underline-offset-4 decoration-2">전치사의 목적어 자리</span>에는 That을 사용할 수 없습니다.
                            </p>
                        </div>
                    </div>
                    <div className="grid gap-4">
                        {[
                            {
                                label: '주어',
                                eng: <><span className="text-amber-500 font-black">That</span> the new marketing strategy increased overall sales by 20 percent was confirmed at the board meeting.</>,
                                kor: '새로운 마케팅 전략이 전체 매출을 20퍼센트 증가시켰다는 것이 이사회에서 확인되었다.'
                            },
                            {
                                label: '목적어 (타동사)',
                                eng: <>The manager announced <span className="text-amber-500 font-black">that</span> all employees must complete the mandatory safety training before the end of this month.</>,
                                kor: '매니저는 모든 직원이 이번 달 말까지 필수 안전 교육을 이수해야 한다고 발표했다.'
                            },
                            {
                                label: '보어',
                                eng: <>The most important thing is <span className="text-amber-500 font-black">that</span> every team member understands the project goals and follows the established guidelines.</>,
                                kor: '가장 중요한 것은 모든 팀원이 프로젝트 목표를 이해하고 정해진 지침을 따르는 것이다.'
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-[24px] p-6 md:p-8 border-2 border-dashed border-amber-200 space-y-3 hover:bg-white hover:border-amber-300 transition-all shadow-sm">
                                <span className="text-base font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100 inline-block">[{item.label}]</span>
                                <div className="space-y-3">
                                    <p className="text-[22px] text-slate-800 font-bold leading-relaxed tracking-tight">
                                        {item.eng}
                                    </p>
                                    <p className="text-[17px] text-slate-500 font-medium">
                                        ({item.kor})
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-red-50/30 border-2 border-dashed border-red-100 rounded-[24px] p-6 flex items-start gap-3">
                        <Info className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                        <p className="text-base text-slate-600 font-medium leading-relaxed">
                            <span className="text-red-500 font-black mr-2">주의 |</span>
                            <span className="font-bold text-slate-800">in that</span> (~이므로)과 <span className="font-bold text-slate-800">except that</span> (~라는 것을 제외하면)은 <span className="text-red-500 font-bold">부사절 접속사</span>입니다.
                        </p>
                    </div>
                    <div className="bg-amber-50/30 border border-amber-100 rounded-[32px] p-6 md:p-10 space-y-6 relative overflow-hidden">

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Info className="w-6 h-6 text-amber-500" />
                                <h3 className="text-xl font-black text-slate-800">동격의 that절</h3>
                            </div>
                            <p className="text-base text-slate-600 font-medium">특정 명사의 구체적인 내용을 보충 설명하는 '동격의 that절' 구조와 자주 함께 쓰이는 명사들입니다.</p>
                            <div className="flex flex-wrap gap-2">
                                {['fact', 'news', 'rumor', 'truth', 'idea', 'suggestion', 'opinion', 'claim', 'statement', 'confirmation', 'evidence', 'question', 'proposal', 'fear', 'concept', 'belief'].map((word) => (
                                    <span key={word} className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-500 hover:border-amber-300 hover:text-amber-600 hover:shadow-sm transition-all cursor-default">{word}</span>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white border-2 border-dashed border-amber-200 rounded-2xl p-6 text-center shadow-sm">
                            <p className="text-xl font-mono font-bold text-slate-700 uppercase tracking-wider">The <span className="text-amber-500">[명사]</span> <span className="text-amber-600 font-black">that</span> s + v</p>
                        </div>
                        <div className="grid gap-3">
                            {[
                                { eng: <>There is growing <span className="text-amber-600 font-bold">evidence that</span> regular exercise can significantly reduce the risk of developing chronic diseases.</>, kor: '규칙적인 운동이 만성 질환 발생 위험을 크게 줄일 수 있다는 증거가 점점 늘어나고 있다.' },
                                { eng: <>The company made an official <span className="text-amber-600 font-bold">statement that</span> all employees would receive additional training before the new system is implemented next quarter.</>, kor: '회사는 다음 분기에 새 시스템이 도입되기 전에 모든 직원이 추가 교육을 받을 것이라는 공식 성명을 발표했다.' }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-2xl border-2 border-dashed border-amber-200 space-y-2 hover:bg-white hover:border-amber-300 transition-all shadow-sm">
                                    <p className="text-[22px] text-slate-700 font-bold leading-relaxed">{item.eng}</p>
                                    <p className="text-[17px] text-slate-400 font-medium">({item.kor})</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 3: 2.2 Whether Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 space-y-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/50 rounded-bl-full pointer-events-none" />

                    <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="bg-amber-400 text-white px-4 py-1.5 rounded-xl font-black text-xl shadow-sm">2.2 Whether</div>
                            <div className="text-slate-400 font-bold text-lg">~인지 아닌지</div>
                            <div className="px-3 py-1 bg-blue-50 text-blue-500 rounded-lg text-xs font-bold border border-blue-100">+ 완전한 문장</div>
                        </div>
                        <div className="space-y-2 pl-1">
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium"><span className="text-orange-500 font-black underline underline-offset-4 decoration-2">불확실한 내용</span> 이나 의문을 나타낼 때 사용합니다.</p>
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium"><span className="text-amber-600 font-black underline underline-offset-4 decoration-2">주어, 목적어, 보어 자리</span>에 모두 쓰일 수 있어 활용 범위가 넓습니다.</p>
                        </div>
                    </div>
                    <div className="grid gap-4">
                        {[{ label: '주어', eng: <><span className="text-amber-500 font-black">Whether</span> she comes or not is important.</>, kor: '그녀가 올지 안 올지는 중요하다.' },
                        { label: '보어', eng: <>The question is <span className="text-amber-500 font-black">whether</span> they will agree.</>, kor: '문제는 그들이 동의할지이다.' },
                        { label: '목적어 (타동사)', eng: <>I asked <span className="text-amber-500 font-black">whether</span> he could help.</>, kor: '나는 그가 도와줄 수 있는지 물었다.' },
                        { label: '목적어 (전치사)', eng: <>It depends on <span className="text-amber-500 font-black">whether</span> you are ready.</>, kor: '그것은 네가 준비되었는지에 달려있다.' }].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-[24px] p-6 md:p-8 border-2 border-dashed border-amber-200 space-y-3 hover:bg-white hover:border-amber-300 transition-all shadow-sm">
                                <span className="text-base font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100 inline-block">[{item.label}]</span>
                                <div className="space-y-3">
                                    <p className="text-[22px] text-slate-800 font-bold leading-relaxed tracking-tight">{item.eng}</p>
                                    <p className="text-[17px] text-slate-500 font-medium">({item.kor})</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-amber-50/50 rounded-[32px] p-6 md:p-10 border border-amber-100 space-y-6">
                        <div className="space-y-3 font-bold">
                            <div className="flex items-center gap-3"><Info className="w-5 h-5 text-amber-500" /><h3 className="text-xl text-slate-800">'or not'의 위치</h3></div>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-amber-600 list-disc list-inside">
                                <li>whether S + V ... <span className="underline underline-offset-4">or not</span></li>
                                <li>whether <span className="underline underline-offset-4">or not</span> + S + V</li>
                            </ul>
                        </div>
                        <div className="grid gap-6">
                            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
                                <span className="text-[15px] font-bold text-slate-400 uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-lg">whether S + V... or not</span>
                                <div className="space-y-3"><p className="text-[22px] text-slate-700 font-bold leading-relaxed">The board of directors will decide <span className="text-amber-600 font-black">whether</span> the company should invest in the new overseas manufacturing facility <span className="text-amber-600 font-black">or not</span> after reviewing the quarterly financial report.</p><p className="text-[17px] text-slate-400 font-medium">(이사회는 분기별 재무 보고서를 검토한 후 회사가 새로운 해외 제조 시설에 투자해야 하는지 아닌지를 결정할 것이다.)</p></div>
                            </div>
                            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
                                <span className="text-[15px] font-bold text-slate-400 uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-lg">whether or not + S + V</span>
                                <div className="space-y-3"><p className="text-[22px] text-slate-700 font-bold leading-relaxed">The success of the entire project depends on <span className="text-amber-600 font-black">whether or not</span> all team members can complete their assigned tasks by the deadline set for the end of this quarter.</p><p className="text-[17px] text-slate-400 font-medium">(전체 프로젝트의 성공은 모든 팀원이 이번 분기 말로 정해진 마감기한까지 배정된 업무를 완료할 수 있는지 여부에 달려 있다.)</p></div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-amber-50/30 border border-amber-100 rounded-[40px] p-8 md:p-12 space-y-8">
                        <div className="space-y-4"><div className="flex items-center gap-3"><Info className="w-6 h-6 text-amber-500" /><h3 className="text-xl font-bold text-slate-800">Whether A or B</h3></div><p className="text-lg text-slate-600 font-medium"><span className="font-bold text-slate-800">whether A or B</span>는 <span className="text-orange-500 font-black px-1">두 가지 선택지 중 하나</span>를 나타냅니다.</p></div>
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 hover:shadow-md transition-shadow">
                            <div className="space-y-3"><p className="text-[22px] text-slate-700 font-bold leading-relaxed">The hiring committee has not yet determined <span className="text-amber-600 font-black">whether</span> the new candidate is more suitable for the marketing department <span className="text-amber-600 font-black">or</span> the product development team based on her qualifications.</p><p className="text-[17px] text-slate-400 font-medium">(채용 위원회는 새 후보자의 자격 요건을 토대로 그녀가 마케팅 부서에 더 적합한지 제품 개발 팀에 더 적합한지 아직 결정하지 못했다.)</p></div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 4: 2.3 If Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 space-y-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/50 rounded-bl-full pointer-events-none" />

                    <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="bg-amber-400 text-white px-4 py-1.5 rounded-xl font-black text-xl shadow-sm">2.3 If</div>
                            <div className="text-slate-400 font-bold text-lg">~인지 아닌지</div>
                            <div className="px-3 py-1 bg-blue-50 text-blue-500 rounded-lg text-xs font-bold border border-blue-100">+ 완전한 문장</div>
                        </div>
                        <div className="space-y-2 pl-1">
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">주어, 보어, 전치사의 목적어 자리에는 쓸 수 없습니다.</p>
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">Whether와 뜻은 같지만 사용 범위가 훨씬 <span className="text-red-500 font-black">제한적</span>입니다.</p>
                            <p className="text-[22px] text-slate-600 leading-relaxed font-medium">주로 <span className="text-amber-600 font-black underline underline-offset-4 decoration-2">타동사의 목적어 자리</span> 에만 쓰입니다.</p>
                        </div>
                    </div>
                    <div className="bg-white rounded-[24px] p-6 md:p-8 border-2 border-dashed border-amber-200 space-y-3 hover:bg-white hover:border-amber-300 transition-all shadow-sm">
                        <span className="text-base font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100 inline-block">[목적어 (타동사)]</span>
                        <div className="space-y-3"><p className="text-[22px] text-slate-800 font-bold leading-relaxed tracking-tight">I wonder <span className="text-amber-500 font-black">if</span> it will rain tomorrow.</p><p className="text-[17px] text-slate-500 font-medium">(내일 비가 올지 궁금하다.)</p></div>
                    </div>
                    <div className="bg-amber-50/50 rounded-[32px] p-6 md:p-10 border-2 border-dashed border-amber-200 space-y-6">
                        <div className="space-y-3 text-center md:text-left">
                            <div className="flex items-center gap-3 justify-center md:justify-start"><Info className="w-5 h-5 text-amber-500" /><h3 className="text-lg font-bold text-slate-800">'or not' 사용 주의</h3></div>
                            <div className="grid gap-3 max-w-sm mx-auto md:mx-0">
                                <div className="flex items-center justify-between font-bold text-base p-2.5 bg-white rounded-xl border border-slate-100"><span className="text-slate-500">if S + V ... <span className="text-amber-500 underline underline-offset-4">or not</span></span><span className="text-green-500 font-black px-2 py-0.5 bg-green-50 rounded-lg text-xs italic">가능</span></div>
                                <div className="flex items-center justify-between font-bold text-base p-2.5 bg-white rounded-xl border border-slate-100 opacity-60"><span className="text-slate-300 line-through">if <span className="text-red-400">or not</span> + S + V</span><span className="text-red-500 font-black px-2 py-0.5 bg-red-50 rounded-lg text-xs italic">불가능</span></div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 py-1 bg-slate-100 rounded-lg">if S + V... or not</span>
                            <div className="space-y-2"><p className="text-[19px] text-slate-700 font-bold leading-relaxed">The management team needs to determine <span className="text-amber-600 font-black">if</span> the proposed budget plan can adequately support all departments throughout the next fiscal year <span className="text-amber-600 font-black">or not</span>.</p><p className="text-[17px] text-slate-400 font-medium">(경영진은 제안된 예산 계획이 다음 회계연도 동안 모든 부서를 적절하게 지원할 수 있는지 아닌지 판단해야 한다.)</p></div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 5: Comparison Table Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 space-y-8 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/50 rounded-bl-full pointer-events-none" />
                    <div className="flex items-center gap-3"><div className="w-1.5 h-6 bg-amber-500 rounded-full" /><h2 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">2.4 명사절 접속사의 위치 비교</h2></div>
                    <div className="overflow-hidden rounded-[24px] border border-amber-100 shadow-sm">
                        <table className="w-full text-center border-collapse bg-white">
                            <thead>
                                <tr className="bg-amber-50/80">
                                    <th className="py-6 px-4 text-amber-800 text-[18px] font-black border-b border-r border-amber-100">구분</th>
                                    <th className="py-6 px-4 text-amber-600 font-extrabold text-[20px] border-b border-r border-amber-100">That</th>
                                    <th className="py-6 px-4 text-amber-600 font-extrabold text-[20px] border-b border-r border-amber-100">Whether</th>
                                    <th className="py-6 px-4 text-amber-600 font-extrabold text-[20px] border-b border-amber-100">If</th>
                                </tr>
                            </thead>
                            <tbody className="text-[20px] font-bold">
                                {[
                                    { label: '주어 자리', that: 'O', whether: 'O', if: 'X' },
                                    { label: '보어 자리', that: 'O', whether: 'O', if: 'X' },
                                    { label: '타동사 목적어', that: 'O', whether: 'O', if: 'O' },
                                    { label: '전치사 목적어', that: 'X', whether: 'O', if: 'X' }
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-amber-50/30 transition-colors">
                                        <td className="py-6 px-4 bg-amber-50/50 text-slate-700 text-[18px] border-b border-r border-amber-100 font-bold">{row.label}</td>
                                        <td className={cn("py-6 px-4 border-b border-r border-amber-100", row.that === 'O' ? "text-amber-500 font-black" : "text-amber-200")}>{row.that}</td>
                                        <td className={cn("py-6 px-4 border-b border-r border-amber-100", row.whether === 'O' ? "text-amber-500 font-black" : "text-amber-200")}>{row.whether}</td>
                                        <td className={cn("py-6 px-4 border-b border-amber-100", row.if === 'O' ? "text-amber-500 font-black" : "text-amber-200")}>{row.if}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="grid gap-3.5 pl-2">
                        <div className="flex items-center gap-3 text-[18px] font-medium text-slate-500"><div className="w-2 h-2 rounded-full bg-amber-400" /><p><span className="text-slate-800 font-extrabold">that:</span> 사실/정보 (in that, except that 예외)</p></div>
                        <div className="flex items-center gap-3 text-[18px] font-medium text-slate-500"><div className="w-2 h-2 rounded-full bg-amber-500" /><p><span className="text-slate-800 font-extrabold">whether:</span> 불확실성/의문 (범용성 최고)</p></div>
                        <div className="flex items-center gap-3 text-[18px] font-medium text-slate-500"><div className="w-2 h-2 rounded-full bg-amber-600" /><p><span className="text-slate-800 font-extrabold">if:</span> ~인지 아닌지 (타동사 목적어 한정)</p></div>
                    </div>
                </motion.div>
            </div>
            <footer className="mt-8 text-center text-slate-400 text-sm font-medium">© {new Date().getFullYear()} Text Completion Learning Page</footer>
        </div>
    );
}
