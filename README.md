# Woodly - A Wooden Furniture Store

Woodly is a modern, full-stack web application built with Next.js that allows users to browse and purchase wooden furniture. It features a clean, user-friendly interface and is packed with features to make finding new furniture a seamless experience.

## Live Demo

Check out the live demo of the application: [https://pawdopt1.netlify.app/](https://pawdopt1.netlify.app/)

The backend is deployed on Vercel and can be accessed at: [https://pawdopt-pearl.vercel.app](https://pawdopt-pearl.vercel.app)

## Features

*   **User Authentication:** Secure user authentication using NextAuth.js, with support for credentials and Google OAuth.
*   **Product Showcase:** A beautiful hero section with a swiper to showcase featured products.
*   **Product Listings:** Browse a list of all available products with their details.
*   **Product Details:** View more information about a specific product on a dedicated page.
*   **Add Products:** Authenticated users can add new products to the platform.
*   **Dashboard:** A user dashboard to manage their listings.
*   **Responsive Design:** The application is fully responsive and works on all devices.
*   **Toast Notifications:** Interactive toast notifications for a better user experience.
*   **Theme Controller:** Switch between light and dark themes.

## Technologies Used

*   **Frontend:**
    *   [Next.js](https://nextjs.org/) - React framework for server-side rendering and static site generation.
    *   [React](https://reactjs.org/) - A JavaScript library for building user interfaces.
    *   [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework.
    *   [daisyUI](https://daisyui.com/) - A component library for Tailwind CSS.
    *   [React Toastify](https://fkhadra.github.io/react-toastify/introduction) - For toast notifications.
    *   [Swiper](https://swiperjs.com/) - Modern touch slider.
*   **Backend:**
    *   [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction) - For creating API endpoints.
    *   [NextAuth.js](https://next-auth.js.org/) - For authentication.
    *   [MongoDB](https://www.mongodb.com/) - A NoSQL database for storing data.
*   **Deployment:**
    *   Frontend: [Netlify](https://www.netlify.com/)
    *   Backend: [Vercel](https://vercel.com/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v20 or higher)
*   pnpm

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your_username/woodly.git
    ```
2.  Install NPM packages
    ```sh
    pnpm install
    ```
3.  Create a `.env.local` file in the root of the project and add the following environment variables:

    ```env
    # MongoDB
    DATABASE_URL=your_mongodb_connection_string

    # NextAuth.js
    AUTH_SECRET=your_auth_secret
    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret
    
    # Base URL
    BASE_URL=http://localhost:3000
    ```

4.  Start the development server
    ```sh
    pnpm dev
    ```

## Available Scripts

In the project directory, you can run:

*   `pnpm dev`: Runs the app in the development mode.
*   `pnpm build`: Builds the app for production.
*   `pnpm start`: Starts the production server.
*   `pnpm lint`: Lints the code.

## API Endpoints

*   `POST /api/signup`: Creates a new user.
*   `GET /api/products`: Fetches all products.
*   `POST /api/products`: Adds a new product.
*   `GET /api/products/:id`: Fetches a single product by its ID.
