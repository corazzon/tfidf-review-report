import React, { useState, useMemo, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { 
  ChevronLeft, 
  ChevronRight, 
  Layout, 
  Target, 
  TrendingUp, 
  Zap, 
  Box, 
  Award, 
  MessageSquare, 
  BarChart3,
  PieChart as PieChartIcon,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Search
} from 'lucide-react';
import { PRODUCT_DATA, ProductAnalysis } from './data';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'motion/react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const COLORS = ['#818cf8', '#34d399', '#fbbf24', '#f87171', '#c084fc', '#38bdf8'];

const AuroraBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0a]">
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/30 blur-[120px] animate-pulse" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-600/20 blur-[150px] animate-pulse delay-700" />
    <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-emerald-600/20 blur-[100px] animate-pulse delay-1000" />
    <div className="absolute bottom-[20%] left-[10%] w-[30%] h-[30%] rounded-full bg-rose-600/20 blur-[80px] animate-pulse delay-500" />
  </div>
);

const GlassWrapper = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5 }}
    className={cn(
      "w-full h-full bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-12 flex flex-col overflow-hidden relative shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]",
      className
    )}
  >
    {children}
  </motion.div>
);

const GlassButton = ({ onClick, children, disabled, className, variant = 'primary' }: any) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={cn(
      "px-6 py-3 font-semibold rounded-2xl transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed border",
      variant === 'primary' 
        ? "bg-white/10 hover:bg-white/20 border-white/20 text-white shadow-lg" 
        : "bg-transparent hover:bg-white/5 border-white/10 text-white/70",
      className
    )}
  >
    {children}
  </button>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, 20));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 0));

  const renderSlide = () => {
    switch (currentPage) {
      case 0: // Title
        return (
          <GlassWrapper className="justify-center items-center text-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                2026 BUSINESS STRATEGY REPORT
              </div>
              <h1 className="text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-purple-200 leading-[1.1]">
                TF-IDF 기반<br />소비자 인사이트
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
              <p className="text-2xl text-white/60 font-light tracking-wide">
                DATA-DRIVEN BUSINESS ANALYSIS & STRATEGY
              </p>
            </motion.div>
            <div className="absolute bottom-12 flex items-center gap-6 text-white/40">
              <span className="text-sm font-medium tracking-widest uppercase">Presented by Data Intelligence Team</span>
            </div>
          </GlassWrapper>
        );

      case 1: // Executive Summary
        return (
          <GlassWrapper>
            <SlideHeader index="01" title="Executive Summary" />
            <div className="grid grid-cols-2 gap-12 flex-1">
              <div className="space-y-6">
                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <h3 className="text-xl font-bold text-emerald-400 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5" /> 분석 목적
                  </h3>
                  <p className="text-white/80 leading-relaxed text-lg">
                    TF-IDF 알고리즘을 활용하여 제품별 핵심 키워드를 추출하고, 이를 기반으로 실질적인 비즈니스 성장 동력을 발굴함.
                  </p>
                </div>
                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <h3 className="text-xl font-bold text-indigo-400 mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5" /> 핵심 발견
                  </h3>
                  <p className="text-white/80 leading-relaxed text-lg">
                    배송 속도, 가성비, 기능적 차별성(노캔, 톤업)이 전 카테고리에서 구매 결정의 핵심 요인으로 작용함.
                  </p>
                </div>
              </div>
              <div className="p-8 rounded-3xl bg-indigo-500/10 border border-indigo-500/20">
                <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-indigo-400" /> 주요 성과 지표
                </h3>
                <div className="space-y-8">
                  {[
                    { label: "데이터 신뢰도", value: "98.5%", color: "text-emerald-400" },
                    { label: "키워드 추출량", value: "12,400+", color: "text-indigo-400" },
                    { label: "분석 카테고리", value: "4개 품목", color: "text-purple-400" }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-end border-b border-white/10 pb-4">
                      <span className="text-white/60 font-medium">{item.label}</span>
                      <span className={cn("text-4xl font-bold", item.color)}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassWrapper>
        );

      case 2: // Methodology
        return (
          <GlassWrapper>
            <SlideHeader index="02" title="Methodology" />
            <div className="flex-1 flex flex-col justify-center">
              <div className="grid grid-cols-3 gap-8">
                {[
                  { title: "Term Frequency", desc: "특정 단어가 문서 내에서 얼마나 자주 등장하는지 측정", icon: <BarChart3 className="w-8 h-8" />, color: "from-rose-500/20 to-rose-500/5" },
                  { title: "Inverse Document Frequency", desc: "흔한 단어를 제외하고 특정 문서에서만 중요한 단어 선별", icon: <Search className="w-8 h-8" />, color: "from-emerald-500/20 to-emerald-500/5" },
                  { title: "TF-IDF Score", desc: "두 지표를 결합하여 키워드의 최종 비즈니스 가치 산출", icon: <Zap className="w-8 h-8" />, color: "from-indigo-500/20 to-indigo-500/5" }
                ].map((item, i) => (
                  <div key={i} className={cn("p-10 rounded-[32px] border border-white/10 bg-gradient-to-b flex flex-col items-center text-center group hover:scale-105 transition-transform", item.color)}>
                    <div className="p-4 rounded-2xl bg-white/10 mb-6 text-white group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-white/50 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassWrapper>
        );

      case 3: // Market Context
        return (
          <GlassWrapper>
            <SlideHeader index="03" title="Market Context" />
            <div className="grid grid-cols-3 gap-8 flex-1">
              <div className="col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10">
                <h3 className="text-xl font-bold text-white/80 mb-8">2026 이커머스 트렌드 성장 곡선</h3>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { name: '21', value: 400 },
                      { name: '22', value: 600 },
                      { name: '23', value: 800 },
                      { name: '24', value: 1200 },
                      { name: '25', value: 1800 },
                      { name: '26', value: 2400 },
                    ]}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                      <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#818cf8" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { title: "초개인화", desc: "데이터 기반 맞춤형 추천", color: "bg-purple-500/20 border-purple-500/30" },
                  { title: "가치 소비", desc: "제품의 본질적 가치 중시", color: "bg-blue-500/20 border-blue-500/30" },
                  { title: "물류 혁명", desc: "즉시 배송 수요의 폭증", color: "bg-rose-500/20 border-rose-500/30" }
                ].map((item, i) => (
                  <div key={i} className={cn("p-6 rounded-2xl border", item.color)}>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-white/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassWrapper>
        );

      // Product 1: Omega 3 (Slides 4-7)
      case 4: return <ProductIntroSlide product={PRODUCT_DATA[0]} index="04" gradient="from-emerald-500/40 to-indigo-500/40" />;
      case 5: return <KeywordTableSlide product={PRODUCT_DATA[0]} index="05" />;
      case 6: return <VisualDataSlide product={PRODUCT_DATA[0]} index="06" />;
      case 7: return <InsightSlide product={PRODUCT_DATA[0]} index="07" />;

      // Product 2: Wipes (Slides 8-11)
      case 8: return <ProductIntroSlide product={PRODUCT_DATA[1]} index="08" gradient="from-purple-500/40 to-rose-500/40" />;
      case 9: return <KeywordTableSlide product={PRODUCT_DATA[1]} index="09" />;
      case 10: return <VisualDataSlide product={PRODUCT_DATA[1]} index="10" />;
      case 11: return <InsightSlide product={PRODUCT_DATA[1]} index="11" />;

      // Product 3: Sunscreen (Slides 12-15)
      case 12: return <ProductIntroSlide product={PRODUCT_DATA[2]} index="12" gradient="from-amber-500/40 to-orange-500/40" />;
      case 13: return <KeywordTableSlide product={PRODUCT_DATA[2]} index="13" />;
      case 14: return <VisualDataSlide product={PRODUCT_DATA[2]} index="14" />;
      case 15: return <InsightSlide product={PRODUCT_DATA[2]} index="15" />;

      // Product 4: AirPods (Slides 16-19)
      case 16: return <ProductIntroSlide product={PRODUCT_DATA[3]} index="16" gradient="from-blue-500/40 to-cyan-500/40" />;
      case 17: return <KeywordTableSlide product={PRODUCT_DATA[3]} index="17" />;
      case 18: return <VisualDataSlide product={PRODUCT_DATA[3]} index="18" />;
      case 19: return <InsightSlide product={PRODUCT_DATA[3]} index="19" />;
      
      case 20: // Thank You
        return (
          <GlassWrapper className="justify-center items-center text-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-12"
            >
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-emerald-300 text-lg font-medium mb-4">
                <CheckCircle2 className="w-6 h-6" />
                PRESENTATION COMPLETE
              </div>
              <h1 className="text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-purple-200 leading-tight">
                경청해 주셔서<br />감사합니다
              </h1>
              <div className="h-1.5 w-48 bg-gradient-to-r from-emerald-500 to-indigo-500 mx-auto rounded-full" />
              <div className="flex flex-col items-center gap-4">
                <p className="text-2xl text-white/60 font-light tracking-wide italic">
                  "Data is the new oil, but intelligence is the engine."
                </p>
                <div className="mt-8 flex items-center gap-4 text-white/40">
                  <div className="flex items-center gap-2">
                    <Box className="w-4 h-4" />
                    <span>2026 Strategy</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  <div className="flex items-center gap-2">
                    <Layout className="w-4 h-4" />
                    <span>Final Report</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </GlassWrapper>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 overflow-hidden">
      <AuroraBackground />
      
      <div className="w-full max-w-6xl aspect-[16/9] relative z-10">
        <AnimatePresence mode="wait">
          <div key={currentPage} className="w-full h-full">
            {renderSlide()}
          </div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="mt-12 flex items-center gap-8 relative z-10">
        <GlassButton onClick={prevPage} disabled={currentPage === 0} variant="secondary">
          <ChevronLeft className="w-6 h-6" />
        </GlassButton>
        
        <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
          {Array.from({ length: 21 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                currentPage === i ? "bg-indigo-400 w-6" : "bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>

        <GlassButton onClick={nextPage} disabled={currentPage === 19}>
          <ChevronRight className="w-6 h-6" />
        </GlassButton>
      </div>

      <div className="mt-6 text-white/30 text-sm font-medium tracking-widest uppercase">
        Slide {currentPage + 1} of 21
      </div>
    </div>
  );
}

const SlideHeader = ({ index, title }: { index: string; title: string }) => (
  <div className="flex items-center gap-6 mb-12">
    <span className="text-2xl font-bold text-indigo-400/50 font-mono">{index}</span>
    <h2 className="text-5xl font-bold tracking-tight text-white">{title}</h2>
    <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
  </div>
);

const ProductIntroSlide = ({ product, index, gradient }: { product: ProductAnalysis; index: string; gradient: string }) => (
  <GlassWrapper className="justify-center">
    <div className="flex-1 flex flex-col justify-center relative">
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="space-y-6"
      >
        <span className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-sm font-mono tracking-widest">SECTION {index}</span>
        <h2 className="text-9xl font-black tracking-tighter text-white leading-none">
          {product.name}
        </h2>
        <div className={cn("h-2 w-48 rounded-full bg-gradient-to-r", gradient)} />
        <p className="text-2xl text-white/50 max-w-2xl font-light leading-relaxed">
          해당 카테고리 내 TF-IDF 분석을 통한 소비자 인식 및 시장 경쟁력 진단 보고서
        </p>
      </motion.div>
      <div className={cn("absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[100px] opacity-30", gradient)} />
    </div>
  </GlassWrapper>
);

const KeywordTableSlide = ({ product, index }: { product: ProductAnalysis; index: string }) => (
  <GlassWrapper>
    <SlideHeader index={index} title={`${product.name} 핵심 키워드`} />
    <div className="flex-1 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-white/5">
            <th className="p-6 text-white/40 font-mono text-sm uppercase tracking-widest">Rank</th>
            <th className="p-6 text-white/40 font-mono text-sm uppercase tracking-widest">Keyword</th>
            <th className="p-6 text-white/40 font-mono text-sm uppercase tracking-widest text-right">TF-IDF Score</th>
          </tr>
        </thead>
        <tbody>
          {product.keywords.slice(0, 8).map((k, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
              <td className="p-6 text-2xl font-bold text-white/30 group-hover:text-indigo-400 transition-colors">{i + 1}</td>
              <td className="p-6 text-xl font-semibold text-white/80">{k.word}</td>
              <td className="p-6 text-xl font-bold text-right text-indigo-300">{k.score.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </GlassWrapper>
);

const VisualDataSlide = ({ product, index }: { product: ProductAnalysis; index: string }) => (
  <GlassWrapper>
    <SlideHeader index={index} title={`${product.name} 데이터 시각화`} />
    <div className="grid grid-cols-2 gap-8 flex-1">
      <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col">
        <h3 className="text-xl font-bold text-white/60 mb-8 flex items-center gap-2">
          <PieChartIcon className="w-5 h-5" /> 카테고리 비중
        </h3>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={product.categories}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={8}
                dataKey="value"
              >
                {product.categories.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col">
        <h3 className="text-xl font-bold text-white/60 mb-8 flex items-center gap-2">
          <Award className="w-5 h-5" /> 속성 만족도
        </h3>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={product.radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} />
              <Radar
                name={product.name}
                dataKey="A"
                stroke="#818cf8"
                strokeWidth={3}
                fill="#818cf8"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </GlassWrapper>
);

const InsightSlide = ({ product, index }: { product: ProductAnalysis; index: string }) => (
  <GlassWrapper>
    <SlideHeader index={index} title={`${product.name} 비즈니스 인사이트`} />
    <div className="flex-1 flex flex-col gap-8">
      <div className="p-10 rounded-[40px] bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/20 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-2xl bg-indigo-500/30 text-white">
              <Lightbulb className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold text-white">Strategic Analysis</h3>
          </div>
          <p className="text-2xl text-white/80 leading-relaxed font-light whitespace-pre-wrap">
            {product.insights}
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-[100px] -mr-32 -mt-32" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        {[
          { title: "Action Plan A", desc: "마케팅 소구점 강화 및 타겟팅 최적화", icon: <Zap className="w-6 h-6" /> },
          { title: "Action Plan B", desc: "물류 프로세스 혁신 및 배송 속도 단축", icon: <TrendingUp className="w-6 h-6" /> }
        ].map((item, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-6 group hover:bg-white/10 transition-colors">
            <div className="p-3 rounded-xl bg-white/5 text-indigo-400 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <div>
              <h4 className="font-bold text-white">{item.title}</h4>
              <p className="text-sm text-white/40">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </GlassWrapper>
);
