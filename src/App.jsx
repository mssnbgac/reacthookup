

import { useState, useRef, useEffect } from 'react';
import './App.css';
import UseStateDemo from './components/UseStateDemo';
import UseEffectDemo from './components/UseEffectDemo';
import UseRefDemo from './components/UseRefDemo';
import UseIdDemo from './components/UseIdDemo';
import UseMemoDemo from './components/UseMemoDemo';
import UseCallbackDemo from './components/UseCallbackDemo';
import UseContextDemo from './components/UseContextDemo';
import UseReducerDemo from './components/UseReducerDemo';
import UseToggleDemo from './components/UseToggleDemo';
import UseInputDemo from './components/UseInputDemo';
import UseDebounceDemo from './components/UseDebounceDemo';
import UsePreviousDemo from './components/UsePreviousDemo';

const HOOKS = [
  {
    day: 'Day 1 (Core)',
    hooks: [
      { key: 'useState', label: 'useState' },
      { key: 'useEffect', label: 'useEffect' },
      { key: 'useRef', label: 'useRef' },
      { key: 'useId', label: 'useId' },
    ],
  },
  {
    day: 'Day 2 (Structure + Performance)',
    hooks: [
      { key: 'useMemo', label: 'useMemo' },
      { key: 'useCallback', label: 'useCallback' },
      { key: 'useContext', label: 'useContext' },
      { key: 'useReducer', label: 'useReducer' },
    ],
  },
  {
    day: 'Day 3 (Advanced + Custom)',
    hooks: [
      { key: 'useToggle', label: 'useToggle' },
      { key: 'useInput', label: 'useInput' },
      { key: 'useDebounce', label: 'useDebounce' },
      { key: 'usePrevious', label: 'usePrevious' },
    ],
  },
];

function App() {

  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(HOOKS[0].hooks[0].key);
  const [focusedIdx, setFocusedIdx] = useState(0);
  const sidebarRef = useRef();

  // Flatten filtered hooks for keyboard navigation
  const filteredHooks = HOOKS.map(day => ({
    ...day,
    hooks: day.hooks.filter(hook =>
      hook.label.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(day => day.hooks.length > 0);
  const flatHooks = filteredHooks.flatMap(day => day.hooks);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) return;
      if (flatHooks.length === 0) return;
      if (e.key === 'ArrowDown') {
        setFocusedIdx(idx => (idx + 1) % flatHooks.length);
        e.preventDefault();
      } else if (e.key === 'ArrowUp') {
        setFocusedIdx(idx => (idx - 1 + flatHooks.length) % flatHooks.length);
        e.preventDefault();
      } else if (e.key === 'Enter') {
        setSelected(flatHooks[focusedIdx].key);
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [flatHooks, focusedIdx]);

  // Reset focus index on search change
  useEffect(() => {
    setFocusedIdx(0);
  }, [search]);

  return (
    <div className="lab-root">
      <header className="lab-header">
        <h1>React Hooks Interactive Lab</h1>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search hooks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="lab-search"
            aria-label="Search hooks"
            autoComplete="off"
          />
          {search && (
            <button
              className="lab-clear-btn"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              style={{
                position: 'absolute',
                right: 8,
                background: 'none',
                border: 'none',
                color: '#888',
                fontSize: 18,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              ×
            </button>
          )}
        </div>
      </header>
      <div className="lab-body">
        <aside className="lab-sidebar" ref={sidebarRef}>
          {filteredHooks.map(day => (
            <div key={day.day} className="lab-day-group">
              <div className="lab-day-title">{day.day}</div>
              {day.hooks.map((hook, idx) => {
                // Find the flat index for keyboard navigation
                const flatIdx = flatHooks.findIndex(h => h.key === hook.key);
                // Highlight search match
                const label = search
                  ? highlightMatch(hook.label, search)
                  : hook.label;
                return (
                  <button
                    key={hook.key}
                    className={`lab-hook-btn${selected === hook.key ? ' selected' : ''}${focusedIdx === flatIdx ? ' focused' : ''}`}
                    onClick={() => setSelected(hook.key)}
                    tabIndex={0}
                    style={focusedIdx === flatIdx ? { outline: '2px solid #c9ada7', zIndex: 1 } : {}}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          ))}
        </aside>
        <main className="lab-main-panel">
          <h2>{selected}</h2>
          <div className="lab-demo-area">
            {selected === 'useState' && <UseStateDemo />}
            {selected === 'useEffect' && <UseEffectDemo />}
            {selected === 'useRef' && <UseRefDemo />}
            {selected === 'useId' && <UseIdDemo />}
            {selected === 'useMemo' && <UseMemoDemo />}
            {selected === 'useCallback' && <UseCallbackDemo />}
            {selected === 'useContext' && <UseContextDemo />}
            {selected === 'useReducer' && <UseReducerDemo />}
            {selected === 'useToggle' && <UseToggleDemo />}
            {selected === 'useInput' && <UseInputDemo />}
            {selected === 'useDebounce' && <UseDebounceDemo />}
            {selected === 'usePrevious' && <UsePreviousDemo />}
          </div>
        </main>
      </div>
      <footer className="lab-footer">
        &copy; {new Date().getFullYear()} React Hooks Interactive Lab &mdash; Built with Vite + React
      </footer>

    </div>
  );
}

export default App;
