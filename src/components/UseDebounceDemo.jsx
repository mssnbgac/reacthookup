import { useState, useEffect } from 'react';

function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
}

export default function UseDebounceDemo() {
  const [input, setInput] = useState('');
  const debounced = useDebounce(input, 1000);
  return (
    <div>
      <div><strong>useDebounce</strong> is a custom hook for debouncing input values.</div>
      <div style={{marginTop: 16}}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type to debounce..." />
        <div>Debounced: {debounced}</div>
      </div>
    </div>
  );
}