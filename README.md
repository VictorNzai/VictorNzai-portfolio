![Thumbnail ](images/Thumbnail.png)

# Victor Musembi - Portfolio Website

A modern and responsive portfolio website to showcase my projects, skills, and experiences. Built with Next.js and styled using Tailwind CSS, this portfolio provides a seamless user experience with smooth animations and an organized layout.

## Features

- **Responsive Design**: Optimized for all devices, including mobile, tablet, and desktop.
- **Dark Theme**: Provides a visually appealing dark theme.
- **Smooth Animations**: Utilizes Framer Motion for animations.

## Technologies Used

- **Next.js**: React framework for building static and dynamic websites.
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development.
- **Framer Motion**: Animation library for React to create smooth transitions and effects.
- **GitHub API**: Shows the repos listed in `githubRepos` in `config.js` (kept in sync with the pins on my GitHub profile).
- **EmailJS**: Sends messages from the contact form.

## Editing content

All site content (experience, projects, skills, contact details, featured repos) lives in `config.js`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.18 or later)
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/VictorNzai/VictorNzai-Portfolio.git
   ```

2. Navigate into the project directory:

   ```bash
   cd VictorNzai-Portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Add a `.env.local` with your EmailJS keys (needed for the contact form):

   ```bash
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```
