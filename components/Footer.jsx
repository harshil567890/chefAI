export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 lg:py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tight mb-4 block">
              ChefAI
            </span>
            <p className="text-sm text-slate-400 max-w-sm">
              Your personal AI sous-chef. Turn everyday ingredients into extraordinary culinary experiences with the power of Google Gemini.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase flex mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">Features</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} ChefAI. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <p className="text-sm text-slate-500 flex items-center">
              Made with <span className="text-rose-500 mx-1">♥</span> using Next.js & Gemini
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
