import { useState } from 'react';

export default function UseStateDemo() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');
  return (
    <div>
      <div><strong>useState</strong> lets you add state to function components.</div>
      <div style={{marginTop: 16}}>
        <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
      </div>
      <div style={{marginTop: 16}}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type here..." />
        <div>Input: {input}</div>
      </div>
    </div>
  );
}