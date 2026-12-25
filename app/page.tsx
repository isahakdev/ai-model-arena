'use client';
import { useEffect, useMemo, useState } from 'react';

type Lang = 'en' | 'bn';
type L = { en: string; bn: string };
const IMG = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

const SRC_A = 'https://alladvancedai.com/blog/ai-news-december-25-2026';
const SRC_B = 'https://theindependentai.com/news/2026-12-25';

const ui: Record<string, L> = {
  navRace: { en: 'The Race', bn: 'রেস' },
  navCost: { en: 'Cost Lab', bn: 'খরচের ল্যাব' },
  navModels: { en: 'Entrants', bn: 'প্রতিযোগী' },
  navCompare: { en: 'Head-to-Head', bn: 'মুখোমুখি' },
  navUpdates: { en: 'More Updates', bn: 'আরো আপডেট' },
  navVerdict: { en: 'Verdict', bn: 'রায়' },
  navFaq: { en: 'FAQ', bn: 'প্রশ্নোত্তর' },
  eyebrow: { en: '25 December 2026 · Daily AI Review · Arena Edition', bn: '২৫ ডিসেম্বর ২০২৬ · প্রতিদিনের এআই পর্যালোচনা · অ্যারেনা সংস্করণ' },
  heroA: { en: 'AI Model Arena:', bn: 'এআই মডেল অ্যারেনা:' },
  heroB: { en: 'Race & Cost Lab', bn: 'রেস ও খরচের ল্যাব' },
  heroSub: {
    en: 'Today the arena is not about who shouts loudest — it is about score per dollar. A Fireworks AI evaluation reported on 25 December puts DeepSeek V4.1 Flash at 80% on DeepSWE for $0.16 per attempt, against GPT-6.3 Astra at 77.8% for $6.98. Tencent open-sourced a 1M-context model, Gemini 4 topped most medical benchmarks in a DeepMind report, and local Mac agents are suddenly everywhere. Step in, run the race, move the cost slider, and judge for yourself.',
    bn: 'আজকের অ্যারেনায় জয় নির্ভর করছে শুধু স্কোরে নয় — প্রতি ডলারে কতটা স্কোর পাওয়া যায়, সেটাই আসল প্রশ্ন। ২৫ ডিসেম্বর প্রকাশিত Fireworks AI-এর মূল্যায়ন অনুযায়ী DeepSeek V4.1 Flash DeepSWE-তে ৮০% স্কোর করেছে প্রতি চেষ্টায় মাত্র $0.16 খরচে, যেখানে GPT-6.3 Astra-র স্কোর ৭৭.৮% আর খরচ $6.98। Tencent ওপেন-সোর্স করেছে ১ মিলিয়ন কনটেক্সটের মডেল, DeepMind-এর প্রতিবেদনে Gemini 4 বেশিরভাগ মেডিকেল বেঞ্চমার্কে শীর্ষে, আর লোকাল Mac এজেন্ট এখন সর্বত্র। ভেতরে আসুন, রেস চালান, খরচের স্লাইডার নাড়ান, নিজেই বিচার করুন।',
  },
  heroBtn1: { en: '🏁 Start the race', bn: '🏁 রেস শুরু করুন' },
  heroBtn2: { en: '💸 Open the Cost Lab', bn: '💸 খরচের ল্যাব খুলুন' },
  heroCap: {
    en: 'Headline bout: DeepSeek V4.1 Flash vs GPT-6.3 Astra — near-equal score, roughly 44× price gap per attempt (Fireworks AI evaluation, 23 Dec, reported 25 Dec).',
    bn: 'প্রধান লড়াই: DeepSeek V4.1 Flash বনাম GPT-6.3 Astra — প্রায় সমান স্কোর, কিন্তু প্রতি চেষ্টার খরচে প্রায় ৪৪ গুণ পার্থক্য (Fireworks AI মূল্যায়ন, ২৩ ডিসে., প্রকাশ ২৫ ডিসে.)।',
  },
  stat1: { en: 'DeepSeek V4.1 Flash — DeepSWE score', bn: 'DeepSeek V4.1 Flash — DeepSWE স্কোর' },
  stat2: { en: 'GPT-6.3 Astra — DeepSWE score', bn: 'GPT-6.3 Astra — DeepSWE স্কোর' },
  stat3: { en: 'cheaper per attempt (DeepSeek)', bn: 'প্রতি চেষ্টায় সস্তা (DeepSeek)' },
  stat4: { en: 'Tencent Hy4.1 flash context window', bn: 'Tencent Hy4.1 flash কনটেক্সট উইন্ডো' },
  raceEyebrow: { en: 'Round 1 · The Score Race', bn: 'রাউন্ড ১ · স্কোরের রেস' },
  raceTitle: { en: 'Run the headline race', bn: 'প্রধান রেসটি চালান' },
  raceLead: {
    en: 'Each lane fills to the model’s reported headline score. Press start and watch who reaches the chequered flag first — then read the fairness note below, because these scores come from different tests.',
    bn: 'প্রতিটি লেন ভরবে মডেলের প্রকাশিত প্রধান স্কোর পর্যন্ত। স্টার্ট চাপুন আর দেখুন কে আগে ফিনিশ লাইনে পৌঁছায় — তারপর নিচের ন্যায্যতার নোটটি পড়ুন, কারণ এই স্কোরগুলো ভিন্ন ভিন্ন পরীক্ষা থেকে এসেছে।',
  },
  raceStart: { en: '▶ Start race', bn: '▶ রেস শুরু' },
  raceReset: { en: '↺ Reset', bn: '↺ রিসেট' },
  raceNote: {
    en: '⚖️ Fairness note: DeepSeek (80%) and Astra (77.8%) were measured on the same DeepSWE coding test in the Fireworks AI evaluation, and the report says the gap is within the margin — so treat them as effectively tied on score, with Astra leading on consistency. Tencent Hy4.1 flash (74.9%) is an OSWorld 2.1 computer-use score, a different test, shown here only to place today’s entrants side by side. Different benchmarks are not directly comparable.',
    bn: '⚖️ ন্যায্যতার নোট: DeepSeek (৮০%) ও Astra (৭৭.৮%) একই DeepSWE কোডিং পরীক্ষায় মাপা হয়েছে Fireworks AI-এর মূল্যায়নে, এবং প্রতিবেদন বলছে ব্যবধানটি মার্জিনের মধ্যে — অর্থাৎ স্কোরে কার্যত সমান, তবে ধারাবাহিকতায় Astra এগিয়ে। Tencent Hy4.1 flash-এর ৭৪.৯% হলো OSWorld 2.1 কম্পিউটার-ব্যবহার পরীক্ষার স্কোর — ভিন্ন পরীক্ষা, এখানে শুধু আজকের প্রতিযোগীদের পাশাপাশি রাখতে দেখানো হয়েছে। ভিন্ন বেঞ্চমার্ক সরাসরি তুলনীয় নয়।',
  },
  costEyebrow: { en: 'Round 2 · The Cost Lab', bn: 'রাউন্ড ২ · খরচের ল্যাব' },
  costTitle: { en: 'What does 1,000 attempts really cost?', bn: '১,০০০ বার চেষ্টার আসল খরচ কত?' },
  costLead: {
    en: 'Drag the slider. Using the reported per-attempt prices — $0.16 for DeepSeek V4.1 Flash and $6.98 for GPT-6.3 Astra — see how the bill grows, and how much the cheaper lane saves at your scale.',
    bn: 'স্লাইডারটি টানুন। প্রকাশিত প্রতি-চেষ্টার দাম — DeepSeek V4.1 Flash $0.16 এবং GPT-6.3 Astra $6.98 — ধরে দেখুন বিল কীভাবে বাড়ে, আর আপনার মাত্রায় সস্তা লেন কতটা বাঁচায়।',
  },
  attempts: { en: 'Coding attempts', bn: 'কোডিং চেষ্টার সংখ্যা' },
  perAttempt: { en: 'per attempt', bn: 'প্রতি চেষ্টা' },
  total: { en: 'total', bn: 'মোট' },
  youSave: { en: 'You save with the DeepSeek lane', bn: 'DeepSeek লেনে আপনার সাশ্রয়' },
  saveNote: {
    en: 'That is the reported price gap only. It does not count retries, human review time, or Astra’s reported consistency advantage — a model that succeeds more predictably can still be worth more on critical work.',
    bn: 'এটি শুধু প্রকাশিত দামের পার্থক্য। এতে পুনঃচেষ্টা, মানুষের রিভিউয়ের সময়, বা Astra-র প্রকাশিত ধারাবাহিকতার সুবিধা ধরা হয়নি — যে মডেল বেশি নির্ভরযোগ্যভাবে সফল হয়, গুরুত্বপূর্ণ কাজে তার মূল্য এখনও বেশি হতে পারে।',
  },
  tryScale: { en: 'Try a scale:', bn: 'একটি মাত্রা বেছে নিন:' },
  modelsEyebrow: { en: 'The Entrants', bn: 'প্রতিযোগীরা' },
  modelsTitle: { en: 'Meet today’s arena entrants', bn: 'আজকের অ্যারেনার প্রতিযোগীদের চিনুন' },
  modelsLead: {
    en: 'Filter by what you care about — coding, open source, agents, medicine, or pure value. Every card states what was reported, by whom, and what is merely a creator’s claim.',
    bn: 'আপনার আগ্রহ অনুযায়ী ফিল্টার করুন — কোডিং, ওপেন সোর্স, এজেন্ট, চিকিৎসা, বা শুধু মূল্য। প্রতিটি কার্ডে বলা আছে কী প্রকাশিত হয়েছে, কে প্রকাশ করেছে, আর কোনটি শুধু নির্মাতার দাবি।',
  },
  compareEyebrow: { en: 'Head-to-Head', bn: 'মুখোমুখি তুলনা' },
  compareTitle: { en: 'DeepSeek V4.1 Flash vs GPT-6.3 Astra', bn: 'DeepSeek V4.1 Flash বনাম GPT-6.3 Astra' },
  compareLead: {
    en: 'The full tale of the tape from the Fireworks AI evaluation of 23 December, as reported on 25 December 2026.',
    bn: '২৩ ডিসেম্বরের Fireworks AI মূল্যায়নের পুরো চিত্র, যেমনটি ২৫ ডিসেম্বর ২০২৬-এ প্রকাশিত হয়েছে।',
  },
  updatesEyebrow: { en: 'Around the Arena', bn: 'অ্যারেনার চারপাশে' },
  updatesTitle: { en: 'Today’s other AI updates', bn: 'আজকের অন্যান্য এআই আপডেট' },
  updatesLead: {
    en: 'Sound generation arrives in ChatGPT, Claude Code learns to message across projects, a Dutch court stops Meta’s smart glasses, and the memory-chip race heats up.',
    bn: 'ChatGPT-তে এসেছে সাউন্ড জেনারেশন, Claude Code শিখেছে প্রজেক্টের মধ্যে বার্তা পাঠাতে, ডাচ আদালত থামিয়েছে Meta-র স্মার্ট গ্লাস, আর মেমোরি-চিপের দৌড় জমে উঠেছে।',
  },
  verdictEyebrow: { en: 'The Verdict', bn: 'চূড়ান্ত রায়' },
  verdictTitle: { en: 'What should you actually try?', bn: 'আসলে কোনটি চেষ্টা করা উচিত?' },
  faqEyebrow: { en: 'Questions from the Stands', bn: 'গ্যালারি থেকে প্রশ্ন' },
  faqTitle: { en: 'Frequently asked questions', bn: 'সাধারণ প্রশ্নোত্তর' },
  sourcesEyebrow: { en: 'Sources & Honesty', bn: 'উৎস ও সততা' },
  sourcesTitle: { en: 'Where every number came from', bn: 'প্রতিটি সংখ্যা কোথা থেকে এলো' },
  sourcesLead: {
    en: 'This arena is built from two dated roundups published on 25 December 2026. Figures are reported figures, not independently re-tested here; creator claims are labelled as claims.',
    bn: 'এই অ্যারেনা তৈরি ২৫ ডিসেম্বর ২০২৬-এ প্রকাশিত দুটি তারিখযুক্ত রাউন্ডআপ থেকে। সংখ্যাগুলো প্রকাশিত সংখ্যা, এখানে স্বাধীনভাবে আবার পরীক্ষা করা হয়নি; নির্মাতার দাবিকে দাবি হিসেবেই চিহ্নিত করা হয়েছে।',
  },
  footerNote: {
    en: 'AI Model Arena — Race & Cost Lab · Built 25 December 2026 from that day’s AI review. Photos via Unsplash. Scores and prices are as reported by the sources above; always verify before buying or deploying.',
    bn: 'এআই মডেল অ্যারেনা — রেস ও খরচের ল্যাব · ২৫ ডিসেম্বর ২০২৬-এর এআই পর্যালোচনা থেকে তৈরি। ছবি Unsplash থেকে। স্কোর ও দাম উপরের উৎস অনুযায়ী প্রকাশিত; কেনা বা ব্যবহারের আগে যাচাই করুন।',
  },
  github: { en: 'GitHub', bn: 'GitHub' },
  linkedin: { en: 'LinkedIn', bn: 'LinkedIn' },
  email: { en: 'Email', bn: 'ইমেইল' },
};

type Model = {
  name: string; img: string; tags: string[]; tagLabels: L[]; headline: L; body: L;
  metrics: [L, string][]; source: L;
};
const models: Model[] = [
  {
    name: 'DeepSeek V4.1 Flash', img: IMG('photo-1550751827-4bd374c3f58b'), tags: ['coding', 'value'],
    tagLabels: [{ en: 'Coding', bn: 'কোডিং' }, { en: 'Best value', bn: 'সেরা মূল্য' }],
    headline: { en: '80% on DeepSWE — at $0.16 an attempt', bn: 'DeepSWE-তে ৮০% — প্রতি চেষ্টায় $0.16' },
    body: {
      en: 'In the Fireworks AI evaluation of 23 December, DeepSeek V4.1 Flash scored 80% on the DeepSWE coding test while costing about $0.16 per attempt — roughly one forty-fourth of its rival’s price. The score gap over Astra is within the margin, so the story here is value, not a knockout.',
      bn: '২৩ ডিসেম্বরের Fireworks AI মূল্যায়নে DeepSeek V4.1 Flash DeepSWE কোডিং পরীক্ষায় ৮০% স্কোর করেছে প্রতি চেষ্টায় প্রায় $0.16 খরচে — প্রতিদ্বন্দ্বীর দামের প্রায় এক-চুয়াল্লিশ ভাগের এক ভাগ। Astra-র সঙ্গে স্কোরের ব্যবধান মার্জিনের মধ্যে, তাই এখানকার গল্প জয় নয়, মূল্য।',
    },
    metrics: [
      [{ en: 'DeepSWE score', bn: 'DeepSWE স্কোর' }, '80%'],
      [{ en: 'Cost per attempt', bn: 'প্রতি চেষ্টার খরচ' }, '$0.16'],
    ],
    source: { en: 'Fireworks AI evaluation (23 Dec), reported by All Advanced AI, 25 Dec 2026.', bn: 'Fireworks AI মূল্যায়ন (২৩ ডিসে.), All Advanced AI-এর প্রতিবেদন, ২৫ ডিসে. ২০২৬।' },
  },
  {
    name: 'GPT-6.3 Astra', img: IMG('photo-1677442136019-21780ecad995'), tags: ['coding'],
    tagLabels: [{ en: 'Coding', bn: 'কোডিং' }, { en: 'Consistency', bn: 'ধারাবাহিকতা' }],
    headline: { en: '77.8% on DeepSWE — and the consistency crown', bn: 'DeepSWE-তে ৭৭.৮% — আর ধারাবাহিকতার মুকুট' },
    body: {
      en: 'GPT-6.3 Astra scored 77.8% on the same DeepSWE test at $6.98 per attempt. The evaluation gives Astra the lead on consistency — succeeding more predictably run after run — which is exactly what teams pay a premium for on critical code.',
      bn: 'GPT-6.3 Astra একই DeepSWE পরীক্ষায় ৭৭.৮% স্কোর করেছে প্রতি চেষ্টায় $6.98 খরচে। মূল্যায়নে ধারাবাহিকতায় Astra এগিয়ে — বারবার নির্ভরযোগ্যভাবে সফল হওয়া — গুরুত্বপূর্ণ কোডে দলগুলো ঠিক এই কারণেই বেশি দাম দেয়।',
    },
    metrics: [
      [{ en: 'DeepSWE score', bn: 'DeepSWE স্কোর' }, '77.8%'],
      [{ en: 'Cost per attempt', bn: 'প্রতি চেষ্টার খরচ' }, '$6.98'],
    ],
    source: { en: 'Fireworks AI evaluation (23 Dec), reported by All Advanced AI, 25 Dec 2026.', bn: 'Fireworks AI মূল্যায়ন (২৩ ডিসে.), All Advanced AI-এর প্রতিবেদন, ২৫ ডিসে. ২০২৬।' },
  },
  {
    name: 'Tencent Hy4.1 flash', img: IMG('photo-1518770660439-4636190af475'), tags: ['open', 'agents', 'value'],
    tagLabels: [{ en: 'Open source', bn: 'ওপেন সোর্স' }, { en: 'Computer use', bn: 'কম্পিউটার ব্যবহার' }],
    headline: { en: 'Open-sourced 24 Dec: 1M context, image + text', bn: '২৪ ডিসে. ওপেন-সোর্স: ১M কনটেক্সট, ছবি + টেক্সট' },
    body: {
      en: 'Tencent open-sourced Hy4.1 flash on 24 December: a mixture-of-experts model with 220B total and 12B active parameters, a 1M-token context window, and image-plus-text input. It scored 74.9% on OSWorld 2.1 — up 6.8 points — at the same price as before, per the report.',
      bn: 'Tencent ২৪ ডিসেম্বর Hy4.1 flash ওপেন-সোর্স করেছে: মিক্সচার-অব-এক্সপার্টস মডেল, মোট 220B ও সক্রিয় 12B প্যারামিটার, ১ মিলিয়ন টোকেন কনটেক্সট, ছবি ও টেক্সট ইনপুট। OSWorld 2.1-এ স্কোর ৭৪.৯% — ৬.৮ পয়েন্ট বেশি — আগের একই দামে, প্রতিবেদন অনুযায়ী।',
    },
    metrics: [
      [{ en: 'OSWorld 2.1 score', bn: 'OSWorld 2.1 স্কোর' }, '74.9% (+6.8)'],
      [{ en: 'Context window', bn: 'কনটেক্সট উইন্ডো' }, '1M tokens'],
    ],
    source: { en: 'Reported by All Advanced AI, 25 Dec 2026 (open-sourced 24 Dec).', bn: 'All Advanced AI-এর প্রতিবেদন, ২৫ ডিসে. ২০২৬ (ওপেন-সোর্স ২৪ ডিসে.)।' },
  },
  {
    name: 'Gemini 4 in Medicine', img: IMG('photo-1576091160399-112ba8d25d1d'), tags: ['medical'],
    tagLabels: [{ en: 'Medicine', bn: 'চিকিৎসা' }, { en: 'DeepMind report', bn: 'DeepMind প্রতিবেদন' }],
    headline: { en: 'Topped 10 of 12 medical benchmarks', bn: '১২টি মেডিকেল বেঞ্চমার্কের ১০টিতে শীর্ষে' },
    body: {
      en: 'A Google DeepMind report on Gemini 4 in medicine, covered on 25 December, says the model topped 10 of 12 medical benchmarks, flagged a genetic variant, and caught 23 of 30 planted prescription errors. Impressive — and still a research report, not a licence to replace a doctor.',
      bn: 'Gemini 4-এর চিকিৎসা-ব্যবহার নিয়ে Google DeepMind-এর প্রতিবেদন, ২৫ ডিসেম্বর প্রকাশিত, বলছে মডেলটি ১২টি মেডিকেল বেঞ্চমার্কের ১০টিতে শীর্ষে ছিল, একটি জেনেটিক ভ্যারিয়েন্ট শনাক্ত করেছে, এবং ইচ্ছাকৃতভাবে রাখা ৩০টি প্রেসক্রিপশন ভুলের ২৩টি ধরেছে। চমকপ্রদ — তবু এটি গবেষণা প্রতিবেদন, ডাক্তারের বিকল্প নয়।',
    },
    metrics: [
      [{ en: 'Benchmarks topped', bn: 'শীর্ষে থাকা বেঞ্চমার্ক' }, '10 / 12'],
      [{ en: 'Planted errors caught', bn: 'ধরা পড়া সাজানো ভুল' }, '23 / 30'],
    ],
    source: { en: 'Google DeepMind report, via The Independent AI, 25 Dec 2026.', bn: 'Google DeepMind প্রতিবেদন, The Independent AI-এর মাধ্যমে, ২৫ ডিসে. ২০২৬।' },
  },
  {
    name: 'Freefall', img: IMG('photo-1496181133206-80ce9b88a853'), tags: ['open', 'agents'],
    tagLabels: [{ en: 'Open source', bn: 'ওপেন সোর্স' }, { en: 'macOS agent', bn: 'macOS এজেন্ট' }],
    headline: { en: 'Open-source Mac agent passes 42K GitHub stars', bn: 'ওপেন-সোর্স Mac এজেন্ট 42K GitHub স্টার ছাড়িয়েছে' },
    body: {
      en: 'Freefall, an open-source computer-use agent for macOS, has passed 42,000 GitHub stars. Its selling point is control: permission gates stand between the agent and your machine, so it asks before it acts — the feature every computer-use agent should have.',
      bn: 'Freefall, macOS-এর জন্য ওপেন-সোর্স কম্পিউটার-ব্যবহার এজেন্ট, ৪২,০০০ GitHub স্টার ছাড়িয়েছে। এর মূল আকর্ষণ নিয়ন্ত্রণ: এজেন্ট ও আপনার মেশিনের মাঝে অনুমতির গেট আছে, তাই কাজের আগে সে অনুমতি চায় — প্রতিটি কম্পিউটার-ব্যবহার এজেন্টে এই বৈশিষ্ট্য থাকা উচিত।',
    },
    metrics: [
      [{ en: 'GitHub stars', bn: 'GitHub স্টার' }, '42K+'],
      [{ en: 'Safety design', bn: 'নিরাপত্তা নকশা' }, 'Permission gates'],
    ],
    source: { en: 'Reported by The Independent AI, 25 Dec 2026.', bn: 'The Independent AI-এর প্রতিবেদন, ২৫ ডিসে. ২০২৬।' },
  },
  {
    name: 'Skyfall', img: IMG('photo-1593642632823-8f785ba67e45'), tags: ['agents'],
    tagLabels: [{ en: 'Local agent', bn: 'লোকাল এজেন্ট' }, { en: 'Creator claim', bn: 'নির্মাতার দাবি' }],
    headline: { en: 'Local Mac agent on the Neural Engine — 82ms claimed', bn: 'Neural Engine-এ লোকাল Mac এজেন্ট — দাবি 82ms' },
    body: {
      en: 'Skyfall is a local macOS agent running on Apple’s Neural Engine, so work stays on the machine. Its creator claims 82ms latency — treat that as a creator’s claim until independent testing confirms it, but the direction is clear: agents are moving onto your own hardware.',
      bn: 'Skyfall একটি লোকাল macOS এজেন্ট যা Apple-এর Neural Engine-এ চলে, তাই কাজ মেশিনেই থাকে। নির্মাতার দাবি 82ms ল্যাটেন্সি — স্বাধীন পরীক্ষা নিশ্চিত না করা পর্যন্ত এটিকে নির্মাতার দাবি হিসেবেই ধরুন, তবে দিকটি স্পষ্ট: এজেন্ট এখন নিজের হার্ডওয়্যারেই আসছে।',
    },
    metrics: [
      [{ en: 'Runs on', bn: 'চলে যেখানে' }, 'Apple Neural Engine'],
      [{ en: 'Latency (claimed)', bn: 'ল্যাটেন্সি (দাবি)' }, '82ms'],
    ],
    source: { en: 'Reported by The Independent AI, 25 Dec 2026; latency is the creator’s claim.', bn: 'The Independent AI-এর প্রতিবেদন, ২৫ ডিসে. ২০২৬; ল্যাটেন্সি নির্মাতার দাবি।' },
  },
];

const filters: { id: string; label: L }[] = [
  { id: 'all', label: { en: 'All entrants', bn: 'সব প্রতিযোগী' } },
  { id: 'coding', label: { en: 'Coding', bn: 'কোডিং' } },
  { id: 'open', label: { en: 'Open source', bn: 'ওপেন সোর্স' } },
  { id: 'agents', label: { en: 'Agents', bn: 'এজেন্ট' } },
  { id: 'medical', label: { en: 'Medicine', bn: 'চিকিৎসা' } },
  { id: 'value', label: { en: 'Best value', bn: 'সেরা মূল্য' } },
];

const updates: { title: L; img: string; tag: L; body: L; source: L }[] = [
  {
    title: { en: 'OpenAI brings sound generation to ChatGPT & Codex', bn: 'OpenAI ChatGPT ও Codex-এ এনেছে সাউন্ড জেনারেশন' },
    img: IMG('photo-1478737270239-2f02b77fc618'), tag: { en: 'Product', bn: 'পণ্য' },
    body: {
      en: 'Paid users (Go plan and above) can now generate sound from text — sound effects, ambient audio, instrumental music and speech — inside ChatGPT and Codex. It cannot edit existing audio, and generated sound carries a SynthID watermark so its origin stays traceable.',
      bn: 'পেইড ব্যবহারকারীরা (Go প্ল্যান ও তার উপরে) এখন ChatGPT ও Codex-এর ভেতরেই টেক্সট থেকে সাউন্ড তৈরি করতে পারবেন — সাউন্ড এফেক্ট, অ্যাম্বিয়েন্ট অডিও, যন্ত্রসংগীত ও বক্তৃতা। বিদ্যমান অডিও সম্পাদনা করা যাবে না, আর তৈরি সাউন্ডে SynthID ওয়াটারমার্ক থাকবে যাতে উৎস শনাক্ত করা যায়।',
    },
    source: { en: 'All Advanced AI, 25 Dec 2026.', bn: 'All Advanced AI, ২৫ ডিসে. ২০২৬।' },
  },
  {
    title: { en: 'Claude Code Projects: agents message across projects', bn: 'Claude Code Projects: এজেন্টরা প্রজেক্টের মধ্যে বার্তা পাঠায়' },
    img: IMG('photo-1519389950473-47ba0277781c'), tag: { en: 'Developer tools', bn: 'ডেভেলপার টুল' },
    body: {
      en: 'Claude Code Projects adds cross-project messaging for Pro, Max and Ultra users — work in one project can now talk to another instead of living in isolated sessions. A small feature with big workflow consequences for multi-repo teams.',
      bn: 'Claude Code Projects Pro, Max ও Ultra ব্যবহারকারীদের জন্য এনেছে ক্রস-প্রজেক্ট মেসেজিং — একটি প্রজেক্টের কাজ এখন অন্য প্রজেক্টের সঙ্গে কথা বলতে পারে, বিচ্ছিন্ন সেশনে আটকে না থেকে। ছোট বৈশিষ্ট্য, কিন্তু মাল্টি-রেপো দলের জন্য বড় প্রভাব।',
    },
    source: { en: 'All Advanced AI, 25 Dec 2026.', bn: 'All Advanced AI, ২৫ ডিসে. ২০২৬।' },
  },
  {
    title: { en: 'Dutch court halts Meta smart glasses sales', bn: 'ডাচ আদালত Meta স্মার্ট গ্লাস বিক্রি থামিয়েছে' },
    img: IMG('photo-1551818255-e6e10975bc17'), tag: { en: 'Policy & privacy', bn: 'নীতি ও গোপনীয়তা' },
    body: {
      en: 'A Dutch court has halted sales of Meta’s smart glasses in the Netherlands over bystander privacy — the people being recorded never consented. It is a sharp reminder that wearable AI lives or dies on the consent of everyone around the wearer.',
      bn: 'নেদারল্যান্ডসে Meta-র স্মার্ট গ্লাস বিক্রি থামিয়েছে ডাচ আদালত, পাশে থাকা মানুষের গোপনীয়তার প্রশ্নে — যাদের রেকর্ড করা হয় তারা কখনও সম্মতি দেননি। এটি তীক্ষ্ণ স্মরণ করিয়ে দেয়: পরিধেয় এআই টিকে থাকে পরিধানকারীর চারপাশের সবার সম্মতির উপর।',
    },
    source: { en: 'All Advanced AI, 25 Dec 2026.', bn: 'All Advanced AI, ২৫ ডিসে. ২০২৬।' },
  },
  {
    title: { en: 'Samsung projected to take 40% of HBM in 2027', bn: '2027-এ HBM-এর ৪০% Samsung-এর হতে পারে' },
    img: IMG('photo-1518770660439-4636190af475'), tag: { en: 'Chips', bn: 'চিপ' },
    body: {
      en: 'TrendForce projects Samsung will hold about 40% of the HBM (high-bandwidth memory) market in 2027. Memory, not just processors, decides how much AI the world can actually run — so this share fight matters far beyond one company.',
      bn: 'TrendForce-এর প্রক্ষেপণ অনুযায়ী 2027-এ HBM (হাই-ব্যান্ডউইথ মেমোরি) বাজারের প্রায় ৪০% থাকবে Samsung-এর হাতে। শুধু প্রসেসর নয়, মেমোরিই ঠিক করে বিশ্ব আসলে কতটা এআই চালাতে পারবে — তাই এই অংশের লড়াই একটি কোম্পানির চেয়ে অনেক বড়।',
    },
    source: { en: 'TrendForce projection, via All Advanced AI, 25 Dec 2026.', bn: 'TrendForce প্রক্ষেপণ, All Advanced AI-এর মাধ্যমে, ২৫ ডিসে. ২০২৬।' },
  },
  {
    title: { en: 'OpenAI ends Intel Mac support on 15 Jan 2027', bn: '15 জানু. 2027-এ Intel Mac সাপোর্ট শেষ করছে OpenAI' },
    img: IMG('photo-1517842645767-c639042777db'), tag: { en: 'Heads-up', bn: 'সতর্কবার্তা' },
    body: {
      en: 'OpenAI support for Intel-based Macs ends on 15 January 2027. If your machine is an Intel Mac, plan your move now — browser access or newer hardware — before the deadline arrives mid-January.',
      bn: 'Intel-ভিত্তিক Mac-এর জন্য OpenAI সাপোর্ট শেষ হচ্ছে ১৫ জানুয়ারি ২০২৭-এ। আপনার মেশিন Intel Mac হলে এখনই পরিকল্পনা করুন — ব্রাউজার অ্যাক্সেস বা নতুন হার্ডওয়্যার — জানুয়ারির মাঝামাঝি সময়সীমা আসার আগেই।',
    },
    source: { en: 'All Advanced AI, 25 Dec 2026.', bn: 'All Advanced AI, ২৫ ডিসে. ২০২৬।' },
  },
  {
    title: { en: 'The pattern of the day: cheaper, opener, more local', bn: 'আজকের ধারা: সস্তা, উন্মুক্ত, আরও লোকাল' },
    img: IMG('photo-1485827404703-89b55fcc595e'), tag: { en: 'Analysis', bn: 'বিশ্লেষণ' },
    body: {
      en: 'Read together, today’s updates point one way: frontier-level coding at a fraction of the price, a big open-source model with a 1M context, and agents running on your own Mac behind permission gates. Capability is getting cheaper and closer to home.',
      bn: 'একসঙ্গে পড়লে আজকের আপডেটগুলো এক দিকেই ইঙ্গিত করে: ভগ্নাংশ দামে ফ্রন্টিয়ার-মানের কোডিং, ১M কনটেক্সটসহ বড় ওপেন-সোর্স মডেল, আর অনুমতির গেটের পেছনে নিজের Mac-এ চলা এজেন্ট। সক্ষমতা হচ্ছে সস্তা এবং ঘরের কাছাকাছি।',
    },
    source: { en: 'Arena analysis of the 25 Dec 2026 reports above.', bn: 'উপরের ২৫ ডিসে. ২০২৬ প্রতিবেদনগুলোর অ্যারেনা বিশ্লেষণ।' },
  },
];

