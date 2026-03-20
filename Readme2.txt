

Assignment 2 – CSCI1170  
Student Name: Mihika Kaki  
B0#: B01042819  

---------------------------------------
PROJECT OVERVIEW
---------------------------------------
This project is an improved version of my Assignment 1 professional portfolio website. It includes three webpages: Home (index.html), Projects, and Resume. The website demonstrates HTML structure, basic styling, and JavaScript interactivity.

New features added in this assignment include notifications, conditional navigation, color theme switching, and event handling using JavaScript.

---------------------------------------
FOLDER STRUCTURE
---------------------------------------

Parent Folder:
A2_StudentID

Main Files:

index.html (Home page)

projects.html (Projects page)

resume.html (Resume page)

script.js (JavaScript file)

README.txt

CodeReview.pdf

Wireframes.pdf

LinkingDiagram.pdf

favicon.ico

Child Folders:

images/ (contains all image files)

videos/ (contains local video file)

audio/ (optional audio file)

---------------------------------------
RELATIVE PATH STRUCTURE
---------------------------------------
All links use relative paths.

Examples:

Images:
src="images/profile.jpg"

Video:
src="videos/demo.mp4"

Audio:
src="audio/intro.m4a"

Navigation:
href="projects.html"
href="resume.html"

---------------------------------------
PAGE DESCRIPTIONS
---------------------------------------

index.html  
Purpose: Home page introducing the website.  
Includes navigation menu, profile information, buttons for interaction, and theme changer.

projects.html  
Purpose: Displays selected projects.  
Includes project descriptions, images, video, and interactive button.

resume.html  
Purpose: Displays resume information including education, experience, and skills.  
Includes lists, table, and external link.

---------------------------------------
JAVASCRIPT FEATURES
---------------------------------------

1. Notification (window.onload)
Purpose:
Displays a welcome message when the homepage loads.

Input:
None

Output:
Alert popup message.

---------------------------------------

2. Conditional (checkProjects function)

Purpose:
Asks user confirmation before navigating to the projects page.

Input:
User clicks button and selects OK or Cancel

Output:
OK → redirects to projects.html  
Cancel → displays message

---------------------------------------

3. Colour Changer (theme1, theme2, theme3)

Purpose:
Allows user to change website color themes.

Input:
User clicks theme button

Output:
Background color of webpage changes

---------------------------------------

4. Event Handler (thanksMessage function)

Purpose:
Responds to user clicking a button on the projects page.

Input:
User clicks button

Output:
Displays alert message

---------------------------------------
DEPENDENCIES
---------------------------------------
All JavaScript functionality is implemented in script.js and connected using onclick event handlers in HTML.

---------------------------------------
ASSETS
---------------------------------------

Images:
profile.jpg  
project1.jpg  
project2.jpg  

Video:
demo.mp4  

Audio (optional):
intro.m4a  

Favicon:
favicon.ico  

---------------------------------------
REFERENCES (ACM Style)
---------------------------------------

W3Schools. “JavaScript Tutorial.” https://www.w3schools.com/js/  

Mozilla Developer Network (MDN). “JavaScript Guide.” https://developer.mozilla.org/  

---------------------------------------
NOTES
---------------------------------------

- All links are relative paths.
- JavaScript is implemented in a separate file (script.js).
- Some HTML structure was reused from Assignment 1.