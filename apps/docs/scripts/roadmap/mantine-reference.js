/**
 * Mantine v8.1.1 Component Reference Data
 * This module contains metadata about all Mantine components for comparison
 */

export const mantineComponents = {
  // INPUTS & FORMS
  TextInput: {
    category: 'inputs',
    props: ['value', 'onChange', 'placeholder', 'disabled', 'error', 'label', 'description', 'required', 'leftSection', 'rightSection', 'size', 'radius', 'variant'],
    variants: ['default', 'filled', 'unstyled'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/text-input/',
  },

  Textarea: {
    category: 'inputs',
    props: ['value', 'onChange', 'placeholder', 'disabled', 'error', 'label', 'description', 'required', 'autosize', 'minRows', 'maxRows', 'size', 'radius', 'variant'],
    variants: ['default', 'filled', 'unstyled'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/textarea/',
  },

  PasswordInput: {
    category: 'inputs',
    props: ['value', 'onChange', 'placeholder', 'disabled', 'error', 'label', 'description', 'required', 'visible', 'onVisibilityChange', 'size', 'radius', 'variant'],
    variants: ['default', 'filled', 'unstyled'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/password-input/',
  },

  NumberInput: {
    category: 'inputs',
    props: ['value', 'onChange', 'min', 'max', 'step', 'precision', 'disabled', 'error', 'label', 'description', 'required', 'hideControls', 'size', 'radius', 'variant'],
    variants: ['default', 'filled', 'unstyled'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/number-input/',
  },

  Checkbox: {
    category: 'inputs',
    props: ['checked', 'onChange', 'label', 'description', 'error', 'disabled', 'indeterminate', 'color', 'size', 'radius'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: ['Checkbox.Group', 'Checkbox.Indicator', 'Checkbox.Card'],
    mantineUrl: 'https://mantine.dev/core/checkbox/',
  },

  Radio: {
    category: 'inputs',
    props: ['value', 'label', 'description', 'error', 'disabled', 'color', 'size'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: ['Radio.Group', 'Radio.Indicator', 'Radio.Card'],
    mantineUrl: 'https://mantine.dev/core/radio/',
  },

  Switch: {
    category: 'inputs',
    props: ['checked', 'onChange', 'label', 'description', 'error', 'disabled', 'color', 'size', 'radius', 'onLabel', 'offLabel', 'thumbIcon'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/switch/',
  },

  Select: {
    category: 'combobox',
    props: ['data', 'value', 'onChange', 'placeholder', 'disabled', 'error', 'label', 'description', 'required', 'searchable', 'clearable', 'nothingFoundMessage', 'size', 'radius', 'variant', 'withCheckIcon', 'maxDropdownHeight'],
    variants: ['default', 'filled', 'unstyled'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/select/',
  },

  MultiSelect: {
    category: 'combobox',
    props: ['data', 'value', 'onChange', 'placeholder', 'disabled', 'error', 'label', 'description', 'required', 'searchable', 'clearable', 'nothingFoundMessage', 'size', 'radius', 'variant', 'withCheckIcon', 'maxDropdownHeight', 'maxValues', 'hidePickedOptions'],
    variants: ['default', 'filled', 'unstyled'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/multi-select/',
  },

  Autocomplete: {
    category: 'combobox',
    props: ['data', 'value', 'onChange', 'placeholder', 'disabled', 'error', 'label', 'description', 'required', 'limit', 'size', 'radius', 'variant'],
    variants: ['default', 'filled', 'unstyled'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/autocomplete/',
  },

  // BUTTONS
  Button: {
    category: 'buttons',
    props: ['variant', 'size', 'color', 'radius', 'fullWidth', 'leftSection', 'rightSection', 'loading', 'loaderProps', 'disabled', 'gradient', 'autoContrast', 'justify'],
    variants: ['filled', 'light', 'outline', 'transparent', 'white', 'subtle', 'default', 'gradient'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl', 'compact-xs', 'compact-sm', 'compact-md', 'compact-lg', 'compact-xl'],
    subComponents: ['Button.Group'],
    mantineUrl: 'https://mantine.dev/core/button/',
  },

  ActionIcon: {
    category: 'buttons',
    props: ['variant', 'size', 'color', 'radius', 'loading', 'loaderProps', 'disabled', 'gradient', 'autoContrast'],
    variants: ['filled', 'light', 'outline', 'transparent', 'white', 'subtle', 'default', 'gradient'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: ['ActionIcon.Group'],
    mantineUrl: 'https://mantine.dev/core/action-icon/',
  },

  UnstyledButton: {
    category: 'buttons',
    props: ['component'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/unstyled-button/',
  },

  Burger: {
    category: 'buttons',
    props: ['opened', 'onClick', 'size', 'color'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/burger/',
  },

  CloseButton: {
    category: 'buttons',
    props: ['size', 'radius', 'iconSize'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/close-button/',
  },

  CopyButton: {
    category: 'buttons',
    props: ['value', 'timeout'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/copy-button/',
  },

  // NAVIGATION
  Tabs: {
    category: 'navigation',
    props: ['value', 'onChange', 'defaultValue', 'orientation', 'variant', 'color', 'radius', 'inverted', 'keepMounted', 'placement', 'autoContrast'],
    variants: ['default', 'outline', 'pills'],
    sizes: [],
    subComponents: ['Tabs.List', 'Tabs.Tab', 'Tabs.Panel'],
    mantineUrl: 'https://mantine.dev/core/tabs/',
  },

  NavLink: {
    category: 'navigation',
    props: ['label', 'description', 'leftSection', 'rightSection', 'active', 'variant', 'color', 'childrenOffset', 'opened', 'defaultOpened', 'disableRightSectionRotation'],
    variants: ['filled', 'light', 'subtle'],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/nav-link/',
  },

  Stepper: {
    category: 'navigation',
    props: ['active', 'onStepClick', 'orientation', 'size', 'color', 'radius', 'iconSize', 'completedIcon', 'progressIcon', 'allowNextStepsSelect'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: ['Stepper.Step', 'Stepper.Completed'],
    mantineUrl: 'https://mantine.dev/core/stepper/',
  },

  Pagination: {
    category: 'navigation',
    props: ['total', 'value', 'onChange', 'defaultValue', 'disabled', 'siblings', 'boundaries', 'size', 'radius', 'color', 'withEdges', 'withControls', 'autoContrast'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: ['Pagination.Root', 'Pagination.Items', 'Pagination.Previous', 'Pagination.Next', 'Pagination.First', 'Pagination.Last'],
    mantineUrl: 'https://mantine.dev/core/pagination/',
  },

  Breadcrumbs: {
    category: 'navigation',
    props: ['separator', 'separatorMargin'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/breadcrumbs/',
  },

  Anchor: {
    category: 'navigation',
    props: ['component', 'underline', 'target'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/anchor/',
  },

  // OVERLAYS
  Modal: {
    category: 'overlays',
    props: ['opened', 'onClose', 'title', 'size', 'fullScreen', 'centered', 'withCloseButton', 'closeOnClickOutside', 'closeOnEscape', 'trapFocus', 'lockScroll', 'overlayProps', 'transitionProps', 'radius', 'padding', 'shadow', 'zIndex', 'returnFocus'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl', 'auto', 'full'],
    subComponents: ['Modal.Root', 'Modal.Overlay', 'Modal.Content', 'Modal.Header', 'Modal.Title', 'Modal.CloseButton', 'Modal.Body'],
    mantineUrl: 'https://mantine.dev/core/modal/',
  },

  Drawer: {
    category: 'overlays',
    props: ['opened', 'onClose', 'title', 'position', 'size', 'withCloseButton', 'closeOnClickOutside', 'closeOnEscape', 'trapFocus', 'lockScroll', 'overlayProps', 'transitionProps', 'zIndex', 'returnFocus', 'offset', 'scrollAreaComponent'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl', 'full'],
    subComponents: ['Drawer.Root', 'Drawer.Overlay', 'Drawer.Content', 'Drawer.Header', 'Drawer.Title', 'Drawer.CloseButton', 'Drawer.Body'],
    mantineUrl: 'https://mantine.dev/core/drawer/',
  },

  Menu: {
    category: 'overlays',
    props: ['opened', 'onChange', 'trigger', 'openDelay', 'closeDelay', 'offset', 'width', 'shadow', 'position', 'radius', 'zIndex', 'returnFocus', 'trapFocus', 'closeOnItemClick', 'closeOnEscape', 'loop'],
    variants: [],
    sizes: [],
    subComponents: ['Menu.Target', 'Menu.Dropdown', 'Menu.Item', 'Menu.Label', 'Menu.Divider'],
    mantineUrl: 'https://mantine.dev/core/menu/',
  },

  Popover: {
    category: 'overlays',
    props: ['opened', 'onChange', 'defaultOpened', 'onOpen', 'onClose', 'trigger', 'openDelay', 'closeDelay', 'offset', 'width', 'position', 'shadow', 'radius', 'arrowSize', 'arrowOffset', 'arrowRadius', 'arrowPosition', 'withArrow', 'withinPortal', 'trapFocus', 'returnFocus', 'closeOnClickOutside', 'closeOnEscape', 'zIndex'],
    variants: [],
    sizes: [],
    subComponents: ['Popover.Target', 'Popover.Dropdown'],
    mantineUrl: 'https://mantine.dev/core/popover/',
  },

  Tooltip: {
    category: 'overlays',
    props: ['label', 'opened', 'defaultOpened', 'openDelay', 'closeDelay', 'offset', 'position', 'color', 'radius', 'multiline', 'withArrow', 'arrowSize', 'arrowOffset', 'arrowRadius', 'arrowPosition', 'transitionProps', 'withinPortal', 'inline', 'zIndex'],
    variants: [],
    sizes: [],
    subComponents: ['Tooltip.Group', 'Tooltip.Floating'],
    mantineUrl: 'https://mantine.dev/core/tooltip/',
  },

  HoverCard: {
    category: 'overlays',
    props: ['opened', 'defaultOpened', 'openDelay', 'closeDelay', 'offset', 'width', 'position', 'shadow', 'radius', 'withArrow', 'arrowSize', 'arrowOffset', 'arrowRadius', 'arrowPosition', 'withinPortal', 'zIndex'],
    variants: [],
    sizes: [],
    subComponents: ['HoverCard.Target', 'HoverCard.Dropdown'],
    mantineUrl: 'https://mantine.dev/core/hover-card/',
  },

  // DATA DISPLAY
  Badge: {
    category: 'dataDisplay',
    props: ['variant', 'size', 'color', 'radius', 'gradient', 'autoContrast', 'leftSection', 'rightSection', 'circle'],
    variants: ['filled', 'light', 'outline', 'dot', 'gradient'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/badge/',
  },

  Avatar: {
    category: 'dataDisplay',
    props: ['src', 'alt', 'radius', 'size', 'color', 'variant', 'children'],
    variants: ['filled', 'light', 'outline', 'transparent', 'white'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: ['Avatar.Group'],
    mantineUrl: 'https://mantine.dev/core/avatar/',
  },

  Indicator: {
    category: 'dataDisplay',
    props: ['position', 'offset', 'inline', 'size', 'radius', 'color', 'withBorder', 'processing', 'disabled', 'label'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/indicator/',
  },

  Accordion: {
    category: 'dataDisplay',
    props: ['value', 'onChange', 'defaultValue', 'multiple', 'variant', 'radius', 'chevronPosition', 'chevronSize', 'order', 'chevron', 'disableChevronRotation', 'loop'],
    variants: ['default', 'contained', 'filled', 'separated'],
    sizes: [],
    subComponents: ['Accordion.Item', 'Accordion.Control', 'Accordion.Panel'],
    mantineUrl: 'https://mantine.dev/core/accordion/',
  },

  Card: {
    category: 'dataDisplay',
    props: ['padding', 'radius', 'withBorder', 'shadow'],
    variants: [],
    sizes: [],
    subComponents: ['Card.Section'],
    mantineUrl: 'https://mantine.dev/core/card/',
  },

  Table: {
    category: 'dataDisplay',
    props: ['horizontalSpacing', 'verticalSpacing', 'fontSize', 'striped', 'highlightOnHover', 'withTableBorder', 'withColumnBorders', 'withRowBorders', 'captionSide', 'stickyHeader', 'stickyHeaderOffset', 'layout'],
    variants: [],
    sizes: [],
    subComponents: ['Table.Thead', 'Table.Tbody', 'Table.Tfoot', 'Table.Tr', 'Table.Th', 'Table.Td', 'Table.Caption'],
    mantineUrl: 'https://mantine.dev/core/table/',
  },

  // FEEDBACK
  Alert: {
    category: 'feedback',
    props: ['variant', 'color', 'radius', 'title', 'icon', 'withCloseButton', 'onClose'],
    variants: ['filled', 'light', 'outline', 'transparent', 'white'],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/alert/',
  },

  Loader: {
    category: 'feedback',
    props: ['size', 'color', 'type'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    types: ['oval', 'bars', 'dots'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/loader/',
  },

  Progress: {
    category: 'feedback',
    props: ['value', 'color', 'radius', 'size', 'striped', 'animate', 'sections'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: ['Progress.Root', 'Progress.Section', 'Progress.Label'],
    mantineUrl: 'https://mantine.dev/core/progress/',
  },

  Notification: {
    category: 'feedback',
    props: ['title', 'message', 'color', 'radius', 'icon', 'withCloseButton', 'onClose', 'loading', 'withBorder'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/notification/',
  },

  // LAYOUT
  AppShell: {
    category: 'layout',
    props: ['padding', 'layout', 'disabled', 'withBorder', 'offsetScrollbars'],
    variants: [],
    sizes: [],
    subComponents: ['AppShell.Header', 'AppShell.Navbar', 'AppShell.Aside', 'AppShell.Footer', 'AppShell.Main', 'AppShell.Section'],
    mantineUrl: 'https://mantine.dev/core/app-shell/',
  },

  Grid: {
    category: 'layout',
    props: ['gutter', 'gutterXs', 'gutterSm', 'gutterMd', 'gutterLg', 'gutterXl', 'columns', 'grow', 'justify', 'align'],
    variants: [],
    sizes: [],
    subComponents: ['Grid.Col'],
    mantineUrl: 'https://mantine.dev/core/grid/',
  },

  Container: {
    category: 'layout',
    props: ['size', 'fluid'],
    variants: [],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/container/',
  },

  Stack: {
    category: 'layout',
    props: ['align', 'justify', 'gap'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/stack/',
  },

  Group: {
    category: 'layout',
    props: ['align', 'justify', 'gap', 'wrap', 'preventGrowOverflow'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/group/',
  },

  Flex: {
    category: 'layout',
    props: ['direction', 'align', 'justify', 'gap', 'wrap'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/flex/',
  },

  Paper: {
    category: 'misc',
    props: ['shadow', 'padding', 'radius', 'withBorder'],
    variants: [],
    sizes: [],
    subComponents: [],
    mantineUrl: 'https://mantine.dev/core/paper/',
  },
};

export function getMantineComponent(componentName) {
  return mantineComponents[componentName] || null;
}

export function getAllMantineComponents() {
  return Object.keys(mantineComponents);
}

export function getMantineComponentsByCategory(category) {
  return Object.entries(mantineComponents)
    .filter(([_, data]) => data.category === category)
    .map(([name, _]) => name);
}

export function calculatePropCoverage(clearCoProps, componentName) {
  const mantineComponent = getMantineComponent(componentName);
  if (!mantineComponent) return { percentage: 0, missing: [] };

  const mantineProps = mantineComponent.props || [];
  const clearCoPropsSet = new Set(clearCoProps);
  const mantinePropsSet = new Set(mantineProps);

  const missingProps = mantineProps.filter(prop => !clearCoPropsSet.has(prop));
  const matchingProps = mantineProps.filter(prop => clearCoPropsSet.has(prop));

  const percentage = mantineProps.length > 0
    ? Math.round((matchingProps.length / mantineProps.length) * 100)
    : 0;

  return {
    percentage,
    matching: matchingProps,
    missing: missingProps,
    total: mantineProps.length,
    implemented: matchingProps.length
  };
}

export function calculateVariantCoverage(clearCoVariants, componentName) {
  const mantineComponent = getMantineComponent(componentName);
  if (!mantineComponent) return { percentage: 0, missing: [] };

  const mantineVariants = mantineComponent.variants || [];
  if (mantineVariants.length === 0) return { percentage: 100, missing: [] };

  const clearCoVariantsSet = new Set(clearCoVariants);
  const missingVariants = mantineVariants.filter(variant => !clearCoVariantsSet.has(variant));
  const matchingVariants = mantineVariants.filter(variant => clearCoVariantsSet.has(variant));

  const percentage = Math.round((matchingVariants.length / mantineVariants.length) * 100);

  return {
    percentage,
    matching: matchingVariants,
    missing: missingVariants,
    total: mantineVariants.length,
    implemented: matchingVariants.length
  };
}
