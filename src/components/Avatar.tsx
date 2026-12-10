import { useState } from 'react';

// GitHub serves the current profile photo at this address, so changing it
// there changes it here. The number is the id of the lucasdcampos account.
const GITHUB_AVATAR = 'https://avatars.githubusercontent.com/u/74553272?s=400';
const FALLBACK = '/avatar-fallback.jpg';

export default function Avatar({ className = '' }: { className?: string }) {
  const [src, setSrc] = useState(GITHUB_AVATAR);

  return (
    <img
      src={src}
      onError={() => setSrc(FALLBACK)}
      alt="Lucas Campos"
      width={400}
      height={400}
      className={className}
    />
  );
}
