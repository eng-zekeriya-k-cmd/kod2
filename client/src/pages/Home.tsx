import { useState, useMemo } from "react";
import { Language, translations } from "@/lib/translations";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { FlaskConical, Settings, Activity, Info, Globe2, Target } from "lucide-react";

export default function Home() {
  const [lang, setLang] = useState<Language>('English');
  const t = translations[lang];
  const isRTL = lang === 'العربية';

  // State for elements
  const [elements, setElements] = useState({
    c: 0.2,
    mn: 1.0,
    si: 0.3,
    cr: 0.5,
    ni: 0.1,
    mo: 0.2,
    v: 0.05,
    n: 0.005,
  });

  // Mock Prediction Logic (to simulate the GradientBoostingRegressor output)
  // Base strength 250 + weighted sums
  const predictedYield = useMemo(() => {
    const { c, mn, si, cr, ni, mo, v, n } = elements;
    return 250 + (c * 200) + (mn * 80) + (si * 50) + (cr * 30) + (ni * 10) + (mo * 150) + (v * 500) + (n * 8000);
  }, [elements]);

  // Mock Feature Importance
  const featureImportance = useMemo(() => {
    return [
      { name: 'C', value: 0.25, full: t.carbon },
      { name: 'Mn', value: 0.18, full: t.manganese },
      { name: 'Cr', value: 0.15, full: t.chromium },
      { name: 'Mo', value: 0.12, full: t.molybdenum },
      { name: 'V', value: 0.10, full: t.vanadium },
      { name: 'Si', value: 0.08, full: t.silicon },
      { name: 'Ni', value: 0.07, full: t.nickel },
      { name: 'N', value: 0.05, full: t.nitrogen },
    ].sort((a, b) => a.value - b.value);
  }, [t]);

  const updateElement = (key: keyof typeof elements, val: number) => {
    setElements(prev => ({ ...prev, [key]: val }));
  };

  const inputConfig = [
    { key: 'c', label: t.carbon, min: 0, max: 1.0, step: 0.01 },
    { key: 'mn', label: t.manganese, min: 0, max: 2.0, step: 0.01 },
    { key: 'si', label: t.silicon, min: 0, max: 1.0, step: 0.01 },
    { key: 'cr', label: t.chromium, min: 0, max: 5.0, step: 0.01 },
    { key: 'ni', label: t.nickel, min: 0, max: 5.0, step: 0.01 },
    { key: 'mo', label: t.molybdenum, min: 0, max: 1.0, step: 0.01 },
    { key: 'v', label: t.vanadium, min: 0, max: 0.2, step: 0.001 },
    { key: 'n', label: t.nitrogen, min: 0, max: 0.02, step: 0.0001 },
  ] as const;

  return (
    <div className={`min-h-screen bg-zinc-950 text-slate-300 font-sans selection:bg-blue-500/30 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Top Navigation Bar */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 text-blue-400">
            <FlaskConical className="h-6 w-6" />
            <h1 className="text-xl font-bold text-slate-100 tracking-tight">{t.title}</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-slate-400" />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as Language)}
              className="bg-zinc-800 border border-zinc-700 text-sm rounded-md px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-slate-300"
            >
              <option value="English">English</option>
              <option value="العربية">العربية</option>
              <option value="Türkçe">Türkçe</option>
            </select>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-slate-400 text-lg leading-relaxed">{t.desc}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar - Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="bg-zinc-900/80 border-zinc-800 shadow-xl">
              <CardHeader className="border-b border-zinc-800/50 pb-4">
                <CardTitle className="flex items-center gap-2 text-slate-200 text-lg">
                  <Settings className="h-5 w-5 text-blue-400" />
                  {t.sidebar_header}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {inputConfig.map((config) => (
                  <div key={config.key} className="space-y-3 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <label className="text-slate-300 group-hover:text-blue-300 transition-colors">{config.label}</label>
                      <span className="font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 shadow-inner">
                        {elements[config.key].toFixed(config.key === 'n' ? 4 : config.key === 'v' ? 3 : 2)}
                      </span>
                    </div>
                    <Slider 
                      value={[elements[config.key]]} 
                      min={config.min} 
                      max={config.max} 
                      step={config.step}
                      onValueChange={(val) => updateElement(config.key, val[0])}
                      className="cursor-pointer"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Results */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Prediction Result Card */}
            <Card className="bg-gradient-to-br from-blue-950/40 to-zinc-900/80 border-blue-900/30 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none mix-blend-screen" />
              <CardContent className="p-8 sm:p-12 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="space-y-2 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 text-blue-400 font-medium mb-2">
                      <Target className="h-5 w-5" />
                      {t.prediction_res}
                    </div>
                    <div className="flex items-baseline justify-center md:justify-start gap-3">
                      <span className="text-6xl md:text-7xl font-bold font-mono tracking-tighter text-slate-100 drop-shadow-sm">
                        {predictedYield.toFixed(2)}
                      </span>
                      <span className="text-xl text-slate-400 font-medium">{t.mpa}</span>
                    </div>
                  </div>
                  
                  <div className="h-32 w-32 rounded-full border-4 border-zinc-800/80 flex items-center justify-center relative bg-zinc-900 shadow-inner">
                    <Activity className="h-12 w-12 text-blue-500 animate-pulse" />
                    <svg className="absolute inset-0 h-full w-full -rotate-90">
                      <circle 
                        cx="64" cy="64" r="60" 
                        stroke="currentColor" 
                        strokeWidth="4" 
                        fill="transparent" 
                        className="text-blue-500/20"
                      />
                      <circle 
                        cx="64" cy="64" r="60" 
                        stroke="currentColor" 
                        strokeWidth="4" 
                        fill="transparent" 
                        strokeDasharray={2 * Math.PI * 60}
                        strokeDashoffset={2 * Math.PI * 60 * (1 - (Math.min(predictedYield, 1000) / 1000))}
                        className="text-blue-500 transition-all duration-1000 ease-out"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Selected Alloy */}
              <Card className="bg-zinc-900/80 border-zinc-800 shadow-xl">
                <CardHeader className="border-b border-zinc-800/50">
                  <CardTitle className="flex items-center gap-2 text-slate-200 text-lg">
                    <FlaskConical className="h-5 w-5 text-purple-400" />
                    {t.selected_alloy}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {Object.entries(elements).map(([key, val]) => (
                      <div key={key} className="bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/50 flex flex-col items-center justify-center gap-1 hover:border-blue-500/30 hover:bg-zinc-800 transition-colors">
                        <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{key}</span>
                        <span className="font-mono text-slate-200">{val}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Feature Importance Chart */}
              <Card className="bg-zinc-900/80 border-zinc-800 shadow-xl">
                <CardHeader className="border-b border-zinc-800/50">
                  <CardTitle className="flex items-center gap-2 text-slate-200 text-lg">
                    <Activity className="h-5 w-5 text-emerald-400" />
                    {t.importance}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={featureImportance} layout="vertical" margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} width={30} />
                        <RechartsTooltip 
                          cursor={{fill: 'rgba(255,255,255,0.05)'}}
                          contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', color: '#f1f5f9' }}
                          formatter={(value: number) => [value.toFixed(2), 'Impact']}
                        />
                        <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={12} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Note */}
            <div className="bg-blue-950/30 border border-blue-900/50 rounded-lg p-4 flex gap-3 text-blue-200/80 text-sm items-start shadow-inner">
              <Info className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
              <p>{t.note}</p>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}