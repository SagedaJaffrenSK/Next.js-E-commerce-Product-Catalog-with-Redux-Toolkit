### Next.js E-Commerce Product Catalog
- A production-ready multi-page E-Commerce Product Catalog built using Next.js (Pages Router), Redux Toolkit, and Docker.
- The application implements server-side rendering, server-side pagination, debounced search, and robust global state management for cart and wishlist.

### Tech Stack
- Next.js 14 (Pages Router)
- Redux Toolkit
- React Redux
- Axios
- SWR
- Tailwind CSS
- React Toastify
- Docker & Docker Compose
- FakeStoreAPI

### Architecture Overview

# Rendering Strategy
- products uses getServerSideProps for full Server-Side Rendering.
- Initial HTML includes rendered product data for SEO and performance.
- /products/[id] dynamically renders product details server-side.

# State Management
- Global state managed using Redux Toolkit:
- cart slice
- wishlist slice
- State persistence implemented via store.subscribe() with localStorage.

# Pagination
- 10 products per page
- Implemented server-side inside getServerSideProps
- Uses URL query parameter: ?page=2

# Filtering
- Category filtering via URL query:
- /products?category=electronics

# Debounced Search
- 300ms debounce
- ## Search count and last search term exposed for verification: window.getDebounceStatus()

# SEO
## Product detail pages dynamically generate:

### Local Development

## Install dependencies:
- npm install

## Start development server:
- npm run dev

# Open: http://localhost:3000

### Docker Setup 

- Build and run: docker-compose up --build

- Run in background: docker-compose up --build -d

- Stop: docker-compose down

### Health Check

- Health endpoint: http://localhost:3000/api/health
- Docker healthcheck verifies container status automatically.

- To verify: docker-compose ps
- Container status should show:
# (healthy)
