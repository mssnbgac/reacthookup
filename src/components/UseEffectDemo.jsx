import { useState, useEffect } from 'react';

export default function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <div><strong>useEffect</strong> runs side effects after rendering.</div>
      <div style={{marginTop: 16}}>Timer: {seconds}s</div>
    </div>
  );
}