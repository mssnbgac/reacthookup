import { useState, useCallback } from 'react';

const Child = ({ onClick }) => {
  return <button onClick={onClick}>Child Button</button>;
};

export default function UseCallbackDemo() {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => setCount(c => c + 1), []);
  return (
    <div>
      <div><strong>useCallback</strong> memoizes callback functions.</div>
      <div style={{marginTop: 16}}>
        <Child onClick={handleClick} />
        <div>Clicked: {count} times</div>
      </div>
    </div>
  );
}