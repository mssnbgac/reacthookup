import { useState } from 'react';

function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn(o => !o);
  return [on, toggle];
}

export default function UseToggleDemo() {
  const [on, toggle] = useToggle();
  return (
    <div>
      <div><strong>useToggle</strong> is a custom hook for toggling boolean state.</div>
      <div style={{marginTop: 16}}>
        <button onClick={toggle}>{on ? 'ON' : 'OFF'}</button>
      </div>
    </div>
  );
}