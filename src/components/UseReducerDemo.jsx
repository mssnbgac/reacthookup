import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'inc': return { count: state.count + 1 };
    case 'dec': return { count: state.count - 1 };
    default: return state;
  }
}

export default function UseReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <div><strong>useReducer</strong> manages state with a reducer function.</div>
      <div style={{marginTop: 16}}>
        <button onClick={() => dispatch({ type: 'dec' })}>-</button>
        <span style={{margin: '0 1rem'}}>{state.count}</span>
        <button onClick={() => dispatch({ type: 'inc' })}>+</button>
      </div>
    </div>
  );
}