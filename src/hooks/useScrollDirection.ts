import { useCallback, useEffect, useRef, useState } from 'react';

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

// 메인 상단 헤더 전용: 스크롤을 올려도 헤더가 바로 튀어나오지 않고, 좌측 상단 반투명 버튼을 눌렀을 때만 내려오도록 제어
export function useHeaderScrollControl(threshold = 80) {
  const [isPastThreshold, setIsPastThreshold] = useState(false);
  const [showRevealButton, setShowRevealButton] = useState(false);
  const [headerRevealed, setHeaderRevealed] = useState(false);
  const lastYRef = useRef(0);
  const headerRevealedRef = useRef(false);
  headerRevealedRef.current = headerRevealed;

  useEffect(() => {
    lastYRef.current = window.scrollY;
    setIsPastThreshold(window.scrollY >= threshold);

    const onScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastYRef.current;

      if (currentY < threshold) {
        setIsPastThreshold(false);
        setShowRevealButton(false);
        setHeaderRevealed(false);
        lastYRef.current = currentY;
        return;
      }

      setIsPastThreshold(true);

      if (diff > 10) {
        // 아래로 스크롤 시 헤더와 반투명 버튼 모두 숨김
        setHeaderRevealed(false);
        setShowRevealButton(false);
        lastYRef.current = currentY;
      } else if (diff < -10) {
        // 위로 스크롤 시 헤더는 자동으로 열지 않고 좌측 상단 반투명 버튼만 표시
        if (!headerRevealedRef.current) {
          setShowRevealButton(true);
        }
        lastYRef.current = currentY;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  const revealHeader = useCallback(() => {
    setHeaderRevealed(true);
    setShowRevealButton(false);
  }, []);

  const hideHeader = useCallback(() => {
    setHeaderRevealed(false);
  }, []);

  return {
    headerVisible: !isPastThreshold || headerRevealed,
    isManuallyRevealed: isPastThreshold && headerRevealed,
    showRevealButton: isPastThreshold && !headerRevealed && showRevealButton,
    revealHeader,
    hideHeader,
  };
}
