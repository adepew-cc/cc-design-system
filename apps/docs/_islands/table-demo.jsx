import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DataGrid, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * TableDemo - Interactive table/data grid component demo using ClearCo UI
 *
 * @param {Object} props - Props for the table
 * @param {string} props.themeMode - Theme mode (light, dark)
 * @param {boolean} props.pagination - Whether to show pagination
 */
function TableDemo(props) {
  const {
    themeMode = 'light',
    pagination = true,
  } = props;

  const columnDefs = [
    { field: 'name', headerName: 'Name', sortable: true, filter: true },
    { field: 'email', headerName: 'Email', sortable: true, filter: true },
    { field: 'role', headerName: 'Role', sortable: true, filter: true },
    { field: 'status', headerName: 'Status', sortable: true, filter: true },
  ];

  const rowData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Developer', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Designer', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Manager', status: 'Active' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Developer', status: 'Inactive' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Designer', status: 'Active' },
  ];

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <div style={{ height: '400px', width: '100%' }}>
            <DataGrid
              columnDefs={columnDefs}
              rowData={rowData}
              themeMode={themeMode}
              pagination={pagination === 'true' || pagination === true}
              paginationPageSize={10}
              getRowId={(params) => params.data.id}
            />
          </div>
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
                themeMode,
                pagination,
                rows: rowData.length,
                columns: columnDefs.length,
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
export function hydrateTable(element, props) {
  const root = createRoot(element);
  root.render(<TableDemo {...props} />);
}

// Default export for convenience
export default hydrateTable;
