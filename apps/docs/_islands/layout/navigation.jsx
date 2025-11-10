import React, { useState } from 'react';
import { NavLink } from '@clearcompany/clearco-ui';
import '@clearcompany/clearco-ui/lib/main.css';
import { Icon } from '../components/Icon';

// Icon mapping - maps navigation icon keys to Tabler icon names
const iconMap = {
  home: 'Home',
  palette: 'Palette',
  layers: 'Stack',
  book: 'Book',
  folder: 'Folder',
  megaphone: 'Speakerphone',
  lightbulb: 'Bulb',
  briefcase: 'Briefcase',
  help: 'Help'
};

function NavigationItem({ item, currentPath, level = 0 }) {
  const [opened, setOpened] = useState(false);
  const isActive = currentPath === item.href;
  const hasChildren = item.children && item.children.length > 0;

  // Icon component for left section
  const leftSection = item.icon ? (
    <Icon
      name={iconMap[item.icon] || item.icon}
      size={18}
      stroke={2}
      ariaLabel={`${item.label} icon`}
    />
  ) : null;

  // Auth badge for right section
  const authBadge = item.requiresAuth ? (
    <Icon
      name="Lock"
      size={14}
      stroke={2}
      ariaLabel="Requires authentication"
      style={{ opacity: 0.7 }}
    />
  ) : null;

  // For items with children, render recursive structure
  if (hasChildren) {
    return (
      <NavLink
        label={item.label}
        leftSection={leftSection}
        rightSection={authBadge}
        href={item.href}
        active={isActive}
        opened={opened}
        onChange={setOpened}
        childrenOffset={level * 12}
        variant="subtle"
      >
        {item.children.map((child) => (
          <NavigationItem
            key={child.id || child.href}
            item={child}
            currentPath={currentPath}
            level={level + 1}
          />
        ))}
      </NavLink>
    );
  }

  // Regular item without children
  return (
    <NavLink
      label={item.label}
      leftSection={leftSection}
      rightSection={authBadge}
      href={item.href}
      active={isActive}
      variant="subtle"
    />
  );
}

export function Navigation({ navigationData, currentPath = '/' }) {
  return (
    <nav style={{ padding: '1rem 0' }}>
      {navigationData.map((item) => (
        <NavigationItem
          key={item.id || item.href}
          item={item}
          currentPath={currentPath}
          level={0}
        />
      ))}
    </nav>
  );
}

export default Navigation;
