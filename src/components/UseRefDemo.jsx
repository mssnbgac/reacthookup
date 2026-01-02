import { useRef, useState } from 'react';

export default function UseRefDemo() {
  const inputRef = useRef();
  const [value, setValue] = useState('');
  const [prev, setPrev] = useState('');
  return (
    <div>
      <div><strong>useRef</strong> gives you a mutable ref you can persist across renders.</div>
      <div style={{marginTop: 16}}>
        <input ref={inputRef} value={value} onChange={e => {
          setPrev(value);
          setValue(e.target.value);
        }} placeholder="Focus me!" />
        <button onClick={() => inputRef.current && inputRef.current.focus()}>Focus Input</button>
      </div>
      <div style={{marginTop: 16}}>Previous value: {prev}</div>
    </div>
  );
}