import { useId } from 'react';

export default function UseIdDemo() {
  const id = useId();
  return (
    <div>
      <div><strong>useId</strong> generates unique IDs for accessibility.</div>
      <div style={{marginTop: 16}}>
        <label htmlFor={id}>Labelled input:</label>
        <input id={id} placeholder="Accessible input" />
      </div>
    </div>
  );
}