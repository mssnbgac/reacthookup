import { useRef, useEffect, useState } from 'react';

function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

export default function UsePreviousDemo() {
  const [input, setInput] = useState('');
  const prev = usePrevious(input);
  return (
    <div>
      <div><strong>usePrevious</strong> is a custom hook for tracking previous values.</div>
      <div style={{marginTop: 16}}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type here..." />
        <div>Previous: {prev ?? '(none)'} | Current: {input}</div>
      </div>
    </div>
  );
}