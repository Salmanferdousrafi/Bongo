'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import {
  Home,
  Search,
  Bell,
  MessageCircle,
  Bookmark,
  User,
  Settings,
  Sparkles,
  TrendingUp,
  Users,
  Briefcase,
  ShoppingBag,
} from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Search, label: 'Explore', href: '/explore' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: MessageCircle, label: 'Messages', href: '/messages' },
  { icon: Bookmark, label: 'Bookmarks', href: '/bookmarks' },
  { icon: TrendingUp, label: 'Trending', href: '/trending' },
  { icon: Users, label: 'Communities', href: '/communities' },
  { icon: Briefcase, label: 'Jobs', href: '/jobs' },
  { icon: ShoppingBag, label: 'Marketplace', href: '/marketplace' },
  { icon: Sparkles, label: 'Bongo AI', href: '/ai' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuthStore();

  return (
    <div className="flex flex-col h-full">
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-bongo-green/10 text-bongo-green font-semibold'
                  : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-bongo-green' : 'group-hover:text-foreground'}`} />
              <span className="text-sm">{item.label}</span>
              {item.label === 'Notifications' && (
                <span className="ml-auto bg-bongo-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  3
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Mini Profile */}
      {user && (
        <Link
          href={`/profile/${user.username}`}
          className="mt-auto flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bongo-green to-bongo-red flex items-center justify-center text-white font-bold text-sm">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              user.name[0]
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">@{user.username}</p>
          </div>
          <Settings className="w-4 h-4 text-muted-foreground" />
        </Link>
      )}
    </div>
  );
}
