# SEG3125 Lab 6: Survey Analysis System

## Project Description
This project is a full-stack survey application built for SEG3125 Lab 6. It features a modern, accessible multi-step survey for participants and a data-rich dashboard for analysts. The backend is powered by Node.js and Express, with persistent data storage in JSON format.

## Technologies Used
- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, Bootstrap 5, Vanilla JavaScript
- **Visualization:** Chart.js
- **Data Storage:** JSON Files

## Folder Structure
```text
/seg3125lab6
   /data
       responses.json     # Stores survey results
   /public
       survey.html        # Participant view
       analyst.html       # Analyst view
       /css
           style.css      # Custom styles
       /js
           survey.js      # Form logic & API calls
           analyst.js     # Dashboard logic & Charts
   app.js                 # Express application & API routes
   server.js              # Server entry point
   package.json           # Dependencies and scripts
```

## Installation & Setup
1. **Clone the repository** (if applicable) or navigate to the project folder.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the server**:
   ```bash
   npm start
   ```
4. **Access the application**:
   - Survey Participant View: [http://localhost:3000/survey.html](http://localhost:3000/survey.html)
   - Analyst Dashboard View: [http://localhost:3000/analyst.html](http://localhost:3000/analyst.html)

## API Documentation
### POST `/api/responses`
Submit a new survey response.
- **Body**: `{ fullName, email, colorPreference, features, platformUsed, rating }`
- **Response**: `201 Created`

### GET `/api/responses`
Retrieve all raw survey responses.
- **Response**: `200 OK` (Array of objects)

### GET `/api/analytics`
Retrieve aggregated data for charts.
- **Response**: `200 OK` (Aggregated counts for colors, platforms, ratings, etc.)

## How to Test with Postman
1. **POST Request**:
   - URL: `http://localhost:3000/api/responses`
   - Method: POST
   - Body: Raw (JSON)
   ```json
   {
     "fullName": "Test User",
     "email": "test@example.com",
     "colorPreference": "Blue",
     "features": ["Cloud", "Analytics"],
     "platformUsed": "macOS",
     "rating": 5
   }
   ```
2. **GET Request**:
   - URL: `http://localhost:3000/api/analytics`
   - Method: GET

## Screenshots
*Place screenshots of the Survey and Analyst view here for your submission.*

---
Developed by JasDhindsa