const faqs: { q: L; a: L }[] = [
  {
    q: { en: 'Did DeepSeek really beat GPT-6.3 Astra?', bn: 'DeepSeek কি সত্যিই GPT-6.3 Astra-কে হারিয়েছে?' },
    a: {
      en: 'On the reported DeepSWE numbers, 80% vs 77.8% — but the Fireworks AI evaluation itself says the gap is within the margin, and Astra leads on consistency. The honest headline is: effectively tied on score, dramatically cheaper per attempt.',
      bn: 'প্রকাশিত DeepSWE সংখ্যায় ৮০% বনাম ৭৭.৮% — কিন্তু Fireworks AI মূল্যায়ন নিজেই বলছে ব্যবধান মার্জিনের মধ্যে, আর ধারাবাহিকতায় Astra এগিয়ে। সৎ শিরোনাম হলো: স্কোরে কার্যত সমান, প্রতি চেষ্টায় নাটকীয়ভাবে সস্তা।',
    },
  },
  {
    q: { en: 'Can I try any of today’s entrants for free?', bn: 'আজকের প্রতিযোগীদের কোনোটি কি বিনামূল্যে চেষ্টা করা যায়?' },
    a: {
      en: 'The open-source ones are the natural starting point: Tencent Hy4.1 flash (open-sourced 24 Dec) and Freefall, the open-source macOS agent. Open source still needs suitable hardware or a hosted provider, so check requirements before downloading anything large.',
      bn: 'ওপেন-সোর্সগুলোই স্বাভাবিক শুরু: Tencent Hy4.1 flash (২৪ ডিসে. ওপেন-সোর্স) এবং Freefall, ওপেন-সোর্স macOS এজেন্ট। ওপেন সোর্স হলেও উপযুক্ত হার্ডওয়্যার বা হোস্টেড প্রোভাইডার লাগে, তাই বড় কিছু ডাউনলোডের আগে প্রয়োজন যাচাই করুন।',
    },
  },
  {
    q: { en: 'Is Skyfall’s 82ms latency proven?', bn: 'Skyfall-এর 82ms ল্যাটেন্সি কি প্রমাণিত?' },
    a: {
      en: 'No — as reported, 82ms is the creator’s claim for the local macOS agent running on Apple’s Neural Engine. It is labelled a claim on this page, and independent testing would be needed to confirm it.',
      bn: 'না — প্রতিবেদন অনুযায়ী 82ms হলো Apple Neural Engine-এ চলা লোকাল macOS এজেন্টের নির্মাতার দাবি। এই পেজে এটিকে দাবি হিসেবেই চিহ্নিত করা হয়েছে; নিশ্চিত করতে স্বাধীন পরীক্ষা লাগবে।',
    },
  },
  {
    q: { en: 'Does Gemini 4’s medical result mean AI can replace doctors?', bn: 'Gemini 4-এর মেডিকেল ফলাফল মানে কি এআই ডাক্তারের বিকল্প?' },
    a: {
      en: 'No. The DeepMind report — topping 10 of 12 benchmarks and catching 23 of 30 planted prescription errors — shows strong assistance potential. Real care still needs clinicians, validation and regulation.',
      bn: 'না। DeepMind প্রতিবেদন — ১২টির ১০টিতে শীর্ষে এবং ৩০টি সাজানো প্রেসক্রিপশন ভুলের ২৩টি ধরা — শক্তিশালী সহায়তার সম্ভাবনা দেখায়। প্রকৃত চিকিৎসায় এখনও চিকিৎসক, যাচাই ও নিয়ন্ত্রণ প্রয়োজন।',
    },
  },
  {
    q: { en: 'Why were Meta’s smart glasses halted in the Netherlands?', bn: 'নেদারল্যান্ডসে Meta-র স্মার্ট গ্লাস কেন থামানো হলো?' },
    a: {
      en: 'Per the 25 December report, a Dutch court halted sales over bystander privacy: people recorded by the glasses never gave consent. The ruling is about the Netherlands; other countries may judge differently.',
      bn: '২৫ ডিসেম্বরের প্রতিবেদন অনুযায়ী, পাশে থাকা মানুষের গোপনীয়তার কারণে ডাচ আদালত বিক্রি থামিয়েছে: গ্লাসে রেকর্ড হওয়া মানুষেরা সম্মতি দেননি। রায়টি নেদারল্যান্ডসের জন্য; অন্য দেশ ভিন্নভাবে বিচার করতে পারে।',
    },
  },
];

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [menu, setMenu] = useState(false);
  const [racing, setRacing] = useState(false);
  const [attempts, setAttempts] = useState(1000);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    if (t === 'light' || t === 'dark') setTheme(t);
  }, []);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('arena-theme-v1', next); } catch {}
  };
  const t = (o: L) => o[lang];
  const money = (n: number) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: n < 100 ? 2 : 0 });
  const deepCost = attempts * 0.16;
  const astraCost = attempts * 6.98;
  const shown = useMemo(
    () => (filter === 'all' ? models : models.filter((m) => m.tags.includes(filter))),
    [filter]
  );
  const lanes = [
    { name: 'DeepSeek V4.1 Flash', score: 80, label: '80% · DeepSWE', color: 'linear-gradient(90deg,#2dd4bf,#38bdf8)', cost: '$0.16 / attempt' },
    { name: 'GPT-6.3 Astra', score: 77.8, label: '77.8% · DeepSWE', color: 'linear-gradient(90deg,#f59e0b,#f97316)', cost: '$6.98 / attempt' },
    { name: 'Tencent Hy4.1 flash', score: 74.9, label: '74.9% · OSWorld 2.1', color: 'linear-gradient(90deg,#818cf8,#c084fc)', cost: lang === 'en' ? 'open source · same price' : 'ওপেন সোর্স · একই দাম' },
  ];

  return (
    <>
      <nav>
        <div className="wrap navin">
          <a className="logo" href="#top"><span className="mark">🏟️</span>{lang === 'en' ? 'AI Model Arena' : 'এআই মডেল অ্যারেনা'}</a>
          <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
          <div className={`navlinks ${menu ? 'open' : ''}`}>
            <a href="#race" onClick={() => setMenu(false)}>{t(ui.navRace)}</a>
            <a href="#cost" onClick={() => setMenu(false)}>{t(ui.navCost)}</a>
            <a href="#models" onClick={() => setMenu(false)}>{t(ui.navModels)}</a>
            <a href="#compare" onClick={() => setMenu(false)}>{t(ui.navCompare)}</a>
            <a href="#updates" onClick={() => setMenu(false)}>{t(ui.navUpdates)}</a>
            <a href="#verdict" onClick={() => setMenu(false)}>{t(ui.navVerdict)}</a>
            <a href="#faq" onClick={() => setMenu(false)}>{t(ui.navFaq)}</a>
          </div>
          <div className="toggles">
            <button className="tgl" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label="Language">
              {lang === 'en' ? 'বাংলা' : 'EN'}
            </button>
            <button className="tgl" onClick={toggleTheme} aria-label="Theme">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap">
          <div className="heroGrid">
            <div>
              <p className="eyebrow">{t(ui.eyebrow)}</p>
              <h1>{t(ui.heroA)} <span className="grad">{t(ui.heroB)}</span></h1>
              <p className="sub">{t(ui.heroSub)}</p>
              <div className="heroBtns">
                <a className="btn primary" href="#race">{t(ui.heroBtn1)}</a>
                <a className="btn gold" href="#cost">{t(ui.heroBtn2)}</a>
              </div>
            </div>
            <div className="heroImg">
              <img src={IMG('photo-1461896836934-ffe607ba8211')} alt={lang === 'en' ? 'Athletes sprinting on a running track' : 'দৌড়ের ট্র্যাকে স্প্রিন্ট করা অ্যাথলিট'} />
              <div className="cap">{t(ui.heroCap)}</div>
            </div>
          </div>
          <div className="stats">
            <div className="stat"><b className="teal">80%</b><span>{t(ui.stat1)}</span></div>
            <div className="stat"><b className="gold">77.8%</b><span>{t(ui.stat2)}</span></div>
            <div className="stat"><b className="ind">~44×</b><span>{t(ui.stat3)}</span></div>
            <div className="stat"><b className="rose">1M</b><span>{t(ui.stat4)}</span></div>
          </div>
        </div>
      </header>

      <section id="race">
        <div className="wrap">
          <p className="eyebrow">{t(ui.raceEyebrow)}</p>
          <h2>{t(ui.raceTitle)}</h2>
          <p className="lead">{t(ui.raceLead)}</p>
          <div className="raceCard" style={{ marginTop: 28 }}>
            {lanes.map((lane) => (
              <div className="lane" key={lane.name}>
                <div className="laneHead"><b>{lane.name}</b><span>{lane.label} · {lane.cost}</span></div>
                <div className="track">
                  <div className="fill" style={{ width: racing ? `${lane.score}%` : '0%', background: lane.color }}>
                    <small>{racing ? `${lane.score}%` : ''}</small>
                  </div>
                </div>
              </div>
            ))}
            <div className="raceBtns">
              <button className="btn primary" onClick={() => { setRacing(false); requestAnimationFrame(() => requestAnimationFrame(() => setRacing(true))); }}>
                {t(ui.raceStart)}
              </button>
              <button className="btn" onClick={() => setRacing(false)}>{t(ui.raceReset)}</button>
            </div>
            <p className="note">{t(ui.raceNote)}</p>
          </div>
        </div>
      </section>

      <section id="cost" style={{ background: 'var(--bg2)' }}>
        <div className="wrap">
          <p className="eyebrow">{t(ui.costEyebrow)}</p>
          <h2>{t(ui.costTitle)}</h2>
          <p className="lead">{t(ui.costLead)}</p>
          <div className="calcGrid" style={{ marginTop: 28 }}>
            <div className="panel">
              <p className="eyebrow">{t(ui.attempts)}</p>
              <div className="bigNum">{attempts.toLocaleString('en-US')}</div>
              <input
                type="range" min={10} max={10000} step={10} value={attempts}
                onChange={(e) => setAttempts(Number(e.target.value))}
                aria-label={t(ui.attempts)}
              />
              <p style={{ color: 'var(--muted)', fontSize: '.92rem' }}>{t(ui.tryScale)}</p>
              <div className="presets">
                {[100, 1000, 5000, 10000].map((n) => (
                  <button key={n} className={`preset ${attempts === n ? 'on' : ''}`} onClick={() => setAttempts(n)}>
                    {n.toLocaleString('en-US')}
                  </button>
                ))}
              </div>
              <img
                src={IMG('photo-1554224155-6726b3ff858f')}
                alt={lang === 'en' ? 'Calculator and finance notes on a desk' : 'ডেস্কে ক্যালকুলেটর ও হিসাবের নোট'}
                style={{ borderRadius: 16, marginTop: 22, height: 180, width: '100%', objectFit: 'cover' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
            <div className="panel">
              <div className="costRow">
                <div className="rowHead"><b>DeepSeek V4.1 Flash</b><span>$0.16 {t(ui.perAttempt)} · {money(deepCost)} {t(ui.total)}</span></div>
                <div className="bar"><i style={{ width: `${Math.max(2, (Math.log10(deepCost + 1) / Math.log10(astraCost + 1)) * 100)}%`, background: 'linear-gradient(90deg,#2dd4bf,#38bdf8)' }} /></div>
              </div>
              <div className="costRow">
                <div className="rowHead"><b>GPT-6.3 Astra</b><span>$6.98 {t(ui.perAttempt)} · {money(astraCost)} {t(ui.total)}</span></div>
                <div className="bar"><i style={{ width: '100%', background: 'linear-gradient(90deg,#f59e0b,#f97316)' }} /></div>
              </div>
              <p className="eyebrow" style={{ marginTop: 26 }}>{t(ui.youSave)}</p>
              <div className="bigNum" style={{ color: 'var(--accent)' }}>{money(astraCost - deepCost)}</div>
              <p className="note">{t(ui.saveNote)}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="models">
        <div className="wrap">
          <p className="eyebrow">{t(ui.modelsEyebrow)}</p>
          <h2>{t(ui.modelsTitle)}</h2>
          <p className="lead">{t(ui.modelsLead)}</p>
          <div className="filters">
            {filters.map((f) => (
              <button key={f.id} className={`preset ${filter === f.id ? 'on' : ''}`} onClick={() => setFilter(f.id)}>
                {t(f.label)}
              </button>
            ))}
          </div>
          <div className="grid">
            {shown.map((m) => (
              <article className="card" key={m.name}>
                <img src={m.img} alt={m.name} loading="lazy" />
                <div className="body">
                  <div className="tags">
                    {m.tagLabels.map((tg, i) => (
                      <span key={i} className={`tag ${i === 1 ? 'gold' : ''}`}>{t(tg)}</span>
                    ))}
                  </div>
                  <h3>{m.name}</h3>
                  <p><strong style={{ color: 'var(--text)' }}>{t(m.headline)}</strong></p>
                  <p>{t(m.body)}</p>
                  {m.metrics.map(([k, v], i) => (
                    <div className="metric" key={i}><span>{t(k)}</span><b>{v}</b></div>
                  ))}
                  <p className="src">📰 {t(m.source)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" style={{ background: 'var(--bg2)' }}>
        <div className="wrap">
          <p className="eyebrow">{t(ui.compareEyebrow)}</p>
          <h2>{t(ui.compareTitle)}</h2>
          <p className="lead">{t(ui.compareLead)}</p>
          <div className="tableWrap" style={{ marginTop: 28 }}>
            <table>
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'Measure' : 'পরিমাপ'}</th>
                  <th>DeepSeek V4.1 Flash</th>
                  <th>GPT-6.3 Astra</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{lang === 'en' ? 'DeepSWE coding score' : 'DeepSWE কোডিং স্কোর'}</td>
                  <td><span className="win">80%</span></td><td>77.8%</td>
                </tr>
                <tr>
                  <td>{lang === 'en' ? 'Score gap' : 'স্কোরের ব্যবধান'}</td>
                  <td colSpan={2}>{lang === 'en' ? 'Within the margin — effectively tied, per the evaluation report' : 'মার্জিনের মধ্যে — কার্যত সমান, মূল্যায়ন প্রতিবেদন অনুযায়ী'}</td>
                </tr>
                <tr>
                  <td>{lang === 'en' ? 'Cost per attempt' : 'প্রতি চেষ্টার খরচ'}</td>
                  <td><span className="win">$0.16</span></td><td>$6.98</td>
                </tr>
                <tr>
                  <td>{lang === 'en' ? 'Price ratio' : 'দামের অনুপাত'}</td>
                  <td colSpan={2}>{lang === 'en' ? 'DeepSeek ≈ 1/44 of Astra’s per-attempt price' : 'DeepSeek-এর প্রতি-চেষ্টার দাম Astra-র প্রায় ১/৪৪'}</td>
                </tr>
                <tr>
                  <td>{lang === 'en' ? 'Consistency' : 'ধারাবাহিকতা'}</td>
                  <td>{lang === 'en' ? '—' : '—'}</td>
                  <td><span className="win">{lang === 'en' ? 'Leads, per the evaluation' : 'এগিয়ে, মূল্যায়ন অনুযায়ী'}</span></td>
                </tr>
                <tr>
                  <td>{lang === 'en' ? 'Best for' : 'যার জন্য সেরা'}</td>
                  <td>{lang === 'en' ? 'High-volume attempts, experiments, cost-sensitive pipelines' : 'বেশি পরিমাণ চেষ্টা, পরীক্ষা-নিরীক্ষা, খরচ-সংবেদনশীল পাইপলাইন'}</td>
                  <td>{lang === 'en' ? 'Critical work where predictable success matters most' : 'গুরুত্বপূর্ণ কাজ যেখানে নির্ভরযোগ্য সাফল্য সবচেয়ে জরুরি'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="updates">
        <div className="wrap">
          <p className="eyebrow">{t(ui.updatesEyebrow)}</p>
          <h2>{t(ui.updatesTitle)}</h2>
          <p className="lead">{t(ui.updatesLead)}</p>
          <div className="grid" style={{ marginTop: 30 }}>
            {updates.map((u) => (
              <article className="card" key={u.title.en}>
                <img src={u.img} alt={t(u.title)} loading="lazy" />
                <div className="body">
                  <div className="tags"><span className="tag ind">{t(u.tag)}</span></div>
                  <h3>{t(u.title)}</h3>
                  <p>{t(u.body)}</p>
                  <p className="src">📰 {t(u.source)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="verdict" style={{ background: 'var(--bg2)' }}>
        <div className="wrap">
          <p className="eyebrow">{t(ui.verdictEyebrow)}</p>
          <h2>{t(ui.verdictTitle)}</h2>
          <div className="two" style={{ marginTop: 26 }}>
            <div className="verdict">
              <h3>{lang === 'en' ? '🏆 The arena verdict' : '🏆 অ্যারেনার রায়'}</h3>
              <ul>
                <li>{lang === 'en' ? 'On value, DeepSeek V4.1 Flash wins the day: a tied score at roughly 1/44 of the per-attempt price changes what teams can afford to attempt.' : 'মূল্যের বিচারে আজকের জয় DeepSeek V4.1 Flash-এর: প্রতি চেষ্টায় প্রায় ১/৪৪ দামে সমান স্কোর বদলে দেয় দলগুলো কতটা চেষ্টা করতে পারবে।'}</li>
                <li>{lang === 'en' ? 'On trust, Astra keeps its crown: consistency is what you buy when failure is expensive.' : 'আস্থার বিচারে Astra-র মুকুট অটুট: ব্যর্থতা ব্যয়বহুল হলে ধারাবাহিকতাই কেনা হয়।'}</li>
                <li>{lang === 'en' ? 'On openness, Tencent Hy4.1 flash and Freefall show the open lane getting faster — 1M context and permission-gated agents.' : 'উন্মুক্ততায় Tencent Hy4.1 flash ও Freefall দেখাচ্ছে ওপেন লেন দ্রুত হচ্ছে — ১M কনটেক্সট ও অনুমতি-গেটযুক্ত এজেন্ট।'}</li>
              </ul>
            </div>
            <div className="verdict">
              <h3>{lang === 'en' ? '🧪 What to try first' : '🧪 প্রথমে যা চেষ্টা করবেন'}</h3>
              <ul>
                <li>{lang === 'en' ? 'Developers: route bulk or experimental coding attempts to the cheap lane, and reserve the premium lane for critical, must-succeed work.' : 'ডেভেলপাররা: বেশি পরিমাণ বা পরীক্ষামূলক কোডিং চেষ্টা সস্তা লেনে পাঠান, আর প্রিমিয়াম লেন রাখুন গুরুত্বপূর্ণ, অবশ্যই-সফল কাজের জন্য।'}</li>
                <li>{lang === 'en' ? 'Mac users: look at open-source Freefall and its permission gates before giving any agent control of your machine; note the Intel Mac support deadline of 15 Jan 2027.' : 'Mac ব্যবহারকারীরা: কোনো এজেন্টকে মেশিনের নিয়ন্ত্রণ দেওয়ার আগে ওপেন-সোর্স Freefall ও তার অনুমতির গেট দেখুন; ১৫ জানু. ২০২৭-এর Intel Mac সাপোর্টের সময়সীমা মনে রাখুন।'}</li>
                <li>{lang === 'en' ? 'Everyone: treat creator claims (Skyfall’s 82ms) and benchmark headlines as starting points — verify on your own tasks.' : 'সবাই: নির্মাতার দাবি (Skyfall-এর 82ms) ও বেঞ্চমার্ক শিরোনামকে শুরুর বিন্দু ধরুন — নিজের কাজে যাচাই করুন।'}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="wrap">
          <p className="eyebrow">{t(ui.faqEyebrow)}</p>
          <h2>{t(ui.faqTitle)}</h2>
          <div style={{ marginTop: 26 }}>
            {faqs.map((f) => (
              <details key={f.q.en}>
                <summary>{t(f.q)}</summary>
                <p>{t(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="sources" style={{ background: 'var(--bg2)' }}>
        <div className="wrap">
          <p className="eyebrow">{t(ui.sourcesEyebrow)}</p>
          <h2>{t(ui.sourcesTitle)}</h2>
          <p className="lead">{t(ui.sourcesLead)}</p>
          <div className="sourceList">
            <div className="source">
              <h3>All Advanced AI — AI News, 25 December 2026</h3>
              <p>{lang === 'en'
                ? 'Fireworks AI evaluation (23 Dec): DeepSeek V4.1 Flash 80% vs GPT-6.3 Astra 77.8% on DeepSWE, $0.16 vs $6.98 per attempt, Astra leading consistency. Also: Tencent Hy4.1 flash open-sourced 24 Dec, OpenAI sound generation, Claude Code Projects, Dutch court and Meta glasses, Samsung HBM projection (TrendForce), Intel Mac support ending 15 Jan 2027.'
                : 'Fireworks AI মূল্যায়ন (২৩ ডিসে.): DeepSWE-তে DeepSeek V4.1 Flash ৮০% বনাম GPT-6.3 Astra ৭৭.৮%, প্রতি চেষ্টায় $0.16 বনাম $6.98, ধারাবাহিকতায় Astra এগিয়ে। আরও: ২৪ ডিসে. Tencent Hy4.1 flash ওপেন-সোর্স, OpenAI সাউন্ড জেনারেশন, Claude Code Projects, ডাচ আদালত ও Meta গ্লাস, Samsung HBM প্রক্ষেপণ (TrendForce), ১৫ জানু. ২০২৭-এ Intel Mac সাপোর্ট শেষ।'}</p>
              <p><a href={SRC_A} target="_blank" rel="noreferrer">{SRC_A}</a></p>
            </div>
            <div className="source">
              <h3>The Independent AI — News, 25 December 2026</h3>
              <p>{lang === 'en'
                ? 'Google DeepMind Gemini 4 in Medicine report (10/12 benchmarks topped, variant flagged, 23/30 planted prescription errors caught); Freefall open-source macOS agent passing 42K GitHub stars with permission gates; Skyfall local macOS agent on Apple Neural Engine with a creator-claimed 82ms latency.'
                : 'Google DeepMind-এর Gemini 4 in Medicine প্রতিবেদন (১২টির ১০টিতে শীর্ষে, ভ্যারিয়েন্ট শনাক্ত, ৩০টি সাজানো প্রেসক্রিপশন ভুলের ২৩টি ধরা); অনুমতির গেটসহ Freefall ওপেন-সোর্স macOS এজেন্ট 42K GitHub স্টার ছাড়িয়েছে; Apple Neural Engine-এ Skyfall লোকাল macOS এজেন্ট, নির্মাতার দাবি 82ms ল্যাটেন্সি।'}</p>
              <p><a href={SRC_B} target="_blank" rel="noreferrer">{SRC_B}</a></p>
            </div>
            <div className="source">
              <h3>{lang === 'en' ? 'Photos' : 'ছবি'}</h3>
              <p>{lang === 'en' ? 'Photography via Unsplash (images.unsplash.com), used illustratively; people and products in photos are not the models or companies discussed.' : 'ছবি Unsplash (images.unsplash.com) থেকে, দৃষ্টান্তমূলক ব্যবহার; ছবির মানুষ ও পণ্য আলোচিত মডেল বা কোম্পানি নয়।'}</p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap footGrid">
          <div style={{ maxWidth: 620 }}>
            <p><strong style={{ color: 'var(--text)' }}>{lang === 'en' ? 'AI Model Arena — Race & Cost Lab' : 'এআই মডেল অ্যারেনা — রেস ও খরচের ল্যাব'}</strong></p>
            <p style={{ marginTop: 8 }}>{t(ui.footerNote)}</p>
          </div>
          <div className="footLinks">
            <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">{t(ui.github)}</a>
            <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">{t(ui.linkedin)}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
