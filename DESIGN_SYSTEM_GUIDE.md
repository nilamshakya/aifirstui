# Design System Refactoring Guide

## Overview

This design system has been refactored to follow a **strict token-based approach** with zero hardcoded values, comprehensive MUI v5+ alignment, and mobile-first responsive behavior.

## Key Improvements

### 1. Enhanced Token System

All design tokens are centralized in `/src/app/theme/tokens.ts`:

#### Spacing Tokens
```typescript
spacing.xs      // 4px
spacing.sm      // 8px
spacing.md      // 12px
spacing.base    // 16px
spacing.lg      // 24px
spacing.xl      // 32px
spacing['2xl']  // 40px
spacing['3xl']  // 48px
spacing['4xl']  // 64px
spacing['5xl']  // 80px
```

#### Dimension Tokens
```typescript
dimensions.icon.xs      // 16px
dimensions.icon.sm      // 20px
dimensions.icon.md      // 24px
dimensions.icon.lg      // 32px
dimensions.icon.xl      // 40px
dimensions.icon['2xl']  // 48px
dimensions.icon['3xl']  // 56px
dimensions.icon['4xl']  // 64px

dimensions.avatar.xs    // 24px
dimensions.avatar.sm    // 32px
dimensions.avatar.md    // 40px
dimensions.avatar.lg    // 48px
dimensions.avatar.xl    // 56px
dimensions.avatar['2xl']// 64px

dimensions.progress.height.sm  // 4px
dimensions.progress.height.md  // 6px
dimensions.progress.height.lg  // 8px

dimensions.sidebar.width           // 280px
dimensions.sidebar.iconMinWidth    // 40px
dimensions.sidebar.iconMinWidthNested // 36px

dimensions.searchBar.maxWidth   // 600px
dimensions.content.maxWidth     // 800px
dimensions.chat.messageArea     // 500px
dimensions.swatch.height        // 80px
```

### 2. MUI Theme Integration

All spacing uses `theme.spacing()` function:

```typescript
// ❌ Bad - Hardcoded values
sx={{ p: 2, mb: 3, gap: 1 }}

// ✅ Good - Theme-based values
sx={{ 
  p: theme.spacing(2), 
  mb: theme.spacing(3), 
  gap: theme.spacing(1) 
}}
```

All dimensions use token values:

```typescript
// ❌ Bad - Hardcoded sizes
sx={{ width: 40, height: 40 }}

// ✅ Good - Token-based sizes
sx={{ 
  width: dimensions.avatar.md, 
  height: dimensions.avatar.md 
}}
```

### 3. Typography System

All typography uses MUI variants instead of hardcoded font sizes:

```typescript
// ❌ Bad - Hardcoded font size
sx={{ fontSize: '14px' }}

// ✅ Good - MUI typography variant
variant="body2"

// Or use theme typography
sx={{ ...theme.typography.body2 }}
```

### 4. Color System

All colors use theme palette instead of hex codes:

```typescript
// ❌ Bad - Hardcoded colors
sx={{ bgcolor: '#1976d2', color: '#ffffff' }}

// ✅ Good - Theme palette colors
sx={{ 
  bgcolor: theme.palette.primary.main, 
  color: theme.palette.primary.contrastText 
}}

// AI colors
sx={{ bgcolor: theme.palette.ai.primary }}
```

### 5. Responsive Behavior

All components implement mobile-first responsive design:

```typescript
// Mobile-first approach
sx={{
  p: { xs: theme.spacing(2), sm: theme.spacing(3) },  // 16px mobile, 24px tablet+
  width: { xs: '100%', md: dimensions.sidebar.width }, // Full width mobile, fixed tablet+
}}

// Conditional rendering based on breakpoints
const isMobile = useMediaQuery(theme.breakpoints.down('md'));
```

## Component Guidelines

### Layout Components

#### AppBar
- Uses `theme.zIndex.drawer + 1` for proper layering
- Responsive padding: `xs: spacing(2), sm: spacing(3)`
- Search bar has `maxWidth: dimensions.searchBar.maxWidth`

#### Sidebar
- Fixed width: `dimensions.sidebar.width`
- Icon spacing: `dimensions.sidebar.iconMinWidth`
- Mobile: Full drawer, Desktop: Permanent drawer

