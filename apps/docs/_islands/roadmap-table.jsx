import { useState, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { Icon } from './components/Icon';

/**
 * Interactive Roadmap Table Island
 * Enhanced filtering, sorting, and column management
 */
function RoadmapTable({ components, categories }) {
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    priority: '',
    search: ''
  });
  const [sortConfig, setSortConfig] = useState({
    column: 'priority',
    direction: 'asc'
  });
  const [visibleColumns, setVisibleColumns] = useState({
    category: true,
    status: true,
    completeness: true,
    priority: true,
    documentation: true,
    mantine: true
  });

  // Filter components
  const filteredComponents = useMemo(() => {
    return components.filter(component => {
      const matchesStatus = !filters.status ||
        component.status?.implementation === filters.status;

      const matchesCategory = !filters.category ||
        component.category === filters.category;

      const matchesPriority = !filters.priority ||
        component.priority === filters.priority;

      const matchesSearch = !filters.search ||
        component.name.toLowerCase().includes(filters.search.toLowerCase());

      return matchesStatus && matchesCategory && matchesPriority && matchesSearch;
    });
  }, [components, filters]);

  // Sort components
  const sortedComponents = useMemo(() => {
    const sorted = [...filteredComponents];

    sorted.sort((a, b) => {
      let aVal, bVal;

      switch (sortConfig.column) {
        case 'name':
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
          break;
        case 'category':
          aVal = a.category;
          bVal = b.category;
          break;
        case 'status':
          aVal = a.status?.implementation || '';
          bVal = b.status?.implementation || '';
          break;
        case 'completeness':
          aVal = a.completeness?.overall || 0;
          bVal = b.completeness?.overall || 0;
          break;
        case 'priority':
          const priorityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
          aVal = priorityOrder[a.priority] ?? 4;
          bVal = priorityOrder[b.priority] ?? 4;
          break;
        default:
          return 0;
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      } else {
        const comparison = String(aVal).localeCompare(String(bVal));
        return sortConfig.direction === 'asc' ? comparison : -comparison;
      }
    });

    return sorted;
  }, [filteredComponents, sortConfig]);

  const handleSort = (column) => {
    setSortConfig(prev => ({
      column,
      direction: prev.column === column && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const toggleColumn = (column) => {
    setVisibleColumns(prev => ({ ...prev, [column]: !prev[column] }));
  };

  const resetFilters = () => {
    setFilters({ status: '', category: '', priority: '', search: '' });
  };

  const getProgressClass = (percentage) => {
    if (percentage >= 80) return 'progress-high';
    if (percentage >= 50) return 'progress-medium';
    return 'progress-low';
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? (
      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Icon name={category.icon} size={16} stroke={2} ariaLabel={`${category.name} icon`} />
        {category.name}
      </span>
    ) : categoryId;
  };

  return (
    <div className="roadmap-table-island">
      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-group">
          <label htmlFor="statusFilter">Status:</label>
          <select
            id="statusFilter"
            className="filter-select"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">All</option>
            <option value="Complete">Complete</option>
            <option value="Partial">Partial</option>
            <option value="Minimal">Minimal</option>
            <option value="Not Started">Not Started</option>
            <option value="Deprecated">Deprecated</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="categoryFilter">Category:</label>
          <select
            id="categoryFilter"
            className="filter-select"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            <option value="">All</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="priorityFilter">Priority:</label>
          <select
            id="priorityFilter"
            className="filter-select"
            value={filters.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
          >
            <option value="">All</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="searchFilter">Search:</label>
          <input
            type="text"
            id="searchFilter"
            className="filter-input"
            placeholder="Component name..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
        </div>

        <button onClick={resetFilters} className="reset-button">
          Reset Filters
        </button>
      </div>

      {/* Column Visibility Controls */}
      <div className="column-controls">
        <span>Show/Hide Columns:</span>
        {Object.keys(visibleColumns).map(col => (
          <label key={col} className="column-toggle">
            <input
              type="checkbox"
              checked={visibleColumns[col]}
              onChange={() => toggleColumn(col)}
            />
            {col.charAt(0).toUpperCase() + col.slice(1)}
          </label>
        ))}
      </div>

      {/* Results Count */}
      <div className="results-info">
        Showing {sortedComponents.length} of {components.length} components
      </div>

      {/* Table */}
      <div className="roadmap-table-container">
        <table className="roadmap-table">
          <thead>
            <tr>
              <th className="sortable" onClick={() => handleSort('name')}>
                Component
                {sortConfig.column === 'name' && (
                  <span className="sort-indicator active">
                    {sortConfig.direction === 'asc' ? '▲' : '▼'}
                  </span>
                )}
              </th>
              {visibleColumns.category && (
                <th className="sortable" onClick={() => handleSort('category')}>
                  Category
                  {sortConfig.column === 'category' && (
                    <span className="sort-indicator active">
                      {sortConfig.direction === 'asc' ? '▲' : '▼'}
                    </span>
                  )}
                </th>
              )}
              {visibleColumns.status && (
                <th className="sortable" onClick={() => handleSort('status')}>
                  Status
                  {sortConfig.column === 'status' && (
                    <span className="sort-indicator active">
                      {sortConfig.direction === 'asc' ? '▲' : '▼'}
                    </span>
                  )}
                </th>
              )}
              {visibleColumns.completeness && (
                <th className="sortable" onClick={() => handleSort('completeness')}>
                  Completeness
                  {sortConfig.column === 'completeness' && (
                    <span className="sort-indicator active">
                      {sortConfig.direction === 'asc' ? '▲' : '▼'}
                    </span>
                  )}
                </th>
              )}
              {visibleColumns.priority && (
                <th className="sortable" onClick={() => handleSort('priority')}>
                  Priority
                  {sortConfig.column === 'priority' && (
                    <span className="sort-indicator active">
                      {sortConfig.direction === 'asc' ? '▲' : '▼'}
                    </span>
                  )}
                </th>
              )}
              {visibleColumns.documentation && <th>Documentation</th>}
              {visibleColumns.mantine && <th>Mantine Ref</th>}
            </tr>
          </thead>
          <tbody>
            {sortedComponents.map(component => (
              <tr key={component.id} className="component-row">
                <td className="component-name">
                  <strong>{component.name}</strong>
                  {component.features?.customAdditions?.length > 0 && (
                    <span className="badge-custom" title="Has custom additions">Custom</span>
                  )}
                </td>
                {visibleColumns.category && (
                  <td className="component-category">
                    <span className="category-badge">{getCategoryName(component.category)}</span>
                  </td>
                )}
                {visibleColumns.status && (
                  <td className="component-status">
                    <span className={`status-badge status-${(component.status?.implementation || '').toLowerCase().replace(' ', '-')}`}>
                      {component.status?.implementation}
                    </span>
                  </td>
                )}
                {visibleColumns.completeness && (
                  <td className="component-completeness">
                    <div className="progress-bar">
                      <div
                        className={`progress-fill ${getProgressClass(component.completeness?.overall || 0)}`}
                        style={{ width: `${component.completeness?.overall || 0}%` }}
                      ></div>
                      <span className="progress-text">{component.completeness?.overall || 0}%</span>
                    </div>
                  </td>
                )}
                {visibleColumns.priority && (
                  <td className="component-priority">
                    <span className={`priority-badge priority-${(component.priority || '').toLowerCase()}`}>
                      {component.priority}
                    </span>
                  </td>
                )}
                {visibleColumns.documentation && (
                  <td className="component-docs">
                    {component.documentation?.exists ? (
                      <a href={`/${component.documentation.path}`} className="doc-link">View Docs</a>
                    ) : (
                      <span className="text-muted">No docs</span>
                    )}
                  </td>
                )}
                {visibleColumns.mantine && (
                  <td className="component-mantine">
                    {component.mantineReference ? (
                      <a href={component.mantineReference.url} target="_blank" rel="noopener" className="mantine-link">
                        Mantine ↗
                      </a>
                    ) : (
                      <span className="text-muted">N/A</span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedComponents.length === 0 && (
        <div className="no-results">
          No components match the current filters.
        </div>
      )}
    </div>
  );
}

// Hydration function for dynamic island loading
export function hydrateRoadmapTable(container, props) {
  const { components = [], categories = [] } = props;
  const root = createRoot(container);
  root.render(<RoadmapTable components={components} categories={categories} />);
}

// Default export for compatibility
export default hydrateRoadmapTable;
