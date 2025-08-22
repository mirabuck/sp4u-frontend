# Safe Passage 4 Ukraine Website Structure

This directory contains the source code for the Safe Passage 4 Ukraine website, organized by feature and purpose.

## Directory Structure

```
src/
├── components/           # UI Components
│   ├── donation/        # Donation-related components
│   ├── mission/         # Mission-related components
│   ├── engagement/      # Volunteer and contact components
│   ├── shared/          # Shared layout and UI components
│   └── islands/         # Interactive components (React/Svelte)
├── content/             # Static content and data
│   ├── impact/          # Impact statistics and stories
│   ├── programs/        # Program descriptions
│   └── mission/         # Mission statements
├── layouts/             # Page layouts
├── pages/               # Route pages
│   ├── donate/          # Donation pages
│   ├── programs/        # Program pages
│   ├── about/           # About us pages
│   ├── impact/          # Impact report pages
│   ├── get-involved/    # Volunteer and engagement pages
│   ├── transparency/    # Financial transparency pages
│   └── api/            # API endpoints
└── styles/             # Styling
    ├── base/           # Base styles
    ├── components/     # Component-specific styles
    └── theme/          # Theme variables and utilities
```

## Organization Philosophy

This structure is organized around key nonprofit priorities:

1. **Donation/Fundraising**: Primary focus for supporting our mission
2. **Mission & Impact**: Demonstrating effectiveness and transparency
3. **Programs**: Service delivery and program information
4. **Engagement**: Volunteer and community involvement
5. **Shared Resources**: Reusable components and styles

## Development Guidelines

- Place new components in their feature-specific directories
- Keep shared components in the shared directory
- Organize styles by purpose (base, components, theme)
- Place new pages in their appropriate feature directory
- Maintain README files in each directory for documentation
