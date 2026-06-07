# React + Vite

React Query Profile Editor

Overview

This project demonstrates the integration of React Hook Form with TanStack Query (React Query) and JSON Server. The application allows users to view and update profile information while utilizing modern React techniques for form management, data fetching, caching, and server-state synchronization.

Features

* Load profile data from a mock REST API using TanStack Query’s useQuery
* Populate React Hook Form inputs using the reset() method
* Update profile data using useMutation
* Automatically refresh cached data with invalidateQueries
* Disable the Save button when no changes have been made using isDirty
* Display a loading state while data is being fetched
* Validate email addresses using React Hook Form
* Simulate server-side validation errors for duplicate email addresses
* Display server validation errors using setError

Technologies Used

* React
* Vite
* React Hook Form
* TanStack Query (React Query)
* Axios
* JSON Server

Installation

1. Clone the repository:

git clone <repository-url>

2. Navigate to the project folder:

cd profile-editor

3. Install dependencies:

npm install

Running the Application

Start the JSON Server:

npm run server

Open a second terminal and start the React application:

npm run dev

Open your browser and visit:

http://localhost:5173

Mock API Endpoint

http://localhost:3001/profile

Test Cases

Normal Test Case 1

Action: Load the application.

Expected Result: Profile data is fetched from the server and displayed in the form.

Normal Test Case 2

Action: Update the username and click Save Profile.

Expected Result: Changes are saved successfully and reflected after refreshing the page.

Normal Test Case 3

Action: Update the bio and notifications settings.

Expected Result: Updated information is stored and displayed correctly.

Edge Test Case 1

Action: Click Save Profile without making changes.

Expected Result: Save button remains disabled.

Edge Test Case 2

Action: Enter an invalid email format.

Expected Result: Validation error message is displayed.

Edge Test Case 3

Action: Enter conflict@example.com as the email address and click Save Profile.

Expected Result: A server-side validation error message (“Email already exists.”) is displayed.

