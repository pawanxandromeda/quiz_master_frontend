# QuizMaster Design System

## Overview
A premium, ultra-professional educational platform with Apple-inspired aesthetics and beyond, featuring advanced design patterns and seamless user experience.

## Design Philosophy

### Beyond Apple
- **Sophistication**: Clean, minimalist interfaces with purposeful whitespace
- **Depth**: Layered shadows and glassmorphism for visual hierarchy
- **Fluidity**: Buttery-smooth animations with cubic-bezier easing
- **Refinement**: Consistent 2px borders, generous padding, rounded corners

## Color System

### Light Theme
- **Background**: Pure white with subtle warm tones
- **Foreground**: Deep charcoal with blue undertones (220 15% 12%)
- **Cards**: Off-white (98%) for subtle depth
- **Primary**: Dark slate (220 15% 18%)
- **Accent**: Light gray-blue (220 12% 92%)
- **Borders**: Soft gray-blue (220 10% 90%)

### Dark Theme
- **Background**: Rich dark blue-gray (220 20% 6%)
- **Foreground**: Crisp white-gray (220 5% 97%)
- **Cards**: Elevated dark surface (220 18% 9%)
- **Primary**: Near-white (220 5% 96%)
- **Accent**: Darker blue-gray (220 12% 16%)
- **Borders**: Subtle separators (220 12% 18%)

## Typography
- **Font**: Inter (system fallbacks: -apple-system, BlinkMacSystemFont, Segoe UI)
- **Weights**: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Tracking**: Tight (-0.015em to -0.025em for headings)
- **Line Height**: 150% for body, 120% for headings

## Spacing & Layout
- **Base Unit**: 4px (0.25rem)
- **Common Spacing**: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- **Container**: Max-width 7xl (1280px) with responsive padding
- **Grid Gaps**: 24px (6) for cards, 32px (8) for sections

## Components

### Cards
- **Style**: `premium-card` class
- **Background**: Glass effect with backdrop blur (24px)
- **Borders**: 2px solid with reduced opacity
- **Border Radius**: 24px (rounded-3xl)
- **Shadow**: Layered elevation system
- **Hover**: Lift effect (translateY -4px) + enhanced shadow

### Buttons
- **Primary**: Dark background, white text, bold shadow
- **Secondary**: Outline style with glass effect
- **Ghost**: Transparent, hover accent background
- **Sizes**: sm, md, lg with consistent padding
- **Border Radius**: 16px (rounded-2xl)
- **Hover**: Scale 1.05, enhanced shadow
- **Active**: Scale 0.95

### Inputs & Forms
- **Border**: 2px solid
- **Border Radius**: 16px (rounded-xl)
- **Background**: Semi-transparent with backdrop blur
- **Focus**: Ring effect with primary color
- **Padding**: Generous (12px vertical, 16px horizontal)

### Sidebar Navigation
- **Width**: 256px (64 in Tailwind units)
- **Background**: Card color with glass effect
- **Border**: 2px solid on right edge
- **Active State**: Primary background with shadow
- **Hover**: Accent background + slide right (4px)
- **Icons**: 20px with consistent spacing

## Animations

### Timing Functions
- **Fast**: 180ms cubic-bezier(0.4, 0, 0.2, 1)
- **Base**: 300ms cubic-bezier(0.4, 0, 0.2, 1)
- **Slow**: 450ms cubic-bezier(0.4, 0, 0.2, 1)
- **Spring**: 600ms cubic-bezier(0.34, 1.56, 0.64, 1)

### Motion Patterns
- **Fade In**: Opacity 0→1, translateY 20px→0
- **Scale In**: Scale 0.9→1, opacity 0→1
- **Stagger**: 80-100ms delay between children
- **Hover Lift**: translateY -4px to -8px
- **Icon Rotation**: 360deg on hover (600ms)

### Framer Motion Variants
```javascript
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } }
};
```

## Glassmorphism Effects

### Glass (Standard)
- **Background**: 65% opacity
- **Backdrop Blur**: 24px
- **Saturation**: 140%
- **Border**: Semi-transparent edge

### Glass Strong
- **Background**: 65% opacity
- **Backdrop Blur**: 40px
- **Saturation**: 180%
- **Use**: Navbar, sidebar, modals

## Shadow System

### Elevation Levels
- **sm**: Subtle depth (2px blur, 12px spread)
- **md**: Standard cards (4px blur, 20px spread)
- **lg**: Prominent elements (10px blur, 40px spread)
- **xl**: Modals, popovers (25px blur, 70px spread)

### Implementation
All shadows use layered approach with multiple shadow declarations for depth.

## Iconography
- **Library**: Lucide React
- **Sizes**: 16px (sm), 20px (md), 24px (lg), 32px (xl)
- **Stroke Width**: 2 (consistent)
- **Style**: Rounded, minimalist
- **Animation**: Rotate, scale on interaction

## Responsive Design

### Breakpoints
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

### Mobile Considerations
- Sidebar collapses to hamburger menu (<1024px)
- Grid columns reduce on smaller screens
- Touch-friendly targets (minimum 44px)
- Larger padding on mobile

## Accessibility
- **Contrast Ratios**: WCAG AA compliant
- **Focus States**: Visible ring indicators
- **Keyboard Navigation**: Full support
- **ARIA Labels**: Proper semantic HTML
- **Motion Reduction**: Respects prefers-reduced-motion

## Best Practices

### Do's
✓ Use consistent spacing from the 4px system
✓ Apply motion to enhance UX, not distract
✓ Maintain clear visual hierarchy
✓ Use semantic HTML elements
✓ Test in both light and dark modes
✓ Implement proper loading states

### Don'ts
✗ Mix inconsistent border radii
✗ Over-animate (keep it subtle)
✗ Use pure black backgrounds in dark mode
✗ Neglect hover/active states
✗ Create visual clutter
✗ Ignore accessibility guidelines

## File Structure
```
src/
├── components/
│   ├── AppLayout.tsx          # Wrapper for app pages
│   ├── Navbar.tsx             # Landing page navigation
│   ├── Sidebar.tsx            # App navigation with theme toggle
│   └── ui/                    # Shadcn components
├── contexts/
│   └── ThemeContext.tsx       # Theme management
├── pages/
│   ├── Landing.tsx            # Marketing homepage
│   ├── About.tsx              # Company information
│   ├── Contact.tsx            # Contact form
│   ├── Dashboard.tsx          # Main app interface
│   ├── SignIn.tsx             # Authentication
│   └── SignUp.tsx             # Registration
└── index.css                  # Global styles & design tokens
```

## Theme Toggle
- **Location**: Sidebar (for app pages)
- **Icon**: Moon/Sun with smooth transition
- **Persistence**: localStorage
- **Animation**: Fade between icons
- **Size**: Consistent with nav items

## Performance
- **Animations**: GPU-accelerated (transform, opacity)
- **Images**: Lazy loading from Pexels
- **Fonts**: Preloaded with font-display: swap
- **Bundle**: Code splitting for routes
- **Build Time**: ~4-6 seconds

## Unique Features
1. **Advanced Glassmorphism**: Multi-layer backdrop effects
2. **Intelligent Shadows**: Contextual depth based on element importance
3. **Micro-interactions**: Icon rotations, hover lifts, button feedback
4. **Stagger Animations**: Sequential reveals for lists/grids
5. **Persistent Animations**: Infinite rotations for special elements
6. **Professional Polish**: 2px borders everywhere for crisp edges
7. **Premium Feel**: Generous spacing, thoughtful typography
