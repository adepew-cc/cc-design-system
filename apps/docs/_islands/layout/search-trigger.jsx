import { Icon } from '../components/Icon';

/**
 * SearchTrigger Component
 * Button to open the search modal, with keyboard shortcut hint
 */
export function SearchTrigger({ onClick }) {
  const isMac = typeof window !== 'undefined' &&
    /Mac|iPhone|iPad|iPod/.test(navigator.platform);
  const shortcut = isMac ? '⌘K' : 'Ctrl+K';

  return (
    <button
      onClick={onClick}
      className="search-trigger"
      aria-label="Search documentation"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--mantine-spacing-xs)',
        padding: '6px 12px',
        border: '1px solid var(--mantine-color-default-border)',
        borderRadius: 'var(--mantine-radius-sm)',
        backgroundColor: 'var(--mantine-color-body)',
        color: 'var(--mantine-color-text)',
        cursor: 'pointer',
        fontSize: 'var(--mantine-font-size-sm)',
        fontFamily: 'var(--mantine-font-family)',
        transition: 'all 0.15s ease',
        minWidth: '200px'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--mantine-color-gray-0)';
        e.currentTarget.style.borderColor = 'var(--mantine-color-blue-6)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--mantine-color-body)';
        e.currentTarget.style.borderColor = 'var(--mantine-color-default-border)';
      }}
    >
      <Icon name="Search" size={16} stroke={2} />
      <span style={{
        flex: 1,
        textAlign: 'left',
        color: 'var(--mantine-color-gray-6)'
      }}>
        Search...
      </span>
      <kbd style={{
        padding: '2px 6px',
        backgroundColor: 'var(--mantine-color-gray-1)',
        border: '1px solid var(--mantine-color-gray-4)',
        borderRadius: '3px',
        fontSize: '0.85em',
        fontFamily: 'monospace',
        color: 'var(--mantine-color-gray-7)'
      }}>
        {shortcut}
      </kbd>
    </button>
  );
}
