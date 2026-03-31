import ClientHome from './ClientHome';
import { ChefHat, Zap, Heart, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950 to-slate-950" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-medium text-sm border border-emerald-500/20">
              <Sparkles className="w-4 h-4" />
              <span>Powered by Gemini 2.0 & Imagen 3</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white">
              What's in your fridge? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Let AI cook for you.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Enter your available ingredients, dietary preferences, and time. Our Michelin-star AI will generate a perfect, mouth-watering recipe tailored just for you.
            </p>
          </div>
        </div>
      </section>

      <div id="generator" className="container mx-auto px-4 py-12 relative z-20 -mt-16">
         <div className="max-w-3xl mx-auto bg-slate-900/80 backdrop-blur-xl border border-slate-800 shadow-2xl rounded-2xl p-6 md:p-10">
            <ClientHome />
         </div>
      </div>

      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Why Choose ChefAI?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Zap, title: 'Lightning Fast', desc: 'Get customized recipes in seconds.' },
              { icon: Heart, title: 'Health Focused', desc: 'Macros and nutrition matched to your diet.' },
              { icon: ChefHat, title: 'Chef Quality', desc: 'Gourmet instructions for home cooks.' }
            ].map((feature, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500/50 transition-colors">
                <feature.icon className="w-10 h-10 text-emerald-400 mb-6" />
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
