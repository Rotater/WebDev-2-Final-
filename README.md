# EVENT PLANNER

Summary:

For our final project, we are creating a full stack event planner where users input events into a calendar and the web app will sort/track upcoming and past events. 
First, a user can click to add an event, which includes start/end date and time, a location, a title, a description, and a status (“going”, “not going”, etc).
All events will be sorted by start time and displayed in either the past events list or the upcoming events list. 
Users will be able to click on any event in either list to expand and get more information, as well as update/delete the event if it is upcoming. 
This event planner will help users keep track of their calendars and make sure they get where they need to be when they need to be there.

# HOW TO RUN:

Open 2 terminals, one for backend and one for frontend, and run the following commands:

Frontend:\
npm install \
ng serve

Backend: \
npm install \
cp .env.example .env \
npm run seed \
npm run dev 

Go to localhost:4200 and you will be able to see the site
video link for Presentation https://youtu.be/AANDAaV6l60
