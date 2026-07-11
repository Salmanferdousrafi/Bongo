'use client';

import { useState, useRef } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { useCreatePost } from '@/hooks/use-feed';
import { Image, Video, Smile, Sparkles, X, Loader2 } from 'lucide-react';

export function CreatePost() {
  const { user } = useAuthStore();
  const createPost = useCreatePost();
  const [content, setContent] = useState('');
  const [media, setMedia] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async () => {
    if (!content.trim() && media.length === 0) return;
    await createPost.mutateAsync({ content, media });
    setContent('');
    setMedia([]);
    setIsExpanded(false);
  };

  const handleMediaSelect = () => {
    // Simulate media upload
    const mockMedia = ['https://images.bongo.app/placeholder-1.jpg'];
    setMedia((prev) => [...prev, ...mockMedia]);
  };

  if (!user) return null;

  return (
    <div className="bg-card border border-border rounded-2xl p-4 mb-4">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bongo-green to-bongo-red flex items-center justify-center text-white font-bold text-sm shrink-0">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
          ) : (
            user.name[0]
          )}
        </div>
        <div className="flex-1">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="What's happening?"
            className="w-full bg-transparent resize-none outline-none text-sm min-h-[40px] placeholder:text-muted-foreground"
            rows={isExpanded ? 3 : 1}
          />

          {/* Media Preview */}
          {media.length > 0 && (
            <div className="flex gap-2 mt-2 flex-wrap">
              {media.map((url, index) => (
                <div key={index} className="relative">
                  <img src={url} alt="" className="w-20 h-20 rounded-lg object-cover" />
                  <button
                    onClick={() => setMedia((prev) => prev.filter((_, i) => i !== index))}
                    className="absolute -top-2 -right-2 w-5 h-5 bg-card border border-border rounded-full flex items-center justify-center"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {isExpanded && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
              <div className="flex items-center gap-1">
                <button
                  onClick={handleMediaSelect}
                  className="p-2 text-bongo-green hover:bg-bongo-green/10 rounded-full transition-colors"
                  title="Add image"
                >
                  <Image className="w-5 h-5" />
                </button>
                <button className="p-2 text-bongo-green hover:bg-bongo-green/10 rounded-full transition-colors" title="Add video">
                  <Video className="w-5 h-5" />
                </button>
                <button className="p-2 text-bongo-green hover:bg-bongo-green/10 rounded-full transition-colors" title="Emoji">
                  <Smile className="w-5 h-5" />
                </button>
                <button className="p-2 text-bongo-green hover:bg-bongo-green/10 rounded-full transition-colors" title="AI Assist">
                  <Sparkles className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs ${content.length > 500 ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {content.length}/500
                </span>
                <button
                  onClick={handleSubmit}
                  disabled={(!content.trim() && media.length === 0) || createPost.isPending}
                  className="px-4 py-2 bg-bongo-green hover:bg-bongo-green-light disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-full transition-colors flex items-center gap-2"
                >
                  {createPost.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
