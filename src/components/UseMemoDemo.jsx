import { useState, useMemo } from 'react';

function expensiveCalc(n) {
  let result = 0;
  for (let i = 0; i < 1e6; i++) {
    result += n * Math.random();
  }
  return result;
}

export default function UseMemoDemo() {
  const [num, setNum] = useState(1);
  const memoized = useMemo(() => expensiveCalc(num), [num]);
  return (
    <div>
      <div><strong>useMemo</strong> memoizes expensive calculations.</div>
      <div style={{marginTop: 16}}>
        <input type="number" value={num} onChange={e => setNum(Number(e.target.value))} />
        <div>Expensive result: {memoized.toFixed(2)}</div>
      </div>
    </div>
  );
}