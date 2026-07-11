'use client';

import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { useFeed } from '@/hooks/use-feed';
import { PostCard } from '@/components/post/post-card';
import { Loader2 } from 'lucide-react';

export function Feed() {
  const { ref, inView } = useInView({ threshold: 0 });
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useFeed();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-bongo-green" />
      </div>
    );
  }

  const posts = data?.pages.flatMap((page) => page.posts || []) || [];

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {/* Load More Trigger */}
      <div ref={ref} className="py-8 flex items-center justify-center">
        {isFetchingNextPage && <Loader2 className="w-6 h-6 animate-spin text-bongo-green" />}
        {!hasNextPage && posts.length > 0 && (
          <p className="text-sm text-muted-foreground">You are all caught up!</p>
        )}
      </div>
    </div>
  );
}
