# NextBlog - Full-Stack Next.js 16 Blog Platform

A comprehensive blog platform showcasing all 11 Next.js features in a cohesive application. Built with Next.js 16, TypeScript, Tailwind CSS, NextAuth.js, Prisma, and MySQL — wrapped in an **editorial cinema** design with a Three.js hero stage, WebGL film grain, and an Auto/Light/Dark theme system.

## 🚀 Features

### All 11 Next.js Features Implemented:

1. ✅ **App Router** - Modern routing with the app directory
2. ✅ **Pages Router** - Legacy routing with pages directory (for comparison)
3. ✅ **Dynamic Routes** - Route parameters like `/blog/[slug]`
4. ✅ **Server Components** - Default components that render on server
5. ✅ **Client Components** - Interactive components with "use client"
6. ✅ **API Routes / Route Handlers** - REST API endpoints
7. ✅ **Server-Side Rendering (SSR)** - Dynamic data fetching per request
8. ✅ **Static Generation (SSG)** - Pre-rendered static pages
9. ✅ **Middleware** - Request interception, auth checks
10. ✅ **Authentication** - Login system with NextAuth.js (credentials + OAuth)
11. ✅ **Deployment** - Docker + Vercel configuration

### Editorial Cinema (design system):

- 🎞️ **Three.js hero stage** - A live, pointer-reactive 3D projection plane with GLSL lighting, a floating film gate, and projector dust.
- 🌾 **WebGL film grain** - A full-viewport, theme-aware shader rendering 24fps analog grain, soft vignette, and a projector glow that follows the cursor.
- 🎬 **Motion choreography** - GSAP + Lenis smooth scrolling, opening-title reveals, stagger-on-scroll, and cross-dissolve route transitions.
- 🌗 **Auto / Light / Dark themes** - System-aware, persisted in `localStorage`, zero flash on load, live OS sync, and cross-tab sync.
- 🍿 **Screening mode** - 2.39:1 letterboxing and a film-title header on story pages.
- ♿ **Graceful fallbacks** - `prefers-reduced-motion` stands down all motion/WebGL, and WebGL failures fall back to a static photograph.

## 🛠️ Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3 + OKLCH CSS custom properties
- **3D & Motion**: Three.js, GSAP (ScrollTrigger), Lenis
- **Authentication**: NextAuth.js v5 (credentials + Google/GitHub OAuth)
- **Database**: Prisma ORM v5 + MySQL
- **Deployment**: Docker, Vercel
- **Password Hashing**: bcryptjs

## 📁 Project Structure

```
nextblog/
├── src/
│   ├── app/                    # App Router (main application)
│   │   ├── (auth)/            # Route group for auth pages
│   │   │   ├── login/         # Login page (Client Component)
│   │   │   └── register/      # Registration page (Client Component)
│   │   ├── blog/              # Blog routes
│   │   │   ├── [slug]/        # Dynamic route (SSR)
│   │   │   └── page.tsx       # Blog list (SSR)
│   │   ├── admin/             # Protected admin routes
│   │   │   ├── posts/         # Post management
│   │   │   └── _actions/      # Server Actions
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # NextAuth endpoints
│   │   │   └── posts/         # Posts API
│   │   ├── layout.tsx         # Root layout (theme init + cinema shell)
│   │   └── page.tsx           # Home page (SSR)
│   ├── pages/                 # Pages Router (minimal examples)
│   │   ├── home.tsx           # Pages Router home
│   │   ├── legacy/            # Legacy routing examples
│   │   ├── _app.tsx
│   │   └── _document.tsx
│   ├── components/            # Reusable components
│   │   ├── cinema/            # WebGL backdrop, 3D hero stage, theme-aware motion
│   │   ├── ui/                # Base UI components
│   │   ├── layout/            # Header, Footer, ThemeToggle
│   │   └── features/          # Feature-specific components
│   ├── lib/                   # Utilities
│   │   ├── prisma.ts          # Prisma Client
│   │   ├── auth-utils.ts      # Auth utilities
│   │   └── utils.ts           # General utilities
│   ├── auth.ts                # NextAuth configuration
│   └── proxy.ts               # Route protection middleware
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed data script
├── Dockerfile                 # Docker configuration
├── docker-compose.yml         # Docker Compose for local dev
└── vercel.json                # Vercel deployment config
```

## 🚦 Getting Started

### Prerequisites

- Node.js 20.9+ installed
- MySQL database (or use Docker Compose)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Amiru-dev/NextBlog.git
   cd NextBlog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the project root with your configuration:
   ```env
   DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
   AUTH_SECRET="your-secret-key-generate-with-openssl-rand-base64-32"
   AUTH_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Run Prisma migrations
   npx prisma migrate dev --name init

   # Generate Prisma Client
   npx prisma generate

   # (Optional) Seed the database with sample data
   npm run db:seed
   ```

5. **Generate AUTH_SECRET**
   ```bash
   # Using OpenSSL (if available)
   openssl rand -base64 32

   # Or using Node.js
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```
   Copy the output and set it as `AUTH_SECRET` in your `.env` file.

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🐳 Docker Setup

### Using Docker Compose (Recommended for Local Development)

1. **Build and start the containers**
   ```bash
   docker-compose up --build
   ```

