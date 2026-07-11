'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { Feed } from '@/components/feed/feed';
import { Sidebar } from '@/components/layout/sidebar';
import { RightSidebar } from '@/components/layout/right-sidebar';
import { CreatePost } from '@/components/post/create-post';
import { Stories } from '@/components/stories/stories';

export default function HomePage() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="max-w-[1260px] mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_320px] gap-6">
        {/* Left Sidebar - Navigation */}
        <aside className="hidden lg:block sticky top-20 h-[calc(100vh-5rem)]">
          <Sidebar />
        </aside>

        {/* Main Feed */}
        <div className="min-w-0">
          {/* Stories */}
          <Stories />

          {/* Create Post */}
          {isAuthenticated && <CreatePost />}

          {/* Feed */}
          <Feed />
        </div>

        {/* Right Sidebar - Trending, Suggestions */}
        <aside className="hidden lg:block sticky top-20 h-[calc(100vh-5rem)]">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
}
