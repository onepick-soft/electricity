import { useEffect, useRef, useState } from 'react';

// 아래로 스크롤할 때는 상단 고정 메뉴를 숨기고(true), 위로 스크롤하거나 최상단일 때 다시 표시(false)
export function useScrollHide(threshold = 80): boolean {
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastYRef.current;

      if (currentY < threshold) {
        setHidden(false);
        lastYRef.current = currentY;
        return;
      }

      if (diff > 10) {
        setHidden(true);
        lastYRef.current = currentY;
      } else if (diff < -10) {
        setHidden(false);
        lastYRef.current = currentY;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return hidden;
}
