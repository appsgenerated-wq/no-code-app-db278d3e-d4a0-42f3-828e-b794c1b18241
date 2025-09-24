# FlavorFiesta - Recipe Sharing Web App

This is a full-stack React application built with a Manifest-powered backend. It allows users to discover, create, and share recipes.

## Features

- **User Authentication**: Secure user registration and login.
- **Recipe Management**: Create, read, update, and delete recipes.
- **Image Uploads**: Users can upload images for their recipes.
- **Community Reviews**: Users can rate and review recipes.
- **Responsive Design**: A professional, mobile-first design built with Tailwind CSS.
- **Startup-Ready Landing Page**: A beautiful, conversion-focused landing page.

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd <repository_directory>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add the following:
   ```
   VITE_APP_ID=FlavorFiesta
   VITE_API_URL=https://no-code-platform-backend-for-generated.onrender.com/api
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Backend (Manifest)

The backend is defined by the `manifest.yml` file. It automatically generates a REST API with the following entities:
- `User`: Manages user accounts and authentication.
- `Recipe`: Stores recipe details, including ingredients, instructions, and an image URL.
- `Review`: Stores user reviews and ratings for recipes.

This schema can be deployed to a Manifest-compatible backend service to power the application.
