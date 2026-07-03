import React from 'react';
import { Home, Compass } from 'lucide-react';

interface NotFoundProps {
  onNavigateHome: () => void;
}

const NotFound: React.FC<NotFoundProps> = ({ onNavigateHome }) => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[var(--color-cream-bg)] p-4">
      <div className="bg-[var(--color-card-white)] rounded-2xl shadow-xl p-8 max-w-md w-full text-center border border-[var(--color-border-light)]">
        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Compass className="w-10 h-10 text-[var(--color-gold-primary)]" />
        </div>
        <h1 className="text-3xl font-bold text-[var(--color-text-heading)] mb-2 font-serif">404</h1>
        <h2 className="text-xl font-semibold text-[var(--color-text-heading)] mb-4">Path Not Found</h2>
        <p className="text-[var(--color-text-body)] mb-8">
          The knowledge you seek is not on this path. Let us guide you back to the sanctuary of learning.
        </p>
        <button
          onClick={onNavigateHome}
          className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-[var(--color-gold-primary)] text-white rounded-lg hover:bg-[var(--color-gold-hover)] transition-colors font-medium"
        >
          <Home className="w-5 h-5" />
          Return to Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
