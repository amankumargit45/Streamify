# Streamify – Real-Time Language Exchange Platform

**Streamify** is a real-time language exchange platform that helps people connect, communicate and practise different languages through messaging and video calls.

Users can create profiles, connect with friends, exchange messages and communicate through video calls with multilingual AI-powered live captions.

## 🚀 Live Demo

[Streamify – Live Application](https://streamify-m2bm.onrender.com)

## 📌 About This Project

Streamify is a full-stack web application built using React, Node.js, Express and MongoDB. The project is based on an existing open-source reference that I extended and customized.

My contributions include:
- Customized the application and its frontend experience.
- Implemented and integrated the Friends page and its navigation.
- Worked on authentication, onboarding and protected application routes.
- Integrated Groq AI-powered multilingual captions for live video calls.
- Worked on real-time messaging and video calling integrations.
- Improved the application flow and resolved frontend integration issues.
- Deployed the application using Render.

## ✨ Key Features

- **User Authentication:** Secure signup and login using JWT and bcrypt.js.
- **User Onboarding:** Create profiles with profile pictures, native language, learning language and bio.
- **Friends System:** Send and manage friend requests.
- **Real-Time Chat:** Communicate with friends using Stream Chat.
- **Video Calling:** Make video calls using Stream Video SDK.
- **AI-Powered Captions:** Groq AI integration for multilingual captions during live calls.
- **Notifications:** Stay updated with friend requests and notifications.
- **Responsive Interface:** User-friendly application interface.
- **State Management:** Zustand and TanStack Query for managing application state and server data.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Zustand
- TanStack Query
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

**Third-Party Integrations**
- Stream Chat SDK
- Stream Video SDK
- Groq API

**Deployment**
- Render
- GitHub

## 🧠 Hardest Problem I Solved

One of the challenging parts was integrating real-time video communication with multilingual AI-powered captions. I worked on connecting the communication flow with the Groq API so that captions could support users communicating across different languages.

Another challenge was handling frontend navigation, authentication states and integration between different application components.

## 🔮 Future Improvements

- Improve accessibility and mobile responsiveness.
- Add more language support.
- Improve error handling and loading states.
- Optimize real-time communication performance.
- Add more personalized language-learning features.

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/amankumargit45/Streamify.git
cd Streamify
```

### 2. Install Dependencies

Install the frontend dependencies:

```bash
cd frontend
npm install
```

Install the backend dependencies in a separate terminal:

```bash
cd backend
npm install
```

### 3. Environment Variables

Create the required `.env` files for the frontend and backend.

Configure the MongoDB connection, JWT secret, Stream API credentials and other required API keys according to the project's environment configuration.

Do not commit `.env` files or expose any private credentials.

### 4. Run the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🤖 AI Tools Used

- **ChatGPT:** Used for understanding technical concepts, debugging assistance and improving documentation.
- **Groq API:** Integrated for AI-powered multilingual live captions.

*All AI tools and their usage should reflect the tools actually used during development.*

## 👨‍💻 Developer

**Aman Kumar Gupta**

- GitHub: [amankumargit45](https://github.com/amankumargit45)
- LinkedIn: [Aman Kumar Gupta](https://www.linkedin.com/in/aman-kumar-gupta-0494782aa/)

## 🙏 Acknowledgements

This project was inspired by the open-source Streamify project by [Burak Orkmez](https://github.com/burakorkmez/streamify-video-calls).

I extended and customized the reference project with additional functionality and integrations as part of my learning and development journey.
