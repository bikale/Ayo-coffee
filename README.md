# Ayo Coffee - Premium Guji Specialty

![Hero Section](screenshots/hero.png)

A modern, responsive website for a premium Coffee Farm in the Guji Zone of Ethiopia. This project showcases the farm's story, products, and technical specifications, targeting international coffee importers and roasters.

## Features

- **Premium Design**: Earthy, authentic, and high-end aesthetic using a curated color palette.
- **Interactive Map**: Satellite view of the farm location in the Guji Highlands using Leaflet (OpenStreetMap/Esri).
- **Contact Form**: Fully functional contact form integrated with EmailJS for direct inquiries.
- **Responsive Layout**: Optimized for all devices, from mobile phones to large desktop screens.
- **Smooth Animations**: Engaging scroll animations and hover effects.

## Tech Stack

- **React**: Frontend framework (Vite).
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Lucide React**: Beautiful, consistent icons.
- **Leaflet**: Interactive maps.
- **EmailJS**: Client-side email sending.

## Screenshots

### About Section
![About Section](screenshots/about.png)

### Contact & Location
![Contact Section](screenshots/contact.png)

## Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/bikale/Ayo-coffee.git
    cd Ayo-coffee
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env` file in the root directory and add your EmailJS keys:
    ```env
    VITE_EMAILJS_SERVICE_ID=your_service_id
    VITE_EMAILJS_TEMPLATE_ID=your_template_id
    VITE_EMAILJS_PUBLIC_KEY=your_public_key
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

## License

All rights reserved. Ayo Coffee Farm.