#### Content Area
- Responsive padding: `{ xs: theme.spacing(2), sm: theme.spacing(3) }`
- Max width constraints for readability: `maxWidth: dimensions.content.maxWidth`

### Card Components

```typescript
<Card sx={{ mb: theme.spacing(4) }}>
  <CardContent sx={{ p: theme.spacing(3) }}>
    <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
      Card Title
    </Typography>
    <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
      Card content
    </Typography>
  </CardContent>
</Card>
```

### AI Pattern Components

All AI-related components use:
- AI color: `theme.palette.ai.primary`
- AI gradient: `theme.palette.ai.gradient`
- Proper avatar sizing: `dimensions.avatar.*`
- Progress bars: `dimensions.progress.height.*`

## Migration Checklist

When creating new components:

- [ ] Replace all hardcoded pixel values with tokens
- [ ] Use `theme.spacing()` for all spacing
- [ ] Use MUI typography variants (h1-h6, body1, body2, caption)
- [ ] Use theme palette colors
- [ ] Use dimension tokens for fixed sizes
- [ ] Implement responsive breakpoints
- [ ] Test in light and dark modes
- [ ] Verify mobile, tablet, and desktop layouts

## Best Practices

### DO ✅

```typescript
// Use theme spacing
sx={{ p: theme.spacing(2) }}

// Use dimensions tokens
sx={{ width: dimensions.icon.lg }}

// Use MUI breakpoints
sx={{ display: { xs: 'none', sm: 'block' } }}

// Use theme palette
sx={{ color: theme.palette.text.secondary }}

// Use typography variants
<Typography variant="body2">
```

### DON'T ❌

```typescript
// Hardcoded pixels
sx={{ p: '16px' }}

// Magic numbers
sx={{ width: 40 }}

// Custom breakpoint values
sx={{ '@media (max-width: 600px)': {} }}

// Hex colors
sx={{ color: '#666666' }}

// Hardcoded font sizes
sx={{ fontSize: '14px' }}
```

## File Structure

```
/src/app/theme/
  ├── tokens.ts           # All design tokens
  └── theme.ts            # MUI theme configuration

/src/app/components/
  ├── Layout.tsx          # Main layout with AppBar
  └── Sidebar.tsx         # Navigation sidebar

/src/app/pages/
  ├── OverviewPage.tsx
  ├── foundations/
  │   ├── ColorsPage.tsx
  │   ├── TypographyPage.tsx
  │   ├── SpacingPage.tsx
  │   └── IconsPage.tsx
  ├── ai-patterns/
  │   ├── AIChatPage.tsx
  │   ├── SmartFormsPage.tsx
  │   ├── RecommendationCardsPage.tsx
  │   └── AITaskAssistantPage.tsx
  └── ...
```

## Import Pattern

```typescript
import { useTheme } from '@mui/material';
import { dimensions, spacing } from '../theme/tokens';

function MyComponent() {
  const theme = useTheme();
  
  return (
    <Box sx={{ 
      p: theme.spacing(2),
      width: dimensions.icon.lg 
    }}>
      ...
    </Box>
  );
}
```

## Theme Switching

All components support automatic theme switching:

```typescript
// Light mode specific
theme.palette.mode === 'light' ? theme.palette.grey[50] : theme.palette.background.default

// Dark mode adjustments are automatic through theme.palette
bgcolor: theme.palette.background.paper  // Adjusts automatically
```

## Accessibility

- All color combinations meet WCAG AA standards (4.5:1 for text)
- Typography scale ensures proper hierarchy
- Interactive elements have minimum 44x44 touch targets
- Proper semantic HTML with MUI components

## Performance

- Consistent token usage enables better CSS optimization
- Theme-based values leverage MUI's built-in memoization
- Responsive values compile to efficient media queries

---

## Summary

This refactored design system provides:
- ✅ Zero hardcoded values
- ✅ Complete MUI v5+ alignment
- ✅ Mobile-first responsive design
- ✅ Strict token-based approach
- ✅ Comprehensive theme support
- ✅ Scalable and maintainable architecture
