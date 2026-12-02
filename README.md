# Mr. Tech Desk Frontend

## Overview

Mr. Tech Desk is a platform where users can create an account and submit tech support tickets to be handeled by a technician. If for example more details are required from the customer , more details can be shared with the technician via messanging in the replies.

## Live Application

- **Frontend:** https://mr-tech-desk-frontend.netlify.app/
- **Backend API:** https://mr-tech-desk-backend.onrender.com/
- **Backend Repository:** https://github.com/Mohd-Ali90/mr-tech-desk-backend

## Screenshots

### Home Page
![homepage screenshot](image-3.png)

### Feature Page
![feature screenshot](image-4.png)
### Other pages
![create ticket screenshot](image-5.png)


## Technologies Used

- React
- Vite
- React Router
- Axios
- CSS or CSS Modules

Only include ones you used on frontend

## Features

- User registration and login
- Protected routes
- Admin Dashboard
- Role Management


## Project Structure

If you have different structure than this then add or remove from it

```text
|   .env
|   .gitignore
|   eslint.config.js
|   image-1.png
|   image-2.png
|   image.png
|   index.html
|   package-lock.json
|   package.json
|   README.md
|   \---src
    |   App.css
    |   App.jsx
    |   index.css
    |   main.jsx
    |   
    +---assets
    |       hero.png
    |       react.svg
    |       vite.svg
    |       
    +---components
    |       Navbar.jsx
    |       ProtectedRoute.jsx
    |       
    +---context
    |       AuthContext.jsx
    |       
    +---pages
    |   |   Dashboard.jsx
    |   |   Homepage.jsx
    |   |   UnAuthorizedPage.jsx
    |   |   
    |   +---adminDashboard
    |   |       AllUsers.jsx
    |   |       CreateUser.jsx
    |   |       EditUser.jsx
    |   |       UserDetails.jsx
    |   |       
    |   +---auth
    |   |       SigninPage.jsx
    |   |       SignupPage.jsx
    |   |       
    |   \---tickets
    |           AllTickets.jsx
    |           CreateTicket.jsx
    |           EditTicket.jsx
    |           MyTickets.jsx
    |           TicketDetails.jsx
    |           
    \---services
            adminDashboardService.js
            api.js
            authService.js
            ticketService.js

```

## Getting Started

### Prerequisites

Install the following before running the project:

- node.js

The backend API has to be working. LINK TO THE BACKEND API

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Mohd-Ali90/mr-tech-desk-frontend
cd mr-tech0desk-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

### 4. Start the development server

```bash
npm run dev
```

Go to:

```text
http://localhost:5173
```


## Application Routes

| Route                     | Page                   | Access                        |
|---------------------------|------------------------|-------------------------------|
| "/"                       | Home Page              | Public                        |
| "/sign-up"                | Sign Up Page           | Public                        |
| "/sign-in"                | Sign In Page           | Public                        |
| "/tickets/create"         | Create Ticket Page     | Public                        |
| "/tickets"                | List All Tickets Page  | Technician                    |
| "/tickets/:ticketId"      | Ticket Details Page    | Technician , Customer         |
| "/tickets/:ticketId/edit" | Edit Ticket Page       | Technician                    |
| "/tickets/mytickets/"     | List My Tickets Page   | Technician , Customer         |
| "/admin/allusers"         | List All Users Page    | Administrator                 |
| "/admin/newuser"          | Create New User Page   | Administrator                 |
| "/admin/:userId"          | View User Details Page | Administrator , Technician    |
| "/admin/:userId/edit"     | Edit User Details Page | Administrator                 |
| "/*"                      | Page not Found Page    | Public                        |
| "/dashboard"              | Dashboard Page         | Customer , Technician , Admin |


## ERD
![ERD diagram](image-2.png)

## User Stories
1. As a Technicain or Customer , I should be able to create a support ticket.
2. As a Technician, I should be able to view all support tickets.
3. As a customer, I should only be able to view my related support ticket(s).
4. As a Techincian , I should be able to verify / approve a ticket for further action.
5. As a technician , I should be able to close a ticket.
6. As a Technician , I should be able to edit a ticket.
7. As a Technician or Customer, I should be able to delete a ticket.
8. As an Admin I should be able to assign roles accordingly , whether it is a Technician or a Customer.
9. As a Technician or Customer, I should be able to post a reply on a ticket.
10. As a Technician or Customer , I should be able to delete my replies.
11. As a Customer , I should be able to post a link to supporting evidence (image or diag file).
12. As a Technician , I should be able to set the priority of the issue.
13. As a Customer , I should be able to specify the affected device/system.
14. As a Customer, I should be able to fill out problem title and summary fields.
15. As a Technician, I should be able to access the customer contact details via the ticket.
16. As a Technician or Customer , I should be able to see the time and date that the ticket was created.
17. As an Admin , I should be able to update a user account(change user credentials).
18. As an Admin, I should be able to create a user account.
19. as an Admin, I should be able to delete a user account.

## Future Enhancements
1. Password recovery feature. 
2. Email Verification.

## Team Members

| Name             | Github                                    | Responsibilities                            |
|------------------|-------------------------------------------|---------------------------------------------|
| Nasser Ebrahim   | https://github.com/nasserebrahim321-cyber | -Authentication -User Model -User Routes    |
| Mohamed Ali Naji | https://github.com/Mohd-Ali90             | -Ticket Model -Ticket Routes -Documentation |


## Credits