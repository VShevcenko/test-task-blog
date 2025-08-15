# Test Task Blog

A modern, full-stack blog application built with Next.js 15, TypeScript, and Firebase. Features include user authentication, blog post creation, real-time data fetching, and responsive design.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15, React 18, TypeScript
- **State Management**: Redux Toolkit for global state management
- **Data Fetching**: SWR for efficient data fetching and caching
- **Authentication**: Firebase Auth with email/password
- **Database**: Firestore for real-time data storage
- **UI Components**: Material-UI (MUI) with responsive design
- **Form Validation**: Zod schema validation with React Hook Form
- **Mobile First**: Responsive design optimized for all devices
- **SSR Ready**: Server-side rendering capabilities

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Material-UI (MUI), Emotion
- **State Management**: Redux Toolkit, React Redux
- **Data Fetching**: SWR
- **Forms**: React Hook Form, Zod validation
- **Backend**: Firebase (Auth, Firestore)
- **Build Tool**: Next.js built-in bundler

## 📁 Project Structure

```
test-task-blog/
├── src/
│   ├── app/                 # Next.js 15 app router
│   │   ├── blog/           # Blog listing and individual posts
│   │   ├── create-post/    # Create new post page
│   │   ├── login/          # User login page
│   │   ├── register/       # User registration page
│   │   ├── profile/        # User profile page
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # Reusable UI components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── BlogCard.tsx    # Blog post card
│   │   ├── LoginForm.tsx   # Login form
│   │   ├── RegisterForm.tsx # Registration form
│   │   ├── Providers.tsx   # Redux provider
│   │   ├── ThemeRegistry.tsx # MUI theme provider
│   │   └── AuthInitializer.tsx # Auth state initialization
│   ├── hooks/              # Custom React hooks
│   │   ├── useAuth.ts      # Authentication hook
│   │   └── useBlog.ts      # Blog operations hook
│   ├── lib/                # Utility libraries
│   │   └── firebase.ts     # Firebase configuration
│   ├── store/              # Redux store configuration
│   │   ├── index.ts        # Store setup
│   │   ├── slices/         # Redux slices
│   │   │   ├── authSlice.ts # Authentication state
│   │   │   └── blogSlice.ts # Blog posts state
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # Main type definitions
│   └── validation/         # Zod validation schemas
│       └── schemas.ts      # Form validation schemas
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd test-task-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Firebase Setup**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or select existing one
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Go to Project Settings → General → Your apps
   - Click on the web app icon (</>) to see the config
   - Copy the configuration to `src/lib/firebase.ts`

4. **Environment Variables** (Optional)
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 📱 Features Overview

### Authentication
- User registration with email/password
- User login/logout
- Protected routes
- Persistent authentication state

### Blog Management
- Create, read, update, delete blog posts
- Rich text content support
- Tag-based categorization
- Featured images
- Read time estimation

### User Experience
- Responsive design for all devices
- Search and filter functionality
- Real-time data updates
- Loading states and error handling
- Modern Material Design UI

### Performance
- SWR for efficient data fetching
- Redux Toolkit for optimized state management
- Next.js 15 app router for better performance
- TypeScript for type safety

## 🎨 Customization

### Theme
The app uses a custom MUI theme defined in `src/components/ThemeRegistry.tsx`. You can modify:
- Color palette
- Typography scales
- Component styles
- Breakpoints

### Styling
- Global styles in `src/app/globals.css`
- Component-specific styles using MUI's `sx` prop
- Responsive design using MUI breakpoints

## 🔒 Security Features

- Firebase Authentication
- Protected routes
- Input validation with Zod
- Secure API endpoints
- User authorization checks

## 📊 Database Schema

### Users Collection
```typescript
{
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  createdAt: Date;
}
```

### Posts Collection
```typescript
{
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  authorName: string;
  publishedAt: Date;
  updatedAt: Date;
  tags: string[];
  featuredImage?: string;
  readTime: number;
}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables
4. Deploy automatically

### Other Platforms
- Netlify
- Firebase Hosting
- AWS Amplify
- Any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the Firebase configuration
2. Verify all dependencies are installed
3. Check the browser console for errors
4. Ensure Firebase services are enabled

## 🔮 Future Enhancements

- Social authentication (Google, Facebook)
- Rich text editor for posts
- Comment system
- User profiles and avatars
- Post categories and series
- Analytics and insights
- Email notifications
- Dark mode toggle
- Internationalization (i18n)
