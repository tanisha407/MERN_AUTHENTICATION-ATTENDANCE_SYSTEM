🧠 MERN Authentication + Face Recognition System Integration

A full-stack MERN authentication system integrated with a Tkinter-based Face Recognition desktop application.

After successful login and account verification in the web app, users can launch the Face Recognition Attendance System directly from their browser via a custom protocol (faceapp://launch).



🚀 Features

🔐 User Authentication

Register, Login, Logout
Password hashing with bcrypt
JWT-based authentication (access + refresh tokens)

✅ Account Verification

Email verification flow
Token-based validation

⚙️ Protected Routes

Backend: Express middleware for token validation
Frontend: Private React routes

🧩 FaceApp Integration

Launches a local desktop app using faceapp://launch
Displays fallback toast if app isn’t installed

💾 MongoDB Database

Stores users, tokens, and verification data

🎨 React Frontend

Context-based global auth state management
Toast notifications for user feedback



🚀 Overview

Component	        Description
Frontend	        React.js app with authentication, verification, and FaceApp integration
Backend	            Node.js + Express.js API for user management and authentication
Database	        MongoDB for storing user data and tokens
Desktop App	        Python Tkinter-based Face Recognition Attendance System (faceapp.exe)
Integration	        Launches the .exe via faceapp://launch after authentication



⚙️ How the Integration Works

User registers & verifies their account in the MERN app.

On successful authentication, the Get Started button becomes active.

When the user clicks Get Started, the frontend executes:

if (userData && userData.isAccountVerified) {
  window.location.href = 'faceapp://launch';
}


This triggers the FaceApp custom URI protocol (faceapp://) on the user’s system.

The protocol opens the Face Recognition .exe desktop app.

If the app isn’t installed, a toast message notifies the user.




FaceApp (External Project) ***********


faceapp-desktop/
│
├── dist/
│   └── faceapp.exe
├── project_images/
├── data/
├── face_recognition.py
├── student.py
├── train.py
├── attendance.py
├── developer.py
├── help.py
└── main.py   # Entry point (Face_Recognition_System)