# PopX - Authentication & Account Management System

A modern, pixel-perfect authentication and account management system built with Next.js, React, and Tailwind CSS. Features include user registration, login, and account settings with a clean, professional UI.

## Features

- **Welcome Landing Page**: Introduction to PopX with clear call-to-action buttons
- **User Registration (Sign Up)**: Complete signup form with validation
- **User Login**: Simple email and password authentication
- **Account Settings**: View and manage user profile information
- **Authentication System**: Session-based authentication with localStorage persistence
- **Responsive Design**: Fully responsive across all device sizes
- **Floating Labels**: Modern floating label design for form fields

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Authentication**: Custom Auth Context (Client-side with localStorage)
- **Fonts**: Geist (Sans & Mono)

## Project Structure

```
app/
├── page.tsx                 # Welcome/Landing page
├── login/
│   └── page.tsx            # Login page
├── signup/
│   └── page.tsx            # Sign up page
├── settings/
│   └── page.tsx            # Account settings page
├── context/
│   └── auth-context.tsx    # Authentication context provider
├── layout.tsx              # Root layout with AuthProvider
├── globals.css             # Global styles and design tokens
└── public/
    └── woman-avatar-profile.jpg  # Default user avatar
```

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Steps

1. **Clone or download the project**
   ```bash
   cd popx-auth-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## Login Steps

### First Time Users - Sign Up

1. **Start at Welcome Page** (`http://localhost:3000`)
   - You'll see the PopX welcome screen with two options:
     - "Create Account" (Purple button)
     - "Already Registered? Login" (Light purple button)

2. **Click "Create Account"**
   - Redirects to `/signup` page
   - You'll see the signup form with the following fields:

3. **Fill in Registration Form**
   - **Full Name**: Enter your complete name (e.g., "John Doe")
   - **Phone Number**: Enter your phone number (e.g., "+1 (555) 123-4567")
   - **Email Address**: Enter your email (e.g., "john@example.com")
   - **Password**: Create a secure password
   - **Company Name**: Enter your company name (e.g., "Tech Corp")
   - **Are you an Agency?**: Select "Yes" or "No" using the radio buttons

4. **Submit Registration**
   - Click the purple "Create Account" button
   - Your account is created and stored in browser localStorage
   - **You are automatically logged in and redirected to Account Settings page**

### Existing Users - Login

1. **Start at Welcome Page** (`http://localhost:3000`)

2. **Click "Already Registered? Login"**
   - Redirects to `/login` page
   - You'll see the login form with two fields:

3. **Enter Login Credentials**
   - **Email Address**: Enter your registered email
   - **Password**: Enter your password
   - Labels float above the input fields with purple text

4. **Submit Login**
   - Click the gray "Login" button
   - If credentials are valid:
     - You are logged in and redirected to `/settings` (Account Settings page)
   - Session is stored in browser localStorage

### Access Account Settings

**After Successful Login/Registration:**

1. Navigate to `/settings` or the page will auto-redirect
2. You'll see your account information:
   - User avatar with camera icon overlay
   - Name (e.g., "Merry Doe")
   - Email (e.g., "Merry@Gmail.Com")
   - Account description/bio

3. **Logout**
   - Click the "Logout" button
   - Session is cleared from localStorage
   - You're redirected back to the welcome page

## Authentication Flow

```
Welcome Page (/)
    ↓
    ├─→ Create Account Button → Sign Up Page (/signup)
    │                              ↓
    │                         Fill Form → Create Account
    │                              ↓
    │                         Auto Login → Settings Page
    │
    └─→ Login Button → Login Page (/login)
                            ↓
                       Enter Credentials → Login
                            ↓
                       Settings Page (/settings)
                            ↓
                         Logout → Back to Welcome
```



### Colors
- **Primary**: Purple (#7c3aed)
- **Light Purple**: #e9d5ff (for secondary buttons)
- **Gray**: #f3f4f6 (background)
- **Text**: #000000 (titles), #6b7280 (descriptions)

### Typography
- **Headings**: Geist Sans (Bold)
- **Body**: Geist Sans (Regular)
- **Floating Labels**: Purple text, 12px font size


## Form Validation Notes

**Current Implementation:**
- Email field accepts any input (basic validation)
- Password field accepts any input (no length requirements)
- All fields are required for signup
- Login checks localStorage for matching credentials

**For Production:**
- Implement server-side validation
- Add email verification
- Use secure authentication (OAuth, JWT tokens)
- Hash passwords with bcrypt
- Implement backend database

## Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Environment Variables

Currently, no environment variables are required for development. For production, add:

```
NEXT_PUBLIC_API_URL=your_api_url
DATABASE_URL=your_database_url
```


