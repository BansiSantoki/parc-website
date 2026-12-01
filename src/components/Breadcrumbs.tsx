import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#123C78]/70 font-medium">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-[#087CC1] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-[#087CC1]/50" />
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} className="hover:text-[#087CC1] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#123C78] font-semibold">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
