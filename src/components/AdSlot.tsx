import React, { useEffect, useRef, useState } from 'react';

type AdSlotVariant = 'leaderboard-728x90' | 'sidebar-300x250' | 'native-in-content' | 'mobile-sticky-320x50';

interface AdSlotProps {
  variant: AdSlotVariant;
  className?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ variant, className = '' }) => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [filled, setFilled] = useState(false);
  const isSidebar = variant === 'sidebar-300x250';

  useEffect(() => {
    if (!isSidebar) return;
    const check = () => {
      try {
        if (frameRef.current?.contentDocument?.querySelector('img, a, iframe, ins, video, canvas, object, embed')) {
          setFilled(true);
          return true;
        }
      } catch { /* keep polling */ }
      return false;
    };
    const timer = window.setInterval(() => { if (check()) window.clearInterval(timer); }, 500);
    const stop = window.setTimeout(() => window.clearInterval(timer), 30000);
    return () => { window.clearInterval(timer); window.clearTimeout(stop); };
  }, [isSidebar]);

  if (!isSidebar) return null;
  return (
    <aside aria-label="Advertisement slot 300 by 250" className={`no-print flex flex-col items-center justify-center max-w-full overflow-hidden my-6 ${className}`} style={filled ? undefined : { height: 0, margin: 0, padding: 0, opacity: 0, pointerEvents: 'none' }}>
      <span className="text-[11px] font-medium tracking-wide text-slate-400 mb-1.5 select-none">Advertisement</span>
      <iframe ref={frameRef} title="Advertisement" width={300} height={250} style={{ border: 0, overflow: 'hidden', maxWidth: '100%' }} scrolling="no" srcDoc={`<script type="text/javascript">atOptions = {'key' : '29619ffae0b8eec1d1392d5cf7c7ff0f', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {}};</script><script type="text/javascript" src="//bauval.org/22/29619ffae0b8eec1d1392d5cf7c7ff0f"></script>`} />
    </aside>
  );
};
