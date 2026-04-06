# Farm Fresh Connect

Farm Fresh Connect is a modern, high-performance marketplace platform designed to bridge the gap between local farmers and consumers. The application provides a seamless interface for browsing fresh produce, viewing detailed product information, and managing user authentication for a personalized experience.

## Project Overview

The platform is built with a focus on speed, scalability, and user experience. It leverages a modern technology stack to ensure a responsive and reliable marketplace environment. Farm Fresh Connect enables farmers to showcase their products directly to a wide audience, while providing consumers with access to fresh, high-quality goods.

## Core Features

- User Authentication: Secure sign-up and login functionality powered by Supabase.
- Product Marketplace: A dynamic catalog of available fresh produce with filtering and search capabilities.
- Detailed Product Views: In-depth information for each product including pricing, origin, and descriptions.
- Responsive Design: A fully adaptive interface that works across desktop, tablet, and mobile devices.
- State Management: Efficient data handling and caching using TanStack Query.
- Modern UI/UX: A professional interface built with Tailwind CSS and Radix UI components.

## Technology Stack

- Frontend: React 18 with TypeScript
- Build Tool: Vite
- Styling: Tailwind CSS
- UI Components: Shadcn UI (Radix UI primitives)
- Backend/Database: Supabase (PostgreSQL, Auth, Storage)
- Data Fetching: TanStack Query (React Query)
- Routing: React Router DOM
- Icons: Lucide React

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- Bun or npm/pnpm/yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd farm-fresh-connect
   ```

2. Install dependencies:
   ```bash
   bun install
   # or
   npm install
   ```

3. Configure environment variables:
   Create a .env file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
   ```bash
   bun dev
   # or
   npm run dev
   ```

## Available Scripts

- dev: Starts the development server.
- build: Compiles the project for production.
- lint: Runs ESLint for code quality checks.
- preview: Previews the production build locally.
- test: Runs unit tests using Vitest.

## Deployment

The project is configured for seamless deployment on Vercel. A vercel.json file is included in the root directory to handle Single Page Application (SPA) routing by redirecting all requests to index.html.

To deploy:
1. Connect your repository to Vercel.
2. Select the Vite framework preset.
3. Configure your environment variables in the Vercel dashboard.
4. Deploy.

## Project Structure

- /src/components: Reusable UI components.
- /src/contexts: React context providers (e.g., Authentication).
- /src/hooks: Custom React hooks for business logic.
- /src/pages: Main application views and routes.
- /src/lib: Utility functions and third-party library configurations.
- /supabase: Database schemas and edge functions.

## Contribution Guidelines

Contributions are welcome. Please follow the standard workflow:
1. Fork the repository.
2. Create a feature branch.
3. Commit your changes with professional, descriptive messages.
4. Push to the branch.
5. Open a Pull Request.

## License

This project is licensed under the MIT License.
