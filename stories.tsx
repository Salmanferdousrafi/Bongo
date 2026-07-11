'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';

const mockStories = [
  { id: '1', name: 'Your Story', avatar: '', isUser: true, hasStory: false },
  { id: '2', name: 'Rahim', avatar: '', hasStory: true, viewed: false },
  { id: '3', name: 'Fatima', avatar: '', hasStory: true, viewed: true },
  { id: '4', name: 'Tech BD', avatar: '', hasStory: true, viewed: false },
  { id: '5', name: 'Nadia', avatar: '', hasStory: true, viewed: false },
  { id: '6', name: 'Cricket', avatar: '', hasStory: true, viewed: true },
  { id: '7', name: 'Startups', avatar: '', hasStory: true, viewed: false },
  { id: '8', name: 'AI Daily', avatar: '', hasStory: true, viewed: false },
];

export function Stories() {
  const { user } = useAuthStore();
  const [stories] = useState(mockStories);

  return (
    <div className="bg-card border border-border rounded-2xl p-4 mb-4">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-1">
        {stories.map((story) => (
          <button
            key={story.id}
            className="flex flex-col items-center gap-2 shrink-0 group"
          >
            <div
              className={`w-16 h-16 rounded-full p-[2px] ${
                story.hasStory
                  ? story.viewed
                    ? 'bg-muted'
                    : 'bg-gradient-to-br from-bongo-green to-bongo-red'
                  : 'bg-border'
              }`}
            >
              <div className="w-full h-full rounded-full bg-card p-[2px]">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-bongo-green to-bongo-red flex items-center justify-center text-white font-bold text-sm">
                  {story.isUser ? (
                    <Plus className="w-6 h-6" />
                  ) : (
                    story.name[0]
                  )}
                </div>
              </div>
            </div>
            <span className="text-xs font-medium truncate max-w-[64px]">
              {story.isUser ? 'Your Story' : story.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
