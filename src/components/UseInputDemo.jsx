import { useState } from 'react';

function useInput(initial = '') {
  const [value, setValue] = useState(initial);
  const onChange = e => setValue(e.target.value);
  return { value, onChange };
}

export default function UseInputDemo() {
  const input = useInput();
  return (
    <div>
      <div><strong>useInput</strong> is a custom hook for input state management.</div>
      <div style={{marginTop: 16}}>
        <input {...input} placeholder="Type here..." />
        <div>Value: {input.value}</div>
      </div>
    </div>
  );
}