'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Post } from '@bongo/shared-types';
import { useAuthStore } from '@/store/auth-store';
import { useLikePost, useDeletePost } from '@/hooks/use-feed';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Verified,
  Trash2,
  Flag,
  Copy,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = useAuthStore();
  const likeMutation = useLikePost();
  const deleteMutation = useDeletePost();
  const [showMenu, setShowMenu] = useState(false);
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likeCount, setLikeCount] = useState(post.likeCount || 0);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
    likeMutation.mutate({ postId: post.id, liked: isLiked });
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this post?')) {
      deleteMutation.mutate(post.id);
    }
  };

  const isOwner = user?.id === post.author.id;

  return (
    <article className="bg-card border border-border rounded-2xl p-4 hover:border-bongo-green/20 transition-colors animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <Link href={`/profile/${post.author.username}`} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bongo-green to-bongo-red flex items-center justify-center text-white font-bold text-sm">
            {post.author.avatar ? (
              <img src={post.author.avatar} alt={post.author.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              post.author.name[0]
            )}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm">{post.author.name}</span>
              {post.author.verified && <Verified className="w-4 h-4 text-bongo-green fill-bongo-green" />}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>@{post.author.username}</span>
              <span>·</span>
              <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
            </div>
          </div>
        </Link>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-secondary rounded-full transition-colors"
          >
            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-xl shadow-2xl z-10 py-1 animate-fade-in">
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary transition-colors">
                <Bookmark className="w-4 h-4" />
                Save post
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary transition-colors">
                <Copy className="w-4 h-4" />
                Copy link
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary transition-colors">
                <Flag className="w-4 h-4" />
                Report
              </button>
              {isOwner && (
                <button
                  onClick={handleDelete}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="mb-3">
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>
        {post.hashtags && post.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {post.hashtags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="text-bongo-green text-sm hover:underline"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Media */}
      {post.media && post.media.length > 0 && (
        <div className={`mb-3 rounded-xl overflow-hidden grid gap-1 ${
          post.media.length === 1 ? 'grid-cols-1' :
          post.media.length === 2 ? 'grid-cols-2' :
          post.media.length === 3 ? 'grid-cols-2' :
          'grid-cols-2'
        }`}>
          {post.media.map((url, index) => (
            <div key={index} className={`relative ${post.media.length === 3 && index === 0 ? 'row-span-2' : ''}`}>
              <img
                src={url}
                alt="Post media"
                className="w-full h-full object-cover max-h-[400px]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-6">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 text-sm transition-colors ${
              isLiked ? 'text-bongo-red' : 'text-muted-foreground hover:text-bongo-red'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-bongo-red' : ''}`} />
            <span>{likeCount}</span>
          </button>
          <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-bongo-green transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span>{post.commentCount || 0}</span>
          </button>
          <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-bongo-green transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
        <button className="text-muted-foreground hover:text-bongo-green transition-colors">
          <Bookmark className="w-5 h-5" />
        </button>
      </div>
    </article>
  );
}
