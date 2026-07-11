'use client';

import Link from 'next/link';
import { TrendingUp, Search, Verified } from 'lucide-react';

const trendingTopics = [
  { category: 'Technology', topic: '#AIRevolution', posts: '24.5K' },
  { category: 'Sports', topic: '#BangladeshCricket', posts: '18.2K' },
  { category: 'Politics', topic: '#DigitalBangladesh', posts: '12.8K' },
  { category: 'Entertainment', topic: '#NewMovieRelease', posts: '9.4K' },
  { category: 'Business', topic: '#StartupBD', posts: '7.1K' },
];

const suggestedUsers = [
  { name: 'TechCrunch BD', username: 'techcrunchbd', verified: true, avatar: '' },
  { name: 'Bangladesh Cricket', username: 'bcbd', verified: true, avatar: '' },
  { name: 'AI Daily', username: 'aidaily', verified: false, avatar: '' },
];

export function RightSidebar() {
  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="bg-card rounded-2xl p-4 border border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search Bongo"
            className="w-full bg-secondary rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-bongo-green/50 transition-all"
          />
        </div>
      </div>

      {/* Trending */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-bongo-green" />
            Trending in Bangladesh
          </h2>
        </div>
        <div className="divide-y divide-border">
          {trendingTopics.map((item, index) => (
            <Link
              key={index}
              href={`/search?q=${encodeURIComponent(item.topic)}`}
              className="block p-4 hover:bg-secondary/50 transition-colors"
            >
              <p className="text-xs text-muted-foreground">{item.category} · Trending</p>
              <p className="font-semibold text-sm mt-0.5">{item.topic}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.posts} posts</p>
            </Link>
          ))}
        </div>
        <Link href="/trending" className="block p-4 text-bongo-green text-sm font-medium hover:bg-secondary/50 transition-colors">
          Show more
        </Link>
      </div>

      {/* Who to follow */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h2 className="font-bold text-lg">Who to follow</h2>
        </div>
        <div className="divide-y divide-border">
          {suggestedUsers.map((user, index) => (
            <div key={index} className="p-4 flex items-center gap-3 hover:bg-secondary/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bongo-green to-bongo-red flex items-center justify-center text-white font-bold text-sm">
                {user.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <p className="font-semibold text-sm truncate">{user.name}</p>
                  {user.verified && <Verified className="w-4 h-4 text-bongo-green fill-bongo-green" />}
                </div>
                <p className="text-xs text-muted-foreground truncate">@{user.username}</p>
              </div>
              <button className="px-3 py-1.5 bg-foreground text-background text-xs font-semibold rounded-full hover:opacity-90 transition-opacity">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 px-4 text-xs text-muted-foreground">
        <Link href="/about" className="hover:underline">About</Link>
        <Link href="/privacy" className="hover:underline">Privacy</Link>
        <Link href="/terms" className="hover:underline">Terms</Link>
        <Link href="/help" className="hover:underline">Help</Link>
        <span>© 2026 Bongo Technologies</span>
      </div>
    </div>
  );
}
