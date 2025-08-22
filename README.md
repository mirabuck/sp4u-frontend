# Safe Passage 4 Ukraine - Frontend

This is the frontend repository for the Safe Passage 4 Ukraine website, split from the original monorepo.

## Overview

This Astro-based frontend provides:
- Multi-page website with donation functionality
- Responsive design with modern UI components
- Stripe payment integration
- Multi-language support (English/Ukrainian)
- Progressive Web App (PWA) capabilities
- SEO optimization

## Technology Stack

- **Framework**: Astro
- **UI Libraries**: React (for interactive components), Svelte (for cards)
- **Styling**: CSS with design tokens
- **Payment Processing**: Stripe
- **Testing**: Vitest
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone git@github.com:Safe-Passage-4-Ukraine/Website-Frontend.git
cd Website-Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:4321`

## Build and Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable components
│   ├── donation/   # Donation-related components
│   ├── mission/    # Mission and about components
│   ├── shared/     # Shared UI components
│   └── ui/         # Base UI components
├── content/        # Content and data
├── design-system/  # Design tokens and system
├── layouts/        # Page layouts
├── pages/          # Route pages
├── styles/         # Global styles and tokens
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

## Key Features

### Donation System
- Stripe integration for secure payments
- Multiple donation types (one-time, recurring)
- Miles donation program
- Thank you and confirmation pages

### Design System
- Consistent design tokens for colors, typography, spacing
- Reusable UI components
- Responsive design patterns

### Content Management
- Structured content for missions, programs, and impact
- Multi-language support
- SEO-optimized pages

### Performance
- Astro's island architecture for optimal loading
- Image optimization
- Progressive Web App features

## Environment Variables

Key environment variables (see `.env.example`):

- `PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- `STRIPE_SECRET_KEY`: Stripe secret key
- `PUBLIC_BACKEND_URL`: Backend API URL

## Testing

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## Docker Support

```bash
# Build Docker image
docker build -t sp4u-frontend .

# Run container
docker run -p 4321:4321 sp4u-frontend
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Related Repositories

- [Backend Repository](https://github.com/Safe-Passage-4-Ukraine/Website-Backend)

## License

This project is licensed under the MIT License - see the LICENSE file for details.