'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth-store';
import { useLogout } from '@/hooks/use-auth';
import {
  Search,
  Bell,
  MessageCircle,
  Menu,
  X,
  Home,
  User,
  Settings,
  LogOut,
  Sparkles,
} from 'lucide-react';

export function Navbar() {
  const { user, isAuthenticated } = useAuthStore();
  const logout = useLogout();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-[1260px] mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-bongo-green flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="font-bold text-xl hidden sm:block">Bongo</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search people, posts, hashtags..."
              className="w-full bg-secondary rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-bongo-green/50 transition-all"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <button className="p-2 hover:bg-secondary rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-bongo-red rounded-full" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-full transition-colors relative">
                <MessageCircle className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-full transition-colors">
                <Sparkles className="w-5 h-5 text-bongo-green" />
              </button>
              <div className="relative group">
                <button className="w-8 h-8 rounded-full bg-gradient-to-br from-bongo-green to-bongo-red overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white text-xs font-bold flex items-center justify-center h-full">
                      {user?.name?.[0] || 'U'}
                    </span>
                  )}
                </button>
                {/* Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-56 bg-card border border-border rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-right">
                  <div className="p-3 border-b border-border">
                    <p className="font-semibold text-sm">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">@{user?.username}</p>
                  </div>
                  <div className="p-2">
                    <Link
                      href={`/profile/${user?.username}`}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary text-sm transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary text-sm transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                    <button
                      onClick={() => logout.mutate()}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/10 text-sm text-destructive transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium hover:bg-secondary rounded-full transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-sm font-medium bg-bongo-green hover:bg-bongo-green-light rounded-full transition-colors"
              >
                Sign up
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 hover:bg-secondary rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-card p-4 space-y-2 animate-fade-in">
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary">
            <Home className="w-5 h-5" />
            Home
          </Link>
          <Link href="/explore" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary">
            <Search className="w-5 h-5" />
            Explore
          </Link>
          <Link href="/messages" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary">
            <MessageCircle className="w-5 h-5" />
            Messages
          </Link>
          <Link href="/notifications" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary">
            <Bell className="w-5 h-5" />
            Notifications
          </Link>
        </div>
      )}
    </nav>
  );
}
