# Registration Wizard

A responsive multi-step Registration Wizard built using **HTML, CSS, and JavaScript**. This project demonstrates client-side validation, state management, progress tracking, and an improved user experience for onboarding forms.

## Features

* Multi-Step Registration Form
* Progress Bar
* Step Indicator
* Next & Back Navigation
* Data Persistence Between Steps
* Real-Time Form Validation
* Email Regex Validation
* Password Minimum Length Validation
* Confirm Password Matching
* Show/Hide Password Toggle
* Review Information Before Submission
* Success Screen
* Responsive Design
* Console Submission (`console.log()`)

## Project Structure

```
Registration-Wizard/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)

## Form Steps

### Step 1 – Personal Information

* First Name
* Last Name
* Date of Birth

### Step 2 – Account Details

* Email
* Password
* Confirm Password

### Step 3 – Review & Submit

* Display entered information
* Submit Registration

## Validation Rules

### Personal Information

* All fields are required.

### Email

* Must be a valid email format.

### Password

* Minimum 8 characters.

### Confirm Password

* Must match the entered password.

### Navigation

* The **Next** button remains disabled until all required fields are valid.

## User Experience

* Animated progress bar
* Responsive layout
* Smooth step transitions
* Live validation feedback
* Password visibility toggle

## How to Run

1. Download or clone the repository.

2. Open the project folder in VS Code.

3. Install the **Live Server** extension (if not already installed).

4. Right-click on **index.html**.

5. Select **Open with Live Server**.

## Expected Output

The application guides users through a three-step registration process:

1. Personal Information
2. Account Details
3. Review & Submit

After successful submission:

* Registration data is logged in the browser console.
* A success message is displayed.

## Learning Outcomes

This project demonstrates:

* DOM Manipulation
* Event Handling
* Client-Side Validation
* JavaScript Objects
* State Management
* Form Navigation
* Responsive UI Design
* User Experience Principles

## Future Improvements

* Store data using Local Storage
* Add password strength meter
* Dark Mode
* Backend Integration
* Database Connectivity
* OTP Verification
* API-based Registration

## Author

**Anmol Prajapati**

BCA Student
Graphic Era University

---

Made with ❤️ using HTML, CSS & JavaScript.
