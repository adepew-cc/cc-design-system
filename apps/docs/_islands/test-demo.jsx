import React from 'react';
import { createRoot } from 'react-dom/client';

// Simple test component with no external dependencies
function TestDemo(props) {
  return (
    <div style={{ padding: '20px', border: '2px solid blue' }}>
      <h2>Test Component</h2>
      <p>If you can see this, the bundling works!</p>
      <p>Props: {JSON.stringify(props)}</p>
    </div>
  );
}

export function hydrateTest(element, props) {
  console.log('hydrateTest called with:', element, props);
  const root = createRoot(element);
  root.render(<TestDemo {...props} />);
}

export default hydrateTest;
