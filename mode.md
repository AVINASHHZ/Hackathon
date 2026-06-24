Implement a professional dark mode and light mode system for the StudyFlow AI landing page.

Requirements:

1. Theme Toggle
- Add a modern animated theme switch in the navbar
- Sun and moon icons
- Smooth transition between themes
- Save user preference in localStorage
- Automatically detect system theme on first visit

2. Light Theme
- Clean white backgrounds
- Soft gray secondary surfaces
- Excellent readability
- Modern educational SaaS appearance
- High contrast accessibility compliance

3. Dark Theme
- Premium dark background
- Layered dark surfaces
- Comfortable reading experience
- No pure black backgrounds
- Maintain premium AI product appearance

4. Theme Optimization
Ensure all elements adapt perfectly:
- Navbar
- Hero section
- Feature cards
- Buttons
- Inputs
- Icons
- Progress bars
- Statistics
- Footer
- Modals
- Shadows
- Borders
- Hover states
- Animations
- Background effects

5. Design System
Create a centralized CSS variable system:

Light Theme Variables:
- Primary colors
- Secondary colors
- Background colors
- Surface colors
- Text colors
- Border colors
- Shadow values

Dark Theme Variables:
- Equivalent dark-mode variables
- Proper contrast ratios
- Consistent branding

6. Transition Effects
- Smooth 300ms–500ms theme switching
- No flashing or layout shifts
- Smooth color interpolation
- Preserve current page position

7. Accessibility
- WCAG-compliant contrast ratios
- Visible focus states
- Proper readability in both modes
- Keyboard accessible toggle

Technical Requirements:
- Use CSS custom properties (variables)
- Use data-theme or theme class approach
- Store preference using localStorage
- Support system preference detection via prefers-color-scheme
- Generate complete implementation code
- Ensure every component is optimized for both themes without visual inconsistencies