import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Tabs, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * TabsDemo - Interactive tabs component demo using ClearCo UI
 *
 * @param {Object} props - Props for the tabs
 * @param {string} props.defaultValue - Default active tab
 */
function TabsDemo(props) {
  const [activeTab, setActiveTab] = useState(props.defaultValue || 'tab1');

  const tabsData = [
    { value: 'tab1', label: 'Profile', content: 'This is the Profile tab content. View and edit your profile information here.' },
    { value: 'tab2', label: 'Settings', content: 'This is the Settings tab content. Configure your application settings.' },
    { value: 'tab3', label: 'Messages', content: 'This is the Messages tab content. View your recent messages and notifications.' },
  ];

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Tabs defaultValue={activeTab} onChange={setActiveTab}>
            <Tabs.List>
              {tabsData.map((tab) => (
                <Tabs.Tab key={tab.value} value={tab.value}>
                  {tab.label}
                </Tabs.Tab>
              ))}
            </Tabs.List>

            {tabsData.map((tab) => (
              <Tabs.Panel key={tab.value} value={tab.value}>
                <div style={{ padding: '1rem' }}>
                  <p>{tab.content}</p>
                </div>
              </Tabs.Panel>
            ))}
          </Tabs>
        </div>
        <div className="demo-props">
          <details open>
            <summary style={{ cursor: 'pointer', fontWeight: 600, marginBottom: '0.5rem' }}>
              Props
            </summary>
            <pre
              className="demo-code"
              style={{
                background: '#f5f5f5',
                padding: '1rem',
                borderRadius: '4px',
                overflowX: 'auto',
                fontSize: '0.875rem'
              }}
            >
              {JSON.stringify({
                activeTab,
                totalTabs: tabsData.length,
              }, null, 2)}
            </pre>
          </details>
        </div>
      </div>
    </ThemeProvider>
  );
}

/**
 * Hydrate function - Called by the componentDemo shortcode
 * @param {HTMLElement} element - DOM element to hydrate
 * @param {Object} props - Component props
 */
export function hydrateTabs(element, props) {
  const root = createRoot(element);
  root.render(<TabsDemo {...props} />);
}

// Default export for convenience
export default hydrateTabs;
