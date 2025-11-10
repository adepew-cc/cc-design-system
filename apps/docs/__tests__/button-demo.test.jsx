import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ButtonDemo } from '../_islands/button-demo.jsx';

// Mock ClearCo UI components
vi.mock('@clearcompany/clearco-ui', () => ({
  Button: ({ children, variant, size, color, disabled, loading, fullWidth, onClick }) => (
    <button
      data-variant={variant}
      data-size={size}
      data-color={color}
      data-full-width={fullWidth}
      disabled={disabled}
      data-loading={loading}
      onClick={onClick}
    >
      {children}
    </button>
  ),
  ThemeProvider: ({ children }) => <div>{children}</div>,
}));

// Mock CSS import
vi.mock('@clearcompany/clearco-ui/lib/main.css', () => ({}));

describe('ButtonDemo', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {
      const { container } = render(<ButtonDemo />);

      const button = screen.getByRole('button', { name: /click me/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute('data-variant', 'filled');
      expect(button).toHaveAttribute('data-size', 'md');
      expect(button).toHaveAttribute('data-color', 'blue');
    });

    it('should render with custom label', () => {
      render(<ButtonDemo label="Custom Button" />);

      const button = screen.getByRole('button', { name: /custom button/i });
      expect(button).toBeInTheDocument();
    });

    it('should display props in details section', () => {
      render(<ButtonDemo variant="outline" size="lg" color="green" />);

      const propsDisplay = screen.getByText(/props/i);
      expect(propsDisplay).toBeInTheDocument();

      // Check that JSON.stringify output contains the props
      const propsCode = screen.getByText(/"variant": "outline"/);
      expect(propsCode).toBeInTheDocument();
    });
  });

  describe('Button Variants', () => {
    const variants = ['filled', 'outline', 'subtle', 'light', 'white', 'default', 'transparent'];

    variants.forEach(variant => {
      it(`should render ${variant} variant`, () => {
        render(<ButtonDemo variant={variant} />);

        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('data-variant', variant);
      });
    });
  });

  describe('Button Sizes', () => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl', 'xs-compact', 'sm-compact', 'md-compact', 'lg-compact', 'xl-compact'];

    sizes.forEach(size => {
      it(`should render ${size} size`, () => {
        render(<ButtonDemo size={size} />);

        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('data-size', size);
      });
    });
  });

  describe('Button Colors', () => {
    const colors = ['blue', 'green', 'red', 'yellow', 'gray'];

    colors.forEach(color => {
      it(`should render ${color} color`, () => {
        render(<ButtonDemo color={color} />);

        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('data-color', color);
      });
    });
  });

  describe('Button States', () => {
    it('should render disabled button with boolean true', () => {
      render(<ButtonDemo disabled={true} />);

      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('should render disabled button with string "true"', () => {
      render(<ButtonDemo disabled="true" />);

      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('should render enabled button with boolean false', () => {
      render(<ButtonDemo disabled={false} />);

      const button = screen.getByRole('button');
      expect(button).not.toBeDisabled();
    });

    it('should render enabled button with string "false"', () => {
      render(<ButtonDemo disabled="false" />);

      const button = screen.getByRole('button');
      expect(button).not.toBeDisabled();
    });

    it('should render loading state with boolean true', () => {
      render(<ButtonDemo loading={true} />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-loading', 'true');
    });

    it('should render loading state with string "true"', () => {
      render(<ButtonDemo loading="true" />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-loading', 'true');
    });

    it('should render non-loading state with boolean false', () => {
      render(<ButtonDemo loading={false} />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-loading', 'false');
    });
  });

  describe('Full Width', () => {
    it('should render full width button with boolean true', () => {
      render(<ButtonDemo fullWidth={true} />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-full-width', 'true');
    });

    it('should render full width button with string "true"', () => {
      render(<ButtonDemo fullWidth="true" />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-full-width', 'true');
    });

    it('should render normal width button with boolean false', () => {
      render(<ButtonDemo fullWidth={false} />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-full-width', 'false');
    });
  });

  describe('Click Functionality', () => {
    it('should increment click count on button click', () => {
      render(<ButtonDemo />);

      const button = screen.getByRole('button');

      // Initially, no click feedback should be visible
      expect(screen.queryByText(/clicked/i)).not.toBeInTheDocument();

      // Click once
      fireEvent.click(button);
      expect(screen.getByText(/clicked 1 time$/i)).toBeInTheDocument();

      // Click again
      fireEvent.click(button);
      expect(screen.getByText(/clicked 2 times$/i)).toBeInTheDocument();
    });

    it('should use singular form for 1 click', () => {
      render(<ButtonDemo />);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(screen.getByText(/clicked 1 time$/i)).toBeInTheDocument();
      expect(screen.queryByText(/clicked 1 times$/i)).not.toBeInTheDocument();
    });

    it('should use plural form for multiple clicks', () => {
      render(<ButtonDemo />);

      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.click(button);

      expect(screen.getByText(/clicked 2 times$/i)).toBeInTheDocument();
    });

    it('should not increment click count when disabled', () => {
      render(<ButtonDemo disabled={true} />);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      // Click feedback should not appear for disabled button
      expect(screen.queryByText(/clicked/i)).not.toBeInTheDocument();
    });
  });

  describe('Prop Combinations', () => {
    it('should render with all props combined', () => {
      render(
        <ButtonDemo
          variant="outline"
          size="lg"
          color="green"
          label="Test Button"
          disabled={false}
          loading={false}
          fullWidth={true}
        />
      );

      const button = screen.getByRole('button', { name: /test button/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute('data-variant', 'outline');
      expect(button).toHaveAttribute('data-size', 'lg');
      expect(button).toHaveAttribute('data-color', 'green');
      expect(button).toHaveAttribute('data-full-width', 'true');
      expect(button).not.toBeDisabled();
    });

    it('should handle string props from HTML attributes', () => {
      render(
        <ButtonDemo
          variant="subtle"
          size="sm"
          disabled="true"
          loading="true"
          fullWidth="true"
        />
      );

      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('data-loading', 'true');
      expect(button).toHaveAttribute('data-full-width', 'true');
    });
  });

  describe('Props Display', () => {
    it('should display all props in the props section', () => {
      const { container } = render(
        <ButtonDemo
          variant="outline"
          size="lg"
          color="green"
          label="Custom"
          disabled={true}
          loading={false}
          fullWidth={true}
        />
      );

      const propsSection = container.querySelector('.demo-props');
      expect(propsSection).toBeInTheDocument();

      const propsCode = propsSection.querySelector('.demo-code');
      expect(propsCode).toBeInTheDocument();

      // Verify JSON contains expected values
      const jsonText = propsCode.textContent;
      expect(jsonText).toContain('"variant": "outline"');
      expect(jsonText).toContain('"size": "lg"');
      expect(jsonText).toContain('"color": "green"');
      expect(jsonText).toContain('"label": "Custom"');
      expect(jsonText).toContain('"disabled": true');
      expect(jsonText).toContain('"loading": false');
      expect(jsonText).toContain('"fullWidth": true');
    });

    it('should have details element open by default', () => {
      const { container } = render(<ButtonDemo />);

      const details = container.querySelector('details');
      expect(details).toHaveAttribute('open');
    });
  });
});
