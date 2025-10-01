import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale/ko';

export function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-white border-b border-toss-border px-8 py-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-toss-blue rounded-full flex items-center justify-center text-white font-bold text-xl">
            T
          </div>
          <h1 className="text-2xl font-bold text-toss-dark">토스 플레이스</h1>
        </div>
        
        <div className="text-right">
          <p className="text-lg font-semibold text-toss-text-primary">
            {format(currentTime, 'HH:mm:ss')}
          </p>
          <p className="text-sm text-toss-text-secondary">
            {format(currentTime, 'yyyy년 M월 d일 (eee)', { locale: ko })}
          </p>
        </div>
      </div>
    </header>
  );
}

