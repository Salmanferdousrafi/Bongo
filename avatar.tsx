import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-xl',
};

export const Avatar: React.FC<AvatarProps> = ({ src, alt, name = '', size = 'md', className = '' }) => {
  const initial = name ? name[0].toUpperCase() : '?';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full bg-gradient-to-br from-bongo-green to-bongo-red text-white font-bold ${sizes[size]} ${className}`}
    >
      {src ? (
        <img src={src} alt={alt || name} className="w-full h-full rounded-full object-cover" />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
};
