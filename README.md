# EventMaker — Event Reservation System

▶️ [Watch full demo on YouTube](https://youtu.be/rtcupMExBKc)

## Description

EventMaker is a full-stack event reservation system developed as a university project at the University of Costa Rica by a team of 4 developers. The platform allows clients to browse event venues, rooms, and services, make reservations, and process payments. Administrators can manage resources, availability, and bookings through a dedicated dashboard.

## Tech Stack

**Frontend:** React, JavaScript, Vite, HTML5, CSS3  
**Backend:** Node.js, Express, RESTful API (20+ endpoints)  
**Database:** Oracle Cloud Infrastructure  
**Auth:** JWT  
**Payments:** Stripe  
**Tools:** Git, GitHub, ESLint, Agile/Scrum  

## Features

- User registration and authentication with JWT
- Browse and filter event venues, rooms, and services
- Complete reservation flow with cart and payment processing via Stripe
- Administrative dashboard for resource and availability management
- RESTful API with 20+ endpoints
- Relational database with 10+ tables on Oracle Cloud

## Project Structure

```
EventMaker/
├── backend/
│   ├── scripts/          # SQL scripts (create, drop, seed)
│   └── src/
│       ├── config/       # Database configuration
│       ├── controllers/  # Route controllers
│       ├── middleware/   # JWT auth middleware
│       ├── models/       # Data models
│       ├── routes/       # API routes
│       ├── tests/        # Unit and integration tests
│       └── utils/        # Validators and helpers
├── frontend/
│   └── event-maker/
│       └── src/
│           ├── api/      # API calls
│           ├── components/ # Reusable UI components
│           ├── context/  # Auth context
│           ├── pages/    # Application pages
│           └── tests/    # Frontend tests
└── README.md
```

## Note

> This project was developed for academic purposes. The Oracle Cloud database used during development is no longer active. For a live demo of the application, please refer to the video above.

## License

This project was developed for academic purposes at the University of Costa Rica.