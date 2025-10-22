🚀 Multi-Page Portfolio Showcase | HNG Internship Stage 1

This repository now hosts my completed HNG Internship Stage 1 task, which involved transforming my initial Profile Card (Stage 0) into a foundational multi-page application.
This project showcases skills in advanced HTML/CSS, JavaScript form validation, responsiveness, and crucial accessibility (A11Y) best practices.
🌐 Live Demo & Repository
| Feature | Link |
|---|---|
| Live Application URL | View the Multi-Page Portfolio |
| GitHub Repository | View the Code |

✨ Project Evolution: Stage 0 to Stage 1
The project now consists of three main pages, all interconnected and fully responsive:
 * Home Page (Stage 0): The original Profile Card.
 * Contact Us Page (Stage 1): A functional form with client-side JavaScript validation.
 * About Me Page (Stage 1): A reflective, semantically structured page for personal thoughts.
   
Core Focus Areas
 * Form Validation: Implementing robust client-side checks for required fields, email format, and message length.
 * Accessibility (A11Y): Ensuring the application is usable by everyone, with proper use of <label> elements, for/id linking, and aria-describedby for associating error messages with their respective inputs.
 * Semantic HTML: Utilizing modern HTML5 elements like <main>, <section>, <nav>, and proper headings (h2, h3) for a logical document structure.
 * Responsiveness: Maintaining a flawless user experience across mobile, tablet, and desktop viewports using CSS media queries.
 * Data Testing Attributes: Continued use of data-testid attributes on every required element for easy testing and evaluation.

   
🛠 Stage 1: Detailed Task Implementation

The following sections detail the requirements met for the two new pages:

1. Contact Us Page
This page features a functional form with a heavy emphasis on user feedback and accessibility.
| Feature | Implementation Details | data-testid|
| Form Fields | Required fields with linked <label>s and keyboard navigation. | test-contact-name, test-contact-email, etc. |
| Validation | All fields required; Email format check; Message less than or equal to 10 chars. | Handled by JavaScript |
| Error Messages | Dynamically displayed and linked to inputs using aria-describedby. | test-contact-error-<field> |
| Success Message | Confirmation shown only after a completely valid submission. | test-contact-success |

2. About Me Page
This page uses a clear, semantic structure to organize reflective content.
| Content Section | Semantic Structure | data-testid |
| Page Wrapper | main element | test-about-page | Bio Reflections | Goals in this program | Low confidence areas


💻 Tech Stack
This project uses foundational technologies combined with essential client-side scripting:
 * HTML5: Semantic document structuring.
 * CSS3: Styling and media queries for responsiveness.
 * JavaScript: Essential for handling dynamic Form Validation and providing error/success feedback.
 * 
🚀 Running the Project Locally
To review the code and features on your own machine:
 * Clone the repository:
   git clone https://github.com/April03-eng/Profile-card.git

 * Navigate to the project directory:
   cd Profile-card

 * Open in your browser:
   Simply open the main index.html file in your preferred web browser to view the application.
   
🤝 Connect with Me
I am committed to clean code and continuous learning. Feel free to explore the repository, provide feedback, or connect!
 * GitHub: April03-eng
 * Live App: https://profile-card-five-vert.vercel.app
 
