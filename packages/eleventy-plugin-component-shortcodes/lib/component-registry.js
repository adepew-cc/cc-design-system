/**
 * Registry of all ClearCo UI components supported by the plugin
 * Each component definition includes:
 * - name: Component name
 * - importPath: Import path in ClearCo UI
 * - props: Common props with types and defaults
 * - category: Component category for organization
 */

export const COMPONENT_REGISTRY = {
  // Form Components
  button: {
    name: 'Button',
    category: 'form',
    importPath: '@clearcompany/clearco-ui',
    props: {
      variant: { type: 'string', default: 'filled', options: ['filled', 'outline', 'subtle', 'light', 'white', 'default', 'transparent'] },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl', 'compact-xs', 'compact-sm', 'compact-md', 'compact-lg', 'compact-xl'] },
      color: { type: 'string', default: 'blue', options: ['blue', 'green', 'red', 'yellow', 'gray', 'dark', 'cyan', 'grape', 'indigo', 'lime', 'orange', 'pink', 'teal', 'violet'] },
      label: { type: 'string', required: true },
      disabled: { type: 'boolean', default: false },
      loading: { type: 'boolean', default: false },
      fullWidth: { type: 'boolean', default: false },
      leftIcon: { type: 'string' },
      rightIcon: { type: 'string' }
    }
  },

  textinput: {
    name: 'TextInput',
    category: 'form',
    importPath: '@clearcompany/clearco-ui',
    props: {
      label: { type: 'string' },
      placeholder: { type: 'string' },
      value: { type: 'string', default: '' },
      disabled: { type: 'boolean', default: false },
      error: { type: 'string' },
      description: { type: 'string' },
      required: { type: 'boolean', default: false },
      withAsterisk: { type: 'boolean', default: false }
    }
  },

  textarea: {
    name: 'Textarea',
    category: 'form',
    importPath: '@clearcompany/clearco-ui',
    props: {
      label: { type: 'string' },
      placeholder: { type: 'string' },
      value: { type: 'string', default: '' },
      disabled: { type: 'boolean', default: false },
      error: { type: 'string' },
      description: { type: 'string' },
      minRows: { type: 'number', default: 3 },
      maxRows: { type: 'number' }
    }
  },

  select: {
    name: 'Select',
    category: 'form',
    importPath: '@clearcompany/clearco-ui',
    props: {
      label: { type: 'string' },
      placeholder: { type: 'string' },
      data: { type: 'array', required: true },
      value: { type: 'string' },
      disabled: { type: 'boolean', default: false },
      error: { type: 'string' },
      searchable: { type: 'boolean', default: false },
      clearable: { type: 'boolean', default: false }
    }
  },

  checkbox: {
    name: 'Checkbox',
    category: 'form',
    importPath: '@clearcompany/clearco-ui',
    props: {
      label: { type: 'string' },
      checked: { type: 'boolean', default: false },
      disabled: { type: 'boolean', default: false },
      error: { type: 'string' },
      description: { type: 'string' },
      indeterminate: { type: 'boolean', default: false }
    }
  },

  radio: {
    name: 'Radio',
    category: 'form',
    importPath: '@clearcompany/clearco-ui',
    props: {
      label: { type: 'string' },
      value: { type: 'string', required: true },
      checked: { type: 'boolean', default: false },
      disabled: { type: 'boolean', default: false },
      description: { type: 'string' }
    }
  },

  switch: {
    name: 'Switch',
    category: 'form',
    importPath: '@clearcompany/clearco-ui',
    props: {
      label: { type: 'string' },
      checked: { type: 'boolean', default: false },
      disabled: { type: 'boolean', default: false },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] }
    }
  },

  // Feedback Components
  alert: {
    name: 'Alert',
    category: 'feedback',
    importPath: '@clearcompany/clearco-ui',
    props: {
      variant: { type: 'string', default: 'light', options: ['light', 'filled', 'outline'] },
      color: { type: 'string', default: 'blue', options: ['blue', 'green', 'red', 'yellow', 'gray'] },
      title: { type: 'string' },
      icon: { type: 'string' },
      withCloseButton: { type: 'boolean', default: false }
    }
  },

  notification: {
    name: 'Notification',
    category: 'feedback',
    importPath: '@clearcompany/clearco-ui',
    props: {
      title: { type: 'string' },
      message: { type: 'string' },
      color: { type: 'string', default: 'blue' },
      icon: { type: 'string' },
      loading: { type: 'boolean', default: false },
      withCloseButton: { type: 'boolean', default: true }
    }
  },

  badge: {
    name: 'Badge',
    category: 'feedback',
    importPath: '@clearcompany/clearco-ui',
    props: {
      variant: { type: 'string', default: 'filled', options: ['filled', 'light', 'outline', 'dot'] },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      color: { type: 'string', default: 'blue' },
      children: { type: 'string', required: true }
    }
  },

  progress: {
    name: 'Progress',
    category: 'feedback',
    importPath: '@clearcompany/clearco-ui',
    props: {
      value: { type: 'number', default: 0 },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      color: { type: 'string', default: 'blue' },
      striped: { type: 'boolean', default: false },
      animate: { type: 'boolean', default: false }
    }
  },

  loader: {
    name: 'Loader',
    category: 'feedback',
    importPath: '@clearcompany/clearco-ui',
    props: {
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      color: { type: 'string', default: 'blue' },
      variant: { type: 'string', default: 'oval', options: ['oval', 'bars', 'dots'] }
    }
  },

  // Data Display Components
  card: {
    name: 'Card',
    category: 'data-display',
    importPath: '@clearcompany/clearco-ui',
    props: {
      shadow: { type: 'string', default: 'sm', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      padding: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      radius: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      withBorder: { type: 'boolean', default: false }
    }
  },

  table: {
    name: 'Table',
    category: 'data-display',
    importPath: '@clearcompany/clearco-ui',
    props: {
      striped: { type: 'boolean', default: false },
      highlightOnHover: { type: 'boolean', default: false },
      withBorder: { type: 'boolean', default: false },
      withColumnBorders: { type: 'boolean', default: false },
      fontSize: { type: 'string', default: 'sm', options: ['xs', 'sm', 'md', 'lg', 'xl'] }
    }
  },

  accordion: {
    name: 'Accordion',
    category: 'data-display',
    importPath: '@clearcompany/clearco-ui',
    props: {
      variant: { type: 'string', default: 'default', options: ['default', 'contained', 'filled', 'separated'] },
      multiple: { type: 'boolean', default: false },
      defaultValue: { type: 'string' }
    }
  },

  avatar: {
    name: 'Avatar',
    category: 'data-display',
    importPath: '@clearcompany/clearco-ui',
    props: {
      src: { type: 'string' },
      alt: { type: 'string' },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      radius: { type: 'string', default: 'xl', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      color: { type: 'string', default: 'blue' }
    }
  },

  // Navigation Components
  tabs: {
    name: 'Tabs',
    category: 'navigation',
    importPath: '@clearcompany/clearco-ui',
    props: {
      variant: { type: 'string', default: 'default', options: ['default', 'outline', 'pills'] },
      color: { type: 'string', default: 'blue' },
      orientation: { type: 'string', default: 'horizontal', options: ['horizontal', 'vertical'] },
      defaultValue: { type: 'string' }
    }
  },

  pagination: {
    name: 'Pagination',
    category: 'navigation',
    importPath: '@clearcompany/clearco-ui',
    props: {
      total: { type: 'number', required: true },
      page: { type: 'number', default: 1 },
      siblings: { type: 'number', default: 1 },
      boundaries: { type: 'number', default: 1 },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl'] }
    }
  },

  // Overlay Components
  modal: {
    name: 'Modal',
    category: 'overlay',
    importPath: '@clearcompany/clearco-ui',
    props: {
      opened: { type: 'boolean', default: false },
      title: { type: 'string' },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl', 'full'] },
      centered: { type: 'boolean', default: false },
      withCloseButton: { type: 'boolean', default: true },
      closeOnClickOutside: { type: 'boolean', default: true }
    }
  },

  drawer: {
    name: 'Drawer',
    category: 'overlay',
    importPath: '@clearcompany/clearco-ui',
    props: {
      opened: { type: 'boolean', default: false },
      position: { type: 'string', default: 'right', options: ['top', 'right', 'bottom', 'left'] },
      size: { type: 'string', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl', 'full'] },
      title: { type: 'string' },
      withCloseButton: { type: 'boolean', default: true }
    }
  },

  tooltip: {
    name: 'Tooltip',
    category: 'overlay',
    importPath: '@clearcompany/clearco-ui',
    props: {
      label: { type: 'string', required: true },
      position: { type: 'string', default: 'top', options: ['top', 'right', 'bottom', 'left'] },
      color: { type: 'string', default: 'dark' },
      withArrow: { type: 'boolean', default: false }
    }
  },

  popover: {
    name: 'Popover',
    category: 'overlay',
    importPath: '@clearcompany/clearco-ui',
    props: {
      position: { type: 'string', default: 'bottom', options: ['top', 'right', 'bottom', 'left'] },
      width: { type: 'number', default: 260 },
      shadow: { type: 'string', default: 'md' },
      withArrow: { type: 'boolean', default: false }
    }
  }
};

/**
 * Get component configuration by name
 */
export function getComponent(name) {
  const componentName = name.toLowerCase();
  return COMPONENT_REGISTRY[componentName] || null;
}

/**
 * Get all components in a specific category
 */
export function getComponentsByCategory(category) {
  return Object.entries(COMPONENT_REGISTRY)
    .filter(([_, config]) => config.category === category)
    .reduce((acc, [name, config]) => {
      acc[name] = config;
      return acc;
    }, {});
}

/**
 * Get all available component names
 */
export function getAllComponentNames() {
  return Object.keys(COMPONENT_REGISTRY);
}

/**
 * Validate and parse component props from string values
 */
export function parseComponentProps(componentName, propsObject) {
  const component = getComponent(componentName);
  if (!component) {
    throw new Error(`Component "${componentName}" not found in registry`);
  }

  const parsed = {};

  for (const [key, value] of Object.entries(propsObject)) {
    const propDef = component.props[key];

    if (!propDef) {
      // Allow unknown props to pass through
      parsed[key] = value;
      continue;
    }

    // Parse based on type
    switch (propDef.type) {
      case 'boolean':
        parsed[key] = value === 'true' || value === true;
        break;
      case 'number':
        parsed[key] = Number(value);
        break;
      case 'array':
        try {
          parsed[key] = typeof value === 'string' ? JSON.parse(value) : value;
        } catch {
          parsed[key] = value;
        }
        break;
      default:
        parsed[key] = value;
    }
  }

  return parsed;
}
