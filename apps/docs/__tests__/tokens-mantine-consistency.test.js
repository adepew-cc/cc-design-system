import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * Tests to ensure our design tokens are consistent with Mantine's CSS variable naming conventions
 *
 * Mantine CSS Variable Reference: https://mantine.dev/styles/css-variables/
 *
 * Naming Convention: --mantine-{category}-{name}
 */

describe('Mantine CSS Variable Consistency', () => {
  let cssVariables = {};
  let cssContent = '';

  beforeAll(() => {
    // Read the generated tokens.css file
    const tokensPath = join(process.cwd(), 'public/css/tokens.css');
    cssContent = readFileSync(tokensPath, 'utf-8');

    // Parse CSS variables from :root selector
    const rootMatch = cssContent.match(/:root\s*{([^}]+)}/);
    if (rootMatch) {
      const declarations = rootMatch[1];
      const variablePattern = /--([\w-]+):\s*([^;]+);/g;
      let match;
      while ((match = variablePattern.exec(declarations)) !== null) {
        cssVariables[`--${match[1]}`] = match[2].trim();
      }
    }
  });

  describe('Color Variables', () => {
    it('should have blue color scale (0-9)', () => {
      for (let i = 0; i <= 9; i++) {
        expect(cssVariables).toHaveProperty(`--mantine-color-blue-${i}`);
      }
    });

    it('should have gray color scale (0-9)', () => {
      for (let i = 0; i <= 9; i++) {
        expect(cssVariables).toHaveProperty(`--mantine-color-gray-${i}`);
      }
    });

    it('should have red color scale (at least shade 6)', () => {
      expect(cssVariables).toHaveProperty('--mantine-color-red-6');
    });

    it('should have green color scale (at least shade 6)', () => {
      expect(cssVariables).toHaveProperty('--mantine-color-green-6');
    });

    it('should have semantic color variables', () => {
      expect(cssVariables).toHaveProperty('--mantine-color-primary');
      expect(cssVariables).toHaveProperty('--mantine-color-success');
      expect(cssVariables).toHaveProperty('--mantine-color-error');
      expect(cssVariables).toHaveProperty('--mantine-color-warning');
      expect(cssVariables).toHaveProperty('--mantine-color-info');
    });

    it('should have color values in hex format', () => {
      expect(cssVariables['--mantine-color-blue-6']).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(cssVariables['--mantine-color-primary']).toMatch(/^#[0-9a-fA-F]{6}$/);
    });
  });

  describe('Typography Variables', () => {
    describe('Font Family (NAMING ISSUE)', () => {
      it('should use --mantine-font-family NOT --mantine-typography-fontFamily-body', () => {
        // Current (incorrect): --mantine-typography-fontFamily-body
        // Expected (Mantine): --mantine-font-family
        const hasCorrectNaming = cssVariables.hasOwnProperty('--mantine-font-family');
        const hasIncorrectNaming = cssVariables.hasOwnProperty('--mantine-typography-fontFamily-body');

        expect(hasCorrectNaming).toBe(true);
        if (hasIncorrectNaming) {
          console.warn('⚠️  Found incorrect variable name: --mantine-typography-fontFamily-body (should be --mantine-font-family)');
        }
      });

      it('should use --mantine-font-family-monospace NOT --mantine-typography-fontFamily-monospace', () => {
        const hasCorrectNaming = cssVariables.hasOwnProperty('--mantine-font-family-monospace');
        const hasIncorrectNaming = cssVariables.hasOwnProperty('--mantine-typography-fontFamily-monospace');

        expect(hasCorrectNaming).toBe(true);
        if (hasIncorrectNaming) {
          console.warn('⚠️  Found incorrect variable name: --mantine-typography-fontFamily-monospace (should be --mantine-font-family-monospace)');
        }
      });

      it('should use --mantine-font-family-headings NOT --mantine-typography-fontFamily-heading', () => {
        const hasCorrectNaming = cssVariables.hasOwnProperty('--mantine-font-family-headings');
        const hasIncorrectNaming = cssVariables.hasOwnProperty('--mantine-typography-fontFamily-heading');

        expect(hasCorrectNaming).toBe(true);
        if (hasIncorrectNaming) {
          console.warn('⚠️  Found incorrect variable name: --mantine-typography-fontFamily-heading (should be --mantine-font-family-headings)');
        }
      });
    });

    describe('Font Size (NAMING ISSUE)', () => {
      const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];

      sizes.forEach(size => {
        it(`should use --mantine-font-size-${size} NOT --mantine-typography-fontSize-${size}`, () => {
          const hasCorrectNaming = cssVariables.hasOwnProperty(`--mantine-font-size-${size}`);
          const hasIncorrectNaming = cssVariables.hasOwnProperty(`--mantine-typography-fontSize-${size}`);

          expect(hasCorrectNaming).toBe(true);
          if (hasIncorrectNaming) {
            console.warn(`⚠️  Found incorrect variable name: --mantine-typography-fontSize-${size} (should be --mantine-font-size-${size})`);
          }
        });
      });

      it('should have font sizes in rem units', () => {
        const fontSize = cssVariables['--mantine-font-size-md'] || cssVariables['--mantine-typography-fontSize-md'];
        if (fontSize) {
          expect(fontSize).toMatch(/^[\d.]+rem$/);
        }
      });
    });

    describe('Font Weight (NAMING ISSUE)', () => {
      const weights = ['normal', 'medium', 'semibold', 'bold'];

      weights.forEach(weight => {
        it(`should use --mantine-font-weight-${weight} NOT --mantine-typography-fontWeight-${weight}`, () => {
          const hasCorrectNaming = cssVariables.hasOwnProperty(`--mantine-font-weight-${weight}`);
          const hasIncorrectNaming = cssVariables.hasOwnProperty(`--mantine-typography-fontWeight-${weight}`);

          // Note: Mantine may not have all these weights, but if we have them, they should be named correctly
          if (hasIncorrectNaming) {
            console.warn(`⚠️  Found incorrect variable name: --mantine-typography-fontWeight-${weight} (should be --mantine-font-weight-${weight})`);
          }
        });
      });
    });

    describe('Line Height (NAMING ISSUE)', () => {
      it('should use size-based line heights (xs, sm, md, lg, xl) NOT semantic names', () => {
        const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];
        const hasCorrectNaming = sizes.some(size => cssVariables.hasOwnProperty(`--mantine-line-height-${size}`));

        const hasSemanticNaming =
          cssVariables.hasOwnProperty('--mantine-typography-lineHeight-tight') ||
          cssVariables.hasOwnProperty('--mantine-typography-lineHeight-normal') ||
          cssVariables.hasOwnProperty('--mantine-typography-lineHeight-relaxed');

        if (hasSemanticNaming) {
          console.warn('⚠️  Found semantic line height names (tight/normal/relaxed). Mantine uses size-based names (xs/sm/md/lg/xl)');
        }

        expect(hasCorrectNaming).toBe(true);
      });
    });

    describe('Heading-Specific Variables (MISSING)', () => {
      const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
      const properties = ['font-size', 'line-height', 'font-weight'];

      headings.forEach(heading => {
        properties.forEach(property => {
          it(`should have --mantine-${heading}-${property}`, () => {
            const varName = `--mantine-${heading}-${property}`;
            if (!cssVariables.hasOwnProperty(varName)) {
              console.warn(`⚠️  Missing Mantine heading variable: ${varName}`);
            }
            expect(cssVariables).toHaveProperty(varName);
          });
        });
      });
    });
  });

  describe('Spacing Variables', () => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];

    sizes.forEach(size => {
      it(`should have --mantine-spacing-${size}`, () => {
        expect(cssVariables).toHaveProperty(`--mantine-spacing-${size}`);
      });
    });

    it('should have spacing values in rem units', () => {
      expect(cssVariables['--mantine-spacing-md']).toMatch(/^[\d.]+rem$/);
    });
  });

  describe('Radius Variables', () => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];

    sizes.forEach(size => {
      it(`should have --mantine-radius-${size}`, () => {
        expect(cssVariables).toHaveProperty(`--mantine-radius-${size}`);
      });
    });

    it('should have radius values in rem or px units', () => {
      expect(cssVariables['--mantine-radius-md']).toMatch(/^[\d.]+(?:rem|px)$/);
    });

    it('should have --mantine-radius-default (MISSING)', () => {
      if (!cssVariables.hasOwnProperty('--mantine-radius-default')) {
        console.warn('⚠️  Missing --mantine-radius-default variable');
      }
      expect(cssVariables).toHaveProperty('--mantine-radius-default');
    });
  });

  describe('Shadow Variables', () => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];

    sizes.forEach(size => {
      it(`should have --mantine-shadow-${size}`, () => {
        expect(cssVariables).toHaveProperty(`--mantine-shadow-${size}`);
      });
    });

    it('should have shadow values in proper CSS shadow format', () => {
      const shadow = cssVariables['--mantine-shadow-md'];
      expect(shadow).toMatch(/\d+px\s+\d+px/); // Basic shadow format check
    });
  });

  describe('Z-Index Variables', () => {
    it('should have --mantine-z-index-app', () => {
      expect(cssVariables).toHaveProperty('--mantine-z-index-app');
    });

    it('should have --mantine-z-index-modal', () => {
      expect(cssVariables).toHaveProperty('--mantine-z-index-modal');
    });

    it('should have --mantine-z-index-popover', () => {
      expect(cssVariables).toHaveProperty('--mantine-z-index-popover');
    });

    it('should have --mantine-z-index-overlay', () => {
      expect(cssVariables).toHaveProperty('--mantine-z-index-overlay');
    });

    it('should have --mantine-z-index-max', () => {
      expect(cssVariables).toHaveProperty('--mantine-z-index-max');
    });

    it('should have numeric z-index values', () => {
      expect(cssVariables['--mantine-z-index-app']).toMatch(/^\d+$/);
    });
  });

  describe('Variable Naming Convention', () => {
    it('should NOT have variables with "typography" in the name', () => {
      const typographyVars = Object.keys(cssVariables).filter(key =>
        key.includes('typography')
      );

      if (typographyVars.length > 0) {
        console.warn('⚠️  Found variables with "typography" in name (not Mantine convention):');
        typographyVars.forEach(v => console.warn(`   - ${v}`));
      }

      expect(typographyVars).toHaveLength(0);
    });

    it('should use kebab-case for all variable names', () => {
      const nonKebabVars = Object.keys(cssVariables).filter(key => {
        // Remove the -- prefix
        const name = key.slice(2);
        // Check if it contains uppercase or camelCase
        return /[A-Z]/.test(name);
      });

      if (nonKebabVars.length > 0) {
        console.warn('⚠️  Found non-kebab-case variable names:');
        nonKebabVars.forEach(v => console.warn(`   - ${v}`));
      }

      expect(nonKebabVars).toHaveLength(0);
    });

    it('should start all variables with --mantine- prefix', () => {
      const nonMantineVars = Object.keys(cssVariables).filter(key =>
        !key.startsWith('--mantine-')
      );

      if (nonMantineVars.length > 0) {
        console.warn('⚠️  Found variables without --mantine- prefix:');
        nonMantineVars.forEach(v => console.warn(`   - ${v}`));
      }

      expect(nonMantineVars).toHaveLength(0);
    });
  });

  describe('Dark Mode Variables', () => {
    it('should have dark mode overrides in [data-theme="dark"] selector', () => {
      expect(cssContent).toContain('[data-theme="dark"]');
    });

    it('should override semantic colors in dark mode', () => {
      const darkModeMatch = cssContent.match(/\[data-theme="dark"\]\s*{([^}]+)}/);
      expect(darkModeMatch).toBeTruthy();

      if (darkModeMatch) {
        const darkModeContent = darkModeMatch[1];
        expect(darkModeContent).toContain('--mantine-color-text-default');
        expect(darkModeContent).toContain('--mantine-color-background-default');
      }
    });
  });

  describe('Overall Token Count', () => {
    it('should have a reasonable number of CSS variables', () => {
      const varCount = Object.keys(cssVariables).length;
      expect(varCount).toBeGreaterThan(50); // Should have at least 50 variables
      console.log(`📊 Total CSS variables in :root: ${varCount}`);
    });
  });

  describe('Breakpoint Variables (NAMING ISSUE)', () => {
    it('should use --mantine-breakpoint-{size} format', () => {
      const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];
      sizes.forEach(size => {
        expect(cssVariables).toHaveProperty(`--mantine-breakpoint-${size}`);
      });
    });

    it('should have breakpoint values in em units', () => {
      const breakpoint = cssVariables['--mantine-breakpoint-md'];
      if (breakpoint) {
        expect(breakpoint).toMatch(/^[\d.]+em$/);
      }
    });
  });
});