2. **The application will be available at** http://localhost:3000

3. **Stop the containers**
   ```bash
   docker-compose down
   ```

### Building Docker Image Only

```bash
docker build -t nextblog .
docker run -p 3000:3000 -e DATABASE_URL="your-db-url" -e AUTH_SECRET="your-secret" nextblog
```

## 🌐 Deployment

### Vercel Deployment

1. **Push your code to GitHub**
2. **Import the project in Vercel**
3. **Configure environment variables** in Vercel dashboard:
   - `DATABASE_URL`
   - `AUTH_SECRET`
   - `AUTH_URL`
   - (Optional) OAuth provider credentials

### Self-Hosting with Docker

1. **Build the image**
   ```bash
   docker build -t nextblog .
   ```

2. **Run the container**
   ```bash
   docker run -p 3000:3000 \
     -e DATABASE_URL="mysql://user:pass@host:port/db" \
     -e AUTH_SECRET="your-secret" \
     -e AUTH_URL="https://your-domain.com" \
     nextblog
   ```

## 🌐 Access Points

- **Home**: http://localhost:3000
- **Blog**: http://localhost:3000/blog
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Admin Dashboard**: http://localhost:3000/admin (requires login)
- **Pages Router Example**: http://localhost:3000/home

## 📸 Screenshots

### Home — Light

![NextBlog home page in light mode](./screenshots/home.png)

### Home — Dark

![NextBlog home page in dark mode with the interactive 3D stage](./screenshots/home-dark.png)

### Journal

![Blog list](./screenshots/blog.png)

### Post detail

![Post detail](./screenshots/post.png)

### Screening mode

![Post detail in dark screening mode with 2.39:1 letterboxing](./screenshots/screening.png)

### Login

![Login page](./screenshots/login.png)

### Register

![Register page](./screenshots/register.png)

### Admin dashboard

![Admin dashboard](./screenshots/admin.png)

### Admin posts

![Admin posts](./screenshots/admin-posts.png)


## 📝 Usage

### Themes & film presentation

- Use the **Auto / Light / Dark** control in the header to cycle themes. **Auto** follows your OS preference live and stays in sync across open tabs.
- The palette is applied by a small inline script before first paint, so reloading never flashes the wrong theme.
- On any story page, press **Screening mode** to enter a 2.39:1 letterboxed presentation with a black film-title header. Press **Exit screening** to leave.
- Every motion effect (film grain, reveals, smooth scroll, the 3D stage) automatically stands down when the system **Reduce motion** preference is enabled.

### Authentication

- **Register**: Create an account at `/register`
- **Login**: Sign in at `/login` with:
  - Email/password (credentials)
  - Google OAuth (if configured)
  - GitHub OAuth (if configured)

**Test Credentials** (from seed data):
- Email: demo@example.com
- Password: password123

### Blog Management

1. **Create a Post**:
   - Go to `/admin`
   - Click "Create New Post"
   - Fill in title, content, and publish status

2. **View Posts**:
   - Public posts at `/blog`
   - Individual posts at `/blog/[slug]`

3. **Admin Dashboard**:
   - Manage posts at `/admin/posts`
   - Protected by authentication

### API Endpoints

- `GET /api/posts` - Get all published posts
- `POST /api/posts` - Create a new post (requires auth)
- `GET /api/posts/[id]` - Get a single post
- `PUT /api/posts/[id]` - Update a post (requires auth)
- `DELETE /api/posts/[id]` - Delete a post (requires auth)

## 🔧 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:seed      # Seed database with sample data
```

## 📊 Database Schema

### User
- `id` - Primary key
- `name` - User name
- `email` - Unique email
- `passwordHash` - Hashed password
- `role` - User role (default: "user")
- `createdAt`, `updatedAt` - Timestamps

### Post
- `id` - Primary key
- `title` - Post title
- `content` - Post content
- `slug` - URL-friendly slug (unique)
- `published` - Published status
- `authorId` - Foreign key to User
- `createdAt`, `updatedAt` - Timestamps

### Comment
- `id` - Primary key
- `content` - Comment content
- `postId` - Foreign key to Post
- `authorId` - Foreign key to User
- `createdAt` - Timestamp

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT-based session management
- Protected routes with middleware
- OAuth support (Google, GitHub)
- Environment variable protection
- SQL injection prevention (Prisma ORM)

## 🧪 Testing the Features

### App Router vs Pages Router
- **App Router**: Visit `/blog` to see modern routing
- **Pages Router**: Visit `/home` to see legacy routing

### Server vs Client Components
- **Server Components**: Blog list, individual posts (default)
- **Client Components**: Login, Register forms (with "use client")

### SSR vs SSG
- **SSR**: App Router pages (`/`, `/blog`, `/blog/[slug]`) - rendered per request
- **SSG**: Pages Router demos (`/home`, `/legacy/blog/[slug]`) - pre-rendered at build time

### Middleware Protection
- Try accessing `/admin` without logging in - redirects to `/login`
- Try accessing `/login` while logged in - redirects to `/admin`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

ISC

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- NextAuth.js for authentication
- Prisma for the excellent ORM
- Tailwind CSS for the utility-first CSS framework
