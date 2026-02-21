'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, X, Star, Info } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function AdverbialPage() {
    const [activeTab] = useState('부사절 접속사');

    const tabs = [
        { name: '등위 접속사', href: '/coordinating' },
        { name: '명사절 접속사', href: '/' },
        { name: '부사절 접속사', href: '/adverbial' },
        { name: '관계대명사', href: '/relatives' }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-[#FDE6D2] selection:text-orange-900">
            <div className="max-w-6xl mx-auto p-3 md:p-6 bg-orange-100 rounded-[48px] shadow-inner space-y-8 border border-orange-200/50">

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
                                        className="absolute inset-0 bg-orange-500 rounded-[16px]"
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
                    className="relative overflow-hidden bg-white rounded-[32px] p-8 md:p-10 border border-white shadow-[0_20px_40px_-10px_rgba(249,115,22,0.06)] h-[220px] flex items-center"
                >
                    {/* Layered Decoration */}
                    <div className="absolute bottom-0 right-48 flex items-end justify-center pointer-events-none">
                        <div className="absolute w-80 h-40 bg-gradient-to-l from-orange-300/80 via-orange-200/40 to-transparent rounded-t-full -mb-0" />
                        <div className="absolute w-56 h-28 bg-gradient-to-r from-orange-500/60 via-orange-400/30 to-transparent rounded-t-full -mb-0" />
                    </div>

                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-10 bg-orange-500 rounded-full" />
                            <h1 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
                                부사절 접속사
                            </h1>
                        </div>
                        <p className="text-[22px] text-slate-500 font-medium leading-relaxed max-w-xl">
                            시간, 이유, 조건, 양보 등을 나타내는 부사절
                        </p>
                    </div>
                </motion.div>

                {/* Card 1: Structure Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/15 rounded-bl-full pointer-events-none" />

                    <div className="space-y-10">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                부사절 접속사의 구조
                            </h2>
                        </div>

                        <div className="grid gap-12">
                            {/* Type 1 */}
                            <div className="relative space-y-4">
                                <div className="absolute -top-3 left-6 z-10 bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">Type 1</div>
                                <div className="bg-white rounded-[24px] border border-orange-100 p-6 md:p-8 text-center space-y-4 shadow-sm">
                                    <div className="inline-flex items-center gap-2 text-lg md:text-xl font-bold text-slate-700">
                                        <div className="bg-orange-50 px-4 py-2 rounded-xl border border-orange-100 text-orange-600 font-black">부사절 접속사 + S + V + O/C</div>
                                        <span>,</span>
                                        <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 text-slate-600">S + V + O/C</div>
                                    </div>
                                    <p className="text-[18px] text-slate-600 font-bold">
                                        <span className="bg-orange-100 px-2 py-0.5 rounded-lg">접속사절이 문두에 올 때 (콤마 필수)</span>
                                    </p>
                                </div>
                            </div>

                            {/* Type 2 */}
                            <div className="relative space-y-4">
                                <div className="absolute -top-3 left-6 z-10 bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">Type 2</div>
                                <div className="bg-white rounded-[24px] border border-dashed border-orange-200 p-6 md:p-8 text-center space-y-4 shadow-sm">
                                    <div className="inline-flex items-center gap-2 text-lg md:text-xl font-bold text-slate-700">
                                        <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 text-slate-600">S + V + O/C</div>
                                        <div className="bg-orange-50 px-4 py-2 rounded-xl border border-orange-100 text-orange-600 font-black">부사절 접속사 + S + V + O/C</div>
                                    </div>
                                    <p className="text-[18px] text-slate-600 font-bold">
                                        <span className="bg-orange-100 px-2 py-0.5 rounded-lg">접속사절이 뒤에 올 때 (콤마 생략 가능)</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 2: 3.1 Time Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/15 rounded-bl-full pointer-events-none" />

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                3.1 시간
                            </h2>
                        </div>

                        <div className="grid gap-12">
                            {[
                                {
                                    num: '1',
                                    word: 'once',
                                    mean: '~하자마자, 일단 ~하면',
                                    eng: <>Once the contract is signed, we can proceed with the project immediately.</>,
                                    kor: '일단 계약서에 서명하면 우리는 즉시 프로젝트를 진행할 수 있다.'
                                },
                                {
                                    num: '2',
                                    word: 'as soon as',
                                    mean: '~하자마자',
                                    eng: <>Please call me as soon as you arrive at the airport.</>,
                                    kor: '공항에 도착하자마자 나에게 전화해 주세요.'
                                },
                                {
                                    num: '3',
                                    word: 'after',
                                    mean: '~후에',
                                    eng: <>We went for a walk after the rain had stopped completely.</>,
                                    kor: '비가 완전히 멈춘 후에 우리는 산책하러 나갔다.'
                                },
                                {
                                    num: '4',
                                    word: 'before',
                                    mean: '~전에',
                                    eng: <>Make sure to save your work before you close the program.</>,
                                    kor: '프로그램을 종료하기 전에 반드시 작업 내용을 저장하세요.'
                                },
                                {
                                    num: '5',
                                    word: 'when',
                                    mean: '~할 때',
                                    eng: <>I was reading a book when the phone rang loudly.</>,
                                    kor: '전화가 크게 울렸을 때 나는 책을 읽고 있었다.'
                                },
                                {
                                    num: '6',
                                    word: 'as',
                                    mean: '~할 때',
                                    eng: <>He whistled a happy tune as he walked down the street.</>,
                                    kor: '그는 거리를 걸어가며 즐거운 곡조를 휘파람 불었다.'
                                },
                                {
                                    num: '7',
                                    word: 'while',
                                    mean: '~하는 동안',
                                    eng: <>Please watch my bag while I buy a ticket for the train.</>,
                                    kor: '내가 기차표를 사는 동안 내 가방을 좀 봐주세요.'
                                },
                                {
                                    num: '8',
                                    word: 'until',
                                    mean: '~까지',
                                    eng: <>You should stay in bed until you feel completely better.</>,
                                    kor: '완전히 나아질 때까지 침대에 누워 있어야 한다.'
                                },
                                {
                                    num: '9',
                                    word: 'since',
                                    mean: '~이래로',
                                    eng: <>We haven't seen each other since we graduated from high school.</>,
                                    kor: '우리는 고등학교를 졸업한 이래로 서로 보지 못했다.'
                                }
                            ].map((item) => (
                                <div key={item.word} className="group">
                                    <div className="flex justify-between items-baseline mb-3">
                                        <h3 className="text-[22px] font-black text-slate-800 group-hover:text-orange-600 transition-colors">
                                            {item.num}. {item.word}
                                        </h3>
                                        <span className="text-[17px] font-bold text-slate-400">{item.mean}</span>
                                    </div>
                                    <div className="relative pl-6 py-1">
                                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange-200 rounded-full group-hover:bg-orange-500 transition-all" />
                                        <div className="space-y-2">
                                            <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                                {/* Keyword Highlighting Logic */}
                                                {item.word === 'once' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">Once</span> the contract is signed, we can proceed with the project immediately.</> :
                                                    item.word === 'as soon as' ? <>Please call me <span className="text-orange-500 underline underline-offset-4 decoration-2">as soon as</span> you arrive at the airport.</> :
                                                        item.word === 'after' ? <>We went for a walk <span className="text-orange-500 underline underline-offset-4 decoration-2">after</span> the rain had stopped completely.</> :
                                                            item.word === 'before' ? <>Make sure to save your work <span className="text-orange-500 underline underline-offset-4 decoration-2">before</span> you close the program.</> :
                                                                item.word === 'when' ? <>I was reading a book <span className="text-orange-500 underline underline-offset-4 decoration-2">when</span> the phone rang loudly.</> :
                                                                    item.word === 'as' ? <>He whistled a happy tune <span className="text-orange-500 underline underline-offset-4 decoration-2">as</span> he walked down the street.</> :
                                                                        item.word === 'while' ? <>Please watch my bag <span className="text-orange-500 underline underline-offset-4 decoration-2">while</span> I buy a ticket for the train.</> :
                                                                            item.word === 'until' ? <>You should stay in bed <span className="text-orange-500 underline underline-offset-4 decoration-2">until</span> you feel completely better.</> :
                                                                                item.word === 'since' ? <>We haven't seen each other <span className="text-orange-500 underline underline-offset-4 decoration-2">since</span> we graduated from high school.</> : item.eng}
                                            </p>
                                            <p className="text-[17px] text-slate-400 font-medium">({item.kor})</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 3: 3.2 Condition Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/15 rounded-bl-full pointer-events-none" />

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                3.2 조건
                            </h2>
                        </div>

                        <div className="grid gap-12">
                            {[
                                {
                                    num: '1',
                                    word: 'if',
                                    mean: '~라면',
                                    eng: <>If you need any help, please do not hesitate to ask.</>,
                                    kor: '도움이 필요하다면 주저하지 말고 물어보세요.'
                                },
                                {
                                    num: '2',
                                    word: 'provided (that)',
                                    mean: '~라면',
                                    eng: <>You can borrow my car provided that you return it by tomorrow.</>,
                                    kor: '내일까지 돌려준다면 내 차를 빌려도 좋다.'
                                },
                                {
                                    num: '3',
                                    word: 'providing (that)',
                                    mean: '~라면',
                                    eng: <>We can have the picnic, providing that it doesn't rain.</>,
                                    kor: '비가 오지 않는다면 우리는 소풍을 갈 수 있다.'
                                },
                                {
                                    num: '4',
                                    word: 'assuming (that)',
                                    mean: '~라면',
                                    eng: <>Assuming that everything goes as planned, we will launch next week.</>,
                                    kor: '모든 것이 계획대로 진행된다면 다음 주에 출시할 것이다.'
                                },
                                {
                                    num: '5',
                                    word: 'unless',
                                    mean: '~아니라면',
                                    eng: <>You won't pass the exam unless you study harder.</>,
                                    kor: '더 열심히 공부하지 않는다면 시험에 합격하지 못할 것이다.'
                                },
                                {
                                    num: '6',
                                    word: 'as long as',
                                    mean: '~하는 한',
                                    eng: <>I will support you as long as you tell the truth.</>,
                                    kor: '네가 진실을 말하는 한 나는 너를 지지할 것이다.'
                                },
                                {
                                    num: '7',
                                    word: 'in case (that)',
                                    mean: '~인 경우에 대비하여',
                                    eng: <>Take an umbrella in case it rains later.</>,
                                    kor: '나중에 비가 올 경우를 대비하여 우산을 챙겨라.'
                                },
                                {
                                    num: '8',
                                    word: 'in the event (that)',
                                    mean: '~인 경우에 대비하여',
                                    eng: <>Refunds will be issued in the event that the concert is cancelled.</>,
                                    kor: '콘서트가 취소될 경우에는 환불이 진행될 것이다.'
                                }
                            ].map((item) => (
                                <div key={item.word} className="group">
                                    <div className="flex justify-between items-baseline mb-3">
                                        <h3 className="text-[22px] font-black text-slate-800 group-hover:text-orange-600 transition-colors">
                                            {item.num}. {item.word}
                                        </h3>
                                        <span className="text-[17px] font-bold text-slate-400">{item.mean}</span>
                                    </div>
                                    <div className="relative pl-6 py-1">
                                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange-200 rounded-full group-hover:bg-orange-500 transition-all" />
                                        <div className="space-y-2">
                                            <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                                {item.word === 'if' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">If</span> you need any help, please do not hesitate to ask.</> :
                                                    item.word === 'provided (that)' ? <>You can borrow my car <span className="text-orange-500 underline underline-offset-4 decoration-2">provided that</span> you return it by tomorrow.</> :
                                                        item.word === 'providing (that)' ? <>We can have the picnic, <span className="text-orange-500 underline underline-offset-4 decoration-2">providing that</span> it doesn't rain.</> :
                                                            item.word === 'assuming (that)' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">Assuming that</span> everything goes as planned, we will launch next week.</> :
                                                                item.word === 'unless' ? <>You won't pass the exam <span className="text-orange-500 underline underline-offset-4 decoration-2">unless</span> you study harder.</> :
                                                                    item.word === 'as long as' ? <>I will support you <span className="text-orange-500 underline underline-offset-4 decoration-2">as long as</span> you tell the truth.</> :
                                                                        item.word === 'in case (that)' ? <>Take an umbrella <span className="text-orange-500 underline underline-offset-4 decoration-2">in case</span> it rains later.</> :
                                                                            item.word === 'in the event (that)' ? <>Refunds will be issued <span className="text-orange-500 underline underline-offset-4 decoration-2">in the event that</span> the concert is cancelled.</> : item.eng}
                                            </p>
                                            <p className="text-[17px] text-slate-400 font-medium">({item.kor})</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 4: 3.3 Reason Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/15 rounded-bl-full pointer-events-none" />

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                3.3 이유
                            </h2>
                        </div>

                        <div className="grid gap-12">
                            {[
                                {
                                    num: '1',
                                    word: 'because',
                                    mean: '~때문에',
                                    eng: <>I stayed at home because I was feeling sick.</>,
                                    kor: '나는 몸이 안 좋아서 집에 머물렀다.'
                                },
                                {
                                    num: '2',
                                    word: 'since',
                                    mean: '~때문에',
                                    eng: <>Since we have some extra time, let's grab a coffee.</>,
                                    kor: '시간이 좀 남으니 커피나 한잔하자.'
                                },
                                {
                                    num: '3',
                                    word: 'as',
                                    mean: '~때문에',
                                    eng: <>As it was getting late, we decided to go back.</>,
                                    kor: '늦어지고 있어서 우리는 돌아가기로 했다.',
                                    extra: (
                                        <div className="mt-6 bg-orange-100/50 rounded-[24px] p-6 border border-orange-100/60 space-y-3">
                                            <div className="flex items-center gap-2 text-[19px] text-slate-800 font-bold">
                                                <span>💡</span> 다양한 역할
                                            </div>
                                            <ul className="space-y-1 text-[17px] font-medium text-slate-500 list-disc pl-5">
                                                <li><span className="text-slate-700 font-bold">전치사:</span> ~로서 (자격)</li>
                                                <li><span className="text-slate-700 font-bold">접속사:</span> ~할 때 (시간)</li>
                                                <li><span className="text-slate-700 font-bold">접속사:</span> ~때문에 (이유)</li>
                                            </ul>
                                        </div>
                                    )
                                },
                                {
                                    num: '4',
                                    word: 'now that',
                                    mean: '~이니까, ~이므로',
                                    eng: <>Now that you are here, we can start the meeting.</>,
                                    kor: '네가 왔으니 회의를 시작할 수 있겠다.'
                                }
                            ].map((item) => (
                                <div key={item.word} className="group">
                                    <div className="flex justify-between items-baseline mb-3">
                                        <h3 className="text-[22px] font-black text-slate-800 group-hover:text-orange-600 transition-colors">
                                            {item.num}. {item.word}
                                        </h3>
                                        <span className="text-[17px] font-bold text-slate-400">{item.mean}</span>
                                    </div>
                                    <div className="relative pl-6 py-1">
                                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange-200 rounded-full group-hover:bg-orange-500 transition-all" />
                                        <div className="space-y-2">
                                            <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                                {item.word === 'because' ? <>I stayed at home <span className="text-orange-500 underline underline-offset-4 decoration-2">because</span> I was feeling sick.</> :
                                                    item.word === 'since' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">Since</span> we have some extra time, let's grab a coffee.</> :
                                                        item.word === 'as' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">As</span> it was getting late, we decided to go back.</> :
                                                            item.word === 'now that' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">Now that</span> you are here, we can start the meeting.</> : item.eng}
                                            </p>
                                            <p className="text-[17px] text-slate-400 font-medium">({item.kor})</p>
                                            {item.extra}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 5: 3.4 Concession Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/15 rounded-bl-full pointer-events-none" />

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                3.4 양보
                            </h2>
                        </div>

                        <div className="grid gap-12">
                            {[
                                {
                                    num: '1',
                                    word: 'although',
                                    mean: '비록 ~일지라도',
                                    eng: <>Although he was tired, he continued to work.</>,
                                    kor: '그는 피곤했음에도 불구하고 계속 일했다.',
                                    stars: 3
                                },
                                {
                                    num: '2',
                                    word: 'though',
                                    mean: '비록 ~일지라도',
                                    eng: <>I like him, though he can be annoying sometimes.</>,
                                    kor: '가끔 짜증 나게 굴긴 하지만 나는 그를 좋아한다.'
                                },
                                {
                                    num: '3',
                                    word: 'even though',
                                    mean: '비록 ~일지라도',
                                    eng: <>Even though it was raining, we went hiking.</>,
                                    kor: '비가 오고 있었음에도 불구하고 우리는 등산을 갔다.'
                                },
                                {
                                    num: '4',
                                    word: 'even if',
                                    mean: '비록 ~일지라도',
                                    eng: <>I will go even if nobody else wants to.</>,
                                    kor: '비록 아무도 원하지 않더라도 나는 갈 것이다.'
                                },
                                {
                                    num: '5',
                                    word: 'whereas',
                                    mean: '~인 반면에',
                                    eng: <>He likes coffee, whereas she prefers tea.</>,
                                    kor: '그는 커피를 좋아하는 반면, 그녀는 차를 더 좋아한다.'
                                },
                                {
                                    num: '6',
                                    word: 'while',
                                    mean: '~이긴 하지만',
                                    eng: <>While I understand your point, I don't agree with you.</>,
                                    kor: '네 말은 이해하지만, 동의하지는 않는다.'
                                }
                            ].map((item) => (
                                <div key={item.word} className="group">
                                    <div className="flex justify-between items-baseline mb-3">
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-xl font-black text-slate-800 group-hover:text-orange-600 transition-colors">
                                                {item.num}. {item.word}
                                            </h3>
                                            {item.stars && (
                                                <div className="flex gap-0.5">
                                                    {[...Array(item.stars)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                                                </div>
                                            )}
                                        </div>
                                        <span className="text-sm font-bold text-slate-400">{item.mean}</span>
                                    </div>
                                    <div className="relative pl-6 py-1">
                                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange-200 rounded-full group-hover:bg-orange-500 transition-all" />
                                        <div className="space-y-2">
                                            <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                                {item.word === 'although' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">Although</span> he was tired, he continued to work.</> :
                                                    item.word === 'though' ? <>I like him, <span className="text-orange-500 underline underline-offset-4 decoration-2">though</span> he can be annoying sometimes.</> :
                                                        item.word === 'even though' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">Even though</span> it was raining, we went hiking.</> :
                                                            item.word === 'even if' ? <>I will go <span className="text-orange-500 underline underline-offset-4 decoration-2">even if</span> nobody else wants to.</> :
                                                                item.word === 'whereas' ? <>He likes coffee, <span className="text-orange-500 underline underline-offset-4 decoration-2">whereas</span> she prefers tea.</> :
                                                                    item.word === 'while' ? <><span className="text-orange-500 underline underline-offset-4 decoration-2">While</span> I understand your point, I don't agree with you.</> : item.eng}
                                            </p>
                                            <p className="text-[17px] text-slate-400 font-medium">({item.kor})</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 6: 3.5 Purpose and Result Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/15 rounded-bl-full pointer-events-none" />

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                3.5 목적, 결과
                            </h2>
                        </div>

                        <div className="grid gap-12">
                            {[
                                {
                                    num: '1',
                                    word: 'so that',
                                    mean: '~할 수 있도록 (목적)',
                                    eng: <>I woke up early so that I could arrive on time.</>,
                                    kor: '나는 제시시간에 도착할 수 있도록 일찍 일어났다.',
                                    tip: '💡 can / may 등의 조동사와 자주 함께 쓰입니다.'
                                },
                                {
                                    num: '2',
                                    word: 'in order that',
                                    mean: '~할 수 있도록 (목적)',
                                    eng: <>He studied hard in order that he might pass the exam.</>,
                                    kor: '그는 시험에 합격할 수 있도록 열심히 공부했다.',
                                    tip: '💡 can / may 등의 조동사와 자주 함께 쓰입니다.'
                                },
                                {
                                    num: '3',
                                    word: 'so 형/부 that',
                                    mean: '너무 ~해서 ~하다 (결과)',
                                    eng: <>The movie was so sad that everyone cried.</>,
                                    kor: '그 영화는 너무 슬퍼서 모든 사람이 울었다.'
                                }
                            ].map((item) => (
                                <div key={item.word} className="group">
                                    <div className="flex justify-between items-baseline mb-3">
                                        <h3 className="text-[22px] font-black text-slate-800 group-hover:text-orange-600 transition-colors">
                                            {item.num}. {item.word}
                                        </h3>
                                        <span className="text-[17px] font-bold text-slate-400">{item.mean}</span>
                                    </div>
                                    <div className="relative pl-6 py-1">
                                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange-200 rounded-full group-hover:bg-orange-500 transition-all" />
                                        <div className="space-y-2">
                                            <p className="text-[22px] text-slate-700 font-bold leading-relaxed">
                                                {item.word === 'so that' ? <>I woke up early <span className="text-orange-500 underline underline-offset-4 decoration-2">so that</span> I could arrive on time.</> :
                                                    item.word === 'in order that' ? <>He studied hard <span className="text-orange-500 underline underline-offset-4 decoration-2">in order that</span> he might pass the exam.</> :
                                                        item.word === 'so 형/부 that' ? <>The movie was <span className="text-orange-500 underline underline-offset-4 decoration-2">so</span> sad <span className="text-orange-500 underline underline-offset-4 decoration-2">that</span> everyone cried.</> : item.eng}
                                            </p>
                                            <p className="text-[17px] text-slate-400 font-medium">({item.kor})</p>
                                            {item.tip && (
                                                <p className="text-[13px] text-orange-400 font-bold mt-2">
                                                    {item.tip}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Card 7: 3.6 Tense Rules Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-white rounded-[40px] p-6 md:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-8 relative overflow-hidden"
                >

                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                3.6 시간 · 조건 부사절의 시제
                            </h2>
                        </div>

                        {/* Important Rule Box */}
                        <div className="bg-orange-100/40 border border-orange-100 rounded-[32px] p-8 space-y-4">
                            <div className="flex items-center gap-2 text-orange-600 font-bold">
                                <Info className="w-5 h-5" />
                                중요 문법 규칙
                            </div>
                            <p className="text-[20px] text-slate-700 font-bold leading-relaxed">
                                시간이나 <span className="text-slate-800 underline underline-offset-4 decoration-2">조건</span>을 나타내는 부사절에서는 미래의 일을 나타낼 때 <span className="text-slate-400 line-through decoration-slate-300">미래 시제(will)</span> 대신 <span className="text-orange-500 font-black">현재 시제</span>를 사용합니다.
                            </p>
                        </div>

                        <div className="grid gap-8">
                            {/* Example 1: Condition */}
                            <div className="bg-slate-50/50 rounded-[28px] p-8 border border-dashed border-orange-200 space-y-6">
                                <h3 className="text-[22px] font-black text-slate-800 flex items-center gap-2">
                                    <span className="text-orange-500">1.</span> 조건 (if)
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <span className="text-red-500 font-black text-xl leading-none mt-1">X</span>
                                        <p className="text-[22px] text-slate-400 font-medium leading-relaxed">
                                            If it <span className="underline decoration-wavy decoration-red-400 underline-offset-4">will rain</span> tomorrow, I will stay home.
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-green-500 font-black text-xl leading-none mt-1">O</span>
                                        <div className="space-y-2">
                                            <p className="text-[22px] text-slate-800 font-bold leading-relaxed">
                                                If it <span className="text-green-500 font-black underline underline-offset-4 decoration-2">rains</span> tomorrow, I will stay home.
                                            </p>
                                            <p className="text-[20px] text-slate-400 font-medium">(내일 비가 온다면 나는 집에 있을 것이다.)</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Example 2: Time */}
                            <div className="bg-slate-50/50 rounded-[28px] p-8 border border-dashed border-orange-200 space-y-6">
                                <h3 className="text-[22px] font-black text-slate-800 flex items-center gap-2">
                                    <span className="text-orange-500">2.</span> 시간 (when)
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <span className="text-red-500 font-black text-xl leading-none mt-1">X</span>
                                        <p className="text-[22px] text-slate-400 font-medium leading-relaxed">
                                            When he <span className="underline decoration-wavy decoration-red-400 underline-offset-4">will arrive</span>, we will start the meeting.
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-green-500 font-black text-xl leading-none mt-1">O</span>
                                        <div className="space-y-2">
                                            <p className="text-[22px] text-slate-800 font-bold leading-relaxed">
                                                When he <span className="text-green-500 font-black underline underline-offset-4 decoration-2">arrives</span>, we will start the meeting.
                                            </p>
                                            <p className="text-[18px] text-slate-400 font-medium">(그가 도착하면 우리는 회의를 시작할 것이다.)</p>
                                        </div>
                                    </div>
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
