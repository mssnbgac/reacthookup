import { createContext, useContext } from 'react';

const DemoContext = createContext('Hello from context!');

function Child() {
  const value = useContext(DemoContext);
  return <div>Context value: {value}</div>;
}

export default function UseContextDemo() {
  return (
    <div>
      <div><strong>useContext</strong> lets you share values without prop drilling.</div>
      <div style={{marginTop: 16}}>
        <DemoContext.Provider value="Shared context value!">
          <Child />
        </DemoContext.Provider>
      </div>
    </div>
  );
}