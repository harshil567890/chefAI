'use client';

import { SessionProvider } from 'next-auth/react';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayoutClient({ children }) {
  return (
    <Provider store={store}>
      <SessionProvider>
        <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50 font-sans">
          <Navbar />
          <main className="flex-grow pt-16">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster position="bottom-right" reverseOrder={false} />
      </SessionProvider>
    </Provider>
  );
}
