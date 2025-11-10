import React from 'react';
import * as TablerIcons from '@clearcompany/clearco-ui/icons';

/**
 * Icon component that dynamically renders Tabler icons
 *
 * @param {Object} props
 * @param {string} props.name - The Tabler icon name (without "Icon" prefix, e.g., "Home", "Palette")
 * @param {number} props.size - Icon size in pixels (default: 20)
 * @param {number} props.stroke - Stroke width (default: 2)
 * @param {string} props.color - Icon color (default: currentColor)
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.ariaLabel - Accessibility label for the icon
 * @returns {JSX.Element|null}
 */
export function Icon({
  name,
  size = 20,
  stroke = 2,
  color = 'currentColor',
  className = '',
  ariaLabel,
  ...props
}) {
  // Construct the icon component name
  const iconComponentName = `Icon${name}`;
  const IconComponent = TablerIcons[iconComponentName];

  if (!IconComponent) {
    console.warn(`Icon "${name}" (${iconComponentName}) not found in Tabler Icons`);
    return null;
  }

  return (
    <IconComponent
      size={size}
      stroke={stroke}
      color={color}
      className={className}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
      {...props}
    />
  );
}

export default Icon;
