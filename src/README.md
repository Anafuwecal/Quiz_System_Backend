I would approach it as a Quiz Management and Assessment System built with Vue.js, Express.js, TypeScript, MongoDB and MVC architecture.

The goal is not just to create a page where someone answers questions. You need to build a system where an administrator can manage quizzes, users can take quizzes, answers can be evaluated, and results can be stored and reviewed.

I'll break down everything you need to understand before writing code.

### 1\. Understand the application first

Your application will have two main user roles:

- Admin: Creates, edits, deletes and manages quizzes and questions.

- Student/User: Views available quizzes, takes quizzes and checks results.

Application architecture

### Vue.js Frontend

Pages · Components · Vue Router · State

HTTP requests / JSON responses

### Express.js + TypeScript Backend

Routes → Controllers → Models

### MongoDB Database

Users · Quizzes · Questions · Attempts

The flow is:

- Vue displays the interface.

- The user performs an action.

- Vue sends an HTTP request to Express.

- Express routes the request to the appropriate controller.

- The controller interacts with MongoDB through the models.

- The backend returns a response.

- Vue updates the interface.

### 2\. Pages you need to build

I recommend these pages for a complete but manageable assignment.

### A. Public and authentication pages

![Quiz Management Dashboard by Daniel Alfaro R. on Dribbble](https://images.openai.com/static-rsc-4/V2eWzczYmjWQ2aznc_wIdie8fD5tSfSOUEsDVQR6ojuAFw7fZZIA-yCpZWqscae4PbBNTjbHUBFM9US-LES_s8wnDJM4prRpODP28cr7u_FNyj4wqhgzPmTbAewq7ji6gw9BJ8B7PS8afdearjnZTUiuO3dXkUqdRiAhR5CQemKplTaVpPEBJ2Fc807OANWd?purpose=fullsize)

1\. Home page

Introduction to the application, available quizzes, how it works and a button to start.

Route: /

![「ログインできない」問題を減らすには？ ユーザーの離脱を防ぐ実践的なアプローチ](https://images.openai.com/static-rsc-4/77HutD_QSlgnMPCPKdicEXogySlkzXbrPha_bDRzB54BK5r6NDxoeItjl_BtH9yk6TOyKYUenHK-n1qGGvNH4TFko9dkHSMWMa2Y7V-c8aMnLlJqpJhOFtv6nXQRtI9pyhtL4uYWmVQH7KB-UAAu5LhNu54yLx5oTmPx-SvPmazawyjlbhWDFeTF6a7jFRTg?purpose=fullsize)

2\. Login page

Email and password fields, validation and login functionality.

Route: /login

![Create Account Page :: Behance](https://images.openai.com/static-rsc-4/wmM4HsSCufR5KIS5VgU6LlbTDEEOFhYgZIcFCET-xUrORVkjTMgD15ByQsxDpSN62YPc1N-tD6_QZmokh0wP-nOOTaY9YNuTNJ9kD7VIWLJcW_Suw9x9HO8-jC5AadZ45DOMji0EeMac_0OHZ8apHcPMB3WTfMZvgLqIAuRj6_fjeMoeMjqhi-sIGZK52_KW?purpose=fullsize)

3\. Registration page

Name, email, password and password confirmation.

Route: /register

### B. Student/User pages

![Trenning – Review Quiz Performance and Corrections for eLearning by Bagus Fikri for Fikri Studio on Dribbble](https://images.openai.com/static-rsc-4/jXnC39qFiglntQv2P0Ue0L6PBN902pEXgQvbJWeSooTxeGDRU82jxvmCYTfvtCXsHaGN7VeSRBPAiHihrcQH_NTFQpEosZDLKsYmuR-5YK9VsR_ghdFucnUfTi1mF9GIlDCVY_d21Tzkj_Wx9bM2MdWNAv_KwBqZk0xuekkr0RLHsOEJvAVghu9RFIeQu3dh?purpose=fullsize)

4\. Student dashboard

Display available quizzes, completed quizzes, scores and recent activities.

Route: /dashboard

![Quizzer App | Devpost](https://images.openai.com/static-rsc-4/Llu0KeXzsBLCTyGO686fEonbb9yeKesOIsTzXB3hkVaj6q5rTkWbFTIsw3A9ZgqM4SEYXNHItEcKTW6AwCxU64Fj6DBmu5FIdE8ofw2sNnvFI_ycuhxjgyMrPSf44Rix98u7YDI6A_OMzomzbEchCuFVJ_i5p778fjKF7sVtnoJKppJy4p9pL0Rd7IiawZOh?purpose=fullsize)

5\. Quiz listing page

Display all published quizzes, their descriptions, duration and number of questions.

Route: /quizzes

![EduPro - E-Learning & Exam Platform UI by Aashabul Imam on Dribbble](https://images.openai.com/static-rsc-4/ekmp33LsNSxTFEnVBKitFdRQkX6xT2pPMYgzXUfomrREQ71cLw1Qe0MZIY9igL4MRSAH5Jt0k0Y0YPgh3pHYtM_o30EYMKAi5ubU8Ha1FvrUjefxQDbfYTWGPvWuCGUQJVQ22wVhteBvcHftR8AHbyAiZIrsmRYES2d2eFgUfpI6ObNmWwObd4l2i4CCIj72?purpose=fullsize)

6\. Take quiz page

Display questions, answer options, navigation, timer and submission button.

Route: /quizzes/:id/take

![PEBC Evaluating Exam Practice Question Bank – RxCourse](https://images.openai.com/static-rsc-4/Vu2DltLD0zbQfA7enR1_jeXpLDNbSCr5THBbks1dTH1zfRl409nHCPgF2O-a0nsyOEJK1uAB16eKHe7_wiYKHJQF-q-FZilO_pejOYrlp6b2rWngYUzRrXWqmq1r6baWWoJpSul9hnSjmg6dQKdfGi6bVzG7JYTPOlJXryj6q7wTBpAgkckjSRGf0pw8r48q?purpose=fullsize)

7\. Quiz result page

Show the score, correct answers, incorrect answers, percentage and completion status.

Route: /results/:attemptId

![Edit Profile UI designs, themes, templates and downloadable graphic elements on Dribbble](https://images.openai.com/static-rsc-4/I23WG97ttNBUdLMRoXf_qx_RSrImQGd_TEPrMLFQwubmvaDC-dy8t3NAVu5MQzefHqyX94NpBNVDc7YnRdBX4rHx_PJCOQ7te_ne9-7o0wLWDLy2FGoF-Zlq0Jew7NBcYf8La3weqTDef1mkHi5il-UlPOFV52ckmi7uxJ0Y7SI1Gb4eM7eXgyeY-bDjeaMW?purpose=fullsize)

8\. User profile page

Display user details, update profile information and change password.

Route: /profile

### C. Admin pages

![Creative & Modern Analytics Admin Dashboard by Prantik Chakraborty on Dribbble](https://images.openai.com/static-rsc-4/xuUj9F-UY3yLh0FductjhQ7ug_4MxKfEWKDQArpjwLBSOfcvyBSbUFkplosl62zaw3vvazLc8irmcBcyCU7nJ195VCzbQA2SIio4eujiKRU8qHiy8o11DrLgf0tHstOL7tOkoyow4fahf_GDuMJi9o9vdSxHnjQeotoVLEafk4KjKotsbuPkvGQuCCvawIZs?purpose=fullsize)

9\. Admin dashboard

Overview of registered users, total quizzes, attempts and average scores.

Route: /admin/dashboard

![AI Online Exams Prize Quizzes Dashboard by Anuwar Hossen on Dribbble](https://images.openai.com/static-rsc-4/4h-ByXU9edAuUDQ094oHE4Ea-EvjFDguK8WlLLnjn8aDHzpHLQI9DvYb_zU-kw5ozgm9frVf0F2m7FfTnwaGH-Gl93F2rqkWlGu9QmO_aWPVu9FCD0S1l13F31_8YSdyOIDsz4ISDVGbXw7V03Kv_VIG5ohUSqSxKVCOVy8KI1XAcP04tejdPw3C8LYJOnlv?purpose=fullsize)

10\. Manage quizzes

View, create, edit, publish, unpublish and delete quizzes.

Route: /admin/quizzes

![Quiz Builder LMS Dashboard UI/UX Design by Sahariar Sajib → ✉️ Hire Now on Dribbble](https://images.openai.com/static-rsc-4/2reyKjtB_wdgRReU-HQiP6HoxYYH9EZKpERK_qmlq00ri3lk5opfof6QvnzRwM37JRA2jFqnpd36Q59eD34ifBHKy2VndYuVgUhNkKQmU7EQzJCbl93BRBM8UBozYId0DWW7MfQ3u8RrIHh6ZQzg67COJZhjCnK2BNMwiihtv0KUurFs_zTsIqgDUR-EFtoE?purpose=fullsize)

11\. Manage questions

Add questions, create answer options, select correct answers and assign points.

Route: /admin/quizzes/:id/questions

![User management admin portal access and permissions screen – Artofit](https://images.openai.com/static-rsc-4/Z-1A80UqZPh1WB_ZtEifZ8RN8dwrBEjcMPZ0xfbdvMJAF4hS4yIWi4kWTcakyja1eAVc1kD3agTc6FTZbbgBPeM1IxO0-pxJ8NxPlIEKjGD3ut3DPMfj-vRpgEbKBKEPwketDjz-gRPp3EQNAzn5OF6ETJraN86lo3G0EG_d9UV0C2eueUpf1K17IVoACPEv?purpose=fullsize)

12\. Manage users

View registered users, inspect their accounts and manage their access.

Route: /admin/users

![PublicQ: A Modern Open-Source Assessment Platform | by Mtokarevv | Medium](https://images.openai.com/static-rsc-4/P8itGDqSPDunifne0iLaewNTncv_6Xkk6k9y_tPXdStZUWB7YZkbB5wtb13JARcx4HnPoUvIaLLSHqGJN1pQV-n6V1uwSm2oyqU7fIV6UYGrqmzWrmiv-BsRyhDZs2rc9Lgs6bK8K0KzkWRdHNhVQ-tT2yi0rxfF-Bz2bh7ITxl9GOOR2kXNlYDwwp7qEBhe?purpose=fullsize)

13\. Manage results

Review quiz attempts, student scores and performance.

Route: /admin/results

You don't necessarily need to build all 13 pages for your assignment. The essential pages are registration, login, quiz listing, take quiz, results, admin dashboard and quiz management.

### 3\. Vue.js components you need

Components are reusable pieces of your interface. Instead of writing the same interface repeatedly, you create a component and reuse it.

I would organize your frontend components into these groups.

| Component        | Responsibility                 |
| ---------------- | ------------------------------ |
| Navbar.vue       | Main navigation                |
| Sidebar.vue      | Dashboard navigation           |
| Footer.vue       | Footer section                 |
| Button.vue       | Reusable buttons               |
| InputField.vue   | Form inputs                    |
| Modal.vue        | Confirmation and popup dialogs |
| Loader.vue       | Loading indicator              |
| Alert.vue        | Success and error messages     |
| QuizCard.vue     | Displays a quiz                |
| QuestionCard.vue | Displays a question            |
| AnswerOption.vue | Displays an answer choice      |
| QuizTimer.vue    | Countdown timer                |
| QuizProgress.vue | Question progress              |
| ResultCard.vue   | Displays score and result      |
| StatCard.vue     | Dashboard statistics           |
| UserTable.vue    | User management table          |
| QuizForm.vue     | Create/edit quiz form          |
| QuestionForm.vue | Create/edit question form      |

Important Vue concepts to understand:

- ref() and reactive() — managing reactive state.

- computed() — calculating values based on state.

- watch() — reacting to changes.

- props — passing data from parent to child.

- emit — communicating from child to parent.

- v-model — connecting form inputs to state.

- v-if and v-show — conditional rendering.

- v-for — displaying lists.

- Lifecycle hooks — managing component lifecycle.

- Vue Router — navigating between pages.

- Pinia — optional centralized state management.

### 4\. Express.js backend: MVC architecture

This is one of the most important parts of your assignment.

MVC stands for:

- Model: Defines and interacts with your database data.

- View: The user interface. In your case, Vue.js handles this.

- Controller: Handles application logic and requests.

Since your frontend and backend are separate, your Express backend will primarily contain Models, Controllers and Routes.

Here's the request flow:

Client request

POST /api/quizzes

Route

Identifies the endpoint and invokes the controller

Controller

Validates the request and executes business logic

Model

Reads or writes MongoDB data

Response

JSON response returned to Vue.js

### A. Models you need

I recommend four main database models.

1\. User Model

Stores account information.

ts
{
  name: string;
  email: string;
  password: string;
  role: "admin" | "student";
  createdAt: Date;
  updatedAt: Date;
}


2\. Quiz Model

Stores quiz information.

ts
{
  title: string;
  description: string;
  duration: number;
  totalPoints: number;
  isPublished: boolean;
  createdBy: ObjectId;
  createdAt: Date;
}


3\. Question Model

Stores questions belonging to a quiz.

ts
{
  quizId: ObjectId;
  questionText: string;
  type: "multiple-choice" | "true-false";
  options: [
    {
      text: string;
      isCorrect: boolean;
    }
  ];
  points: number;
}


4\. QuizAttempt Model

Stores a student's attempt at a quiz.

ts
{
  userId: ObjectId;
  quizId: ObjectId;
  answers: [
    {
      questionId: ObjectId;
      selectedAnswer: string;
    }
  ];
  score: number;
  totalPoints: number;
  percentage: number;
  startedAt: Date;
  submittedAt: Date;
  status: "in-progress" | "completed";
}


These models should have appropriate MongoDB validation, references and indexes. For example, user emails should be unique.

A useful database relationship:

User

QuizAttempt

Quiz

Question

One user can have multiple attempts. One quiz can have multiple questions and multiple attempts.

For this assignment, using separate Question documents with a quizId reference is a good approach. It makes managing questions independently easier.

### B. Controllers you need

Controllers contain the logic behind your endpoints.

| Controller         | Methods you should implement                                             |
| ------------------ | ------------------------------------------------------------------------ |
| authController     | register, login, logout, getMe                                           |
| userController     | getUsers, getUserById, updateUser, deleteUser                            |
| quizController     | createQuiz, getQuizzes, getQuizById, updateQuiz, deleteQuiz, publishQuiz |
| questionController | addQuestion, getQuestions, updateQuestion, deleteQuestion                |
| attemptController  | startAttempt, submitAttempt, getAttemptById, getUserAttempts             |
| resultController   | calculateResult, getResults, getQuizResults                              |

You can combine result calculation with the attempt controller if you want fewer files.

### C. Express routes you need

Remember: these are different from Vue Router routes. These endpoints connect your frontend to your backend.

I recommend using /api/v1 as your API prefix.

### Authentication routes

| Method | Endpoint              | Purpose          |
| ------ | --------------------- | ---------------- |
| POST   | /api/v1/auth/register | Register user    |
| POST   | /api/v1/auth/login    | Login            |
| POST   | /api/v1/auth/logout   | Logout           |
| GET    | /api/v1/auth/me       | Get current user |

### User routes

| Method | Endpoint          | Purpose        |
| ------ | ----------------- | -------------- |
| GET    | /api/v1/users     | Get all users  |
| GET    | /api/v1/users/:id | Get user by ID |
| PATCH  | /api/v1/users/:id | Update user    |
| DELETE | /api/v1/users/:id | Delete user    |

### Quiz routes

| Method | Endpoint                    | Purpose                |
| ------ | --------------------------- | ---------------------- |
| POST   | /api/v1/quizzes             | Create quiz            |
| GET    | /api/v1/quizzes             | Get published quizzes  |
| GET    | /api/v1/quizzes/:id         | Get quiz details       |
| PATCH  | /api/v1/quizzes/:id         | Update quiz            |
| DELETE | /api/v1/quizzes/:id         | Delete quiz            |
| PATCH  | /api/v1/quizzes/:id/publish | Publish/unpublish quiz |

### Question routes

| Method | Endpoint                          | Purpose            |
| ------ | --------------------------------- | ------------------ |
| POST   | /api/v1/quizzes/:quizId/questions | Add question       |
| GET    | /api/v1/quizzes/:quizId/questions | Get quiz questions |
| PATCH  | /api/v1/questions/:id             | Update question    |
| DELETE | /api/v1/questions/:id             | Delete question    |

### Attempt and result routes

| Method | Endpoint                           | Purpose                 |
| ------ | ---------------------------------- | ----------------------- |
| POST   | /api/v1/quizzes/:quizId/attempts   | Start quiz              |
| POST   | /api/v1/attempts/:attemptId/submit | Submit answers          |
| GET    | /api/v1/attempts/:attemptId        | Get attempt details     |
| GET    | /api/v1/users/me/attempts          | Get user's attempts     |
| GET    | /api/v1/admin/results              | Admin views all results |

You don't need a separate API endpoint for every small interface action. Keep your endpoints focused on actual resources and operations.

### 5\. Main application features

Here is what your application should actually do.

| Feature              | Description                              | Priority    |
| -------------------- | ---------------------------------------- | ----------- |
| User registration    | Users create accounts                    | Essential   |
| User login           | Users authenticate                       | Essential   |
| Role management      | Separate admins from students            | Essential   |
| Quiz creation        | Admin creates quizzes                    | Essential   |
| Question management  | Admin adds and edits questions           | Essential   |
| Quiz listing         | Users see available quizzes              | Essential   |
| Quiz participation   | Users answer questions                   | Essential   |
| Quiz submission      | Users submit their answers               | Essential   |
| Automatic grading    | System evaluates answers                 | Essential   |
| Result calculation   | System calculates scores and percentages | Essential   |
| Attempt history      | Users see previous attempts              | Recommended |
| Quiz timer           | Limits the time available                | Recommended |
| Question navigation  | Move between questions                   | Recommended |
| Leaderboard          | Rank users by performance                | Optional    |
| Search and filtering | Find specific quizzes                    | Optional    |
| Pagination           | Display large lists in sections          | Optional    |

### How the quiz-taking feature should work

This is the core functionality of your application.

Imagine an admin creates a quiz containing 10 questions, each worth 2 points.

The student follows this process:

- Select a quiz

    The student opens the quiz listing and selects a published quiz.

- Start the quiz

    The backend creates a QuizAttempt record and records the start time.

- Display questions

    Vue retrieves the quiz questions and renders them with answer options.

- Select answers

    The student selects an answer. Vue keeps track of their selections.

- Submit the quiz

    Vue sends the attempt ID and selected answers to Express.

- Evaluate answers

    The backend compares the submitted answers with the correct answers stored in MongoDB.

- Calculate the result

    The backend calculates the score, total points and percentage.

- Display results

    Vue retrieves and displays the result to the student.

For example:

- Total questions: 10

- Points per question: 2

- Total possible points: 20

- Correct answers: 8

- Score: 16

- Percentage: 80%

The formula:

\\text{Percentage}=\\frac{\\text{Score}}{\\text{Total Points}}\\times100

Important security consideration: Never send the correct answers to the student when loading the quiz. The backend should perform grading after submission. Otherwise, students could inspect the network response and discover the answers.

### 6\. Methods and programming logic you need to understand

These are the actual programming concepts you'll use to implement the features.

| Method/Concept      | Where you'll use it                           |
| ------------------- | --------------------------------------------- |
| find()              | Retrieve multiple users, quizzes or questions |
| findById()          | Retrieve a document by ID                     |
| findByIdAndUpdate() | Update a document                             |
| findByIdAndDelete() | Delete a document                             |
| create()            | Insert a new document                         |
| populate()          | Retrieve related MongoDB documents            |
| bcrypt.hash()       | Hash user passwords                           |
| bcrypt.compare()    | Verify passwords                              |
| jwt.sign()          | Generate authentication tokens                |
| jwt.verify()        | Verify authentication tokens                  |
| async/await         | Handle asynchronous database requests         |
| try/catch           | Handle application errors                     |
| Array.map()         | Transform arrays of data                      |
| Array.filter()      | Filter questions or answers                   |
| Array.reduce()      | Calculate total scores                        |
| Array.find()        | Find a specific question or answer            |
| Array.some()        | Check whether a condition exists              |
| Array.every()       | Check whether all items satisfy a condition   |

You should also understand:

- TypeScript interfaces and types.

- TypeScript enums or union types.

- Express middleware.

- Request and response objects.

- HTTP status codes.

- REST API principles.

- MongoDB schemas and relationships.

- Form validation.

- Error handling.

- Authentication and authorization.

### 7\. Recommended project folder structure

I would separate your frontend and backend into different directories.

text
quiz-application/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── quiz/
│   │   │   ├── dashboard/
│   │   │   └── admin/
│   │   │
│   │   ├── views/
│   │   │   ├── auth/
│   │   │   ├── student/
│   │   │   └── admin/
│   │   │
│   │   ├── router/
│   │   │   └── index.ts
│   │   │
│   │   ├── stores/
│   │   │   ├── authStore.ts
│   │   │   └── quizStore.ts
│   │   │
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── authService.ts
│   │   │   └── quizService.ts
│   │   │
│   │   ├── types/
│   │   ├── App.vue
│   │   └── main.ts
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   │
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Quiz.ts
│   │   │   ├── Question.ts
│   │   │   └── QuizAttempt.ts
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── userController.ts
│   │   │   ├── quizController.ts
│   │   │   ├── questionController.ts
│   │   │   └── attemptController.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── userRoutes.ts
│   │   │   ├── quizRoutes.ts
│   │   │   ├── questionRoutes.ts
│   │   │   └── attemptRoutes.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.ts
│   │   │   ├── roleMiddleware.ts
│   │   │   └── errorMiddleware.ts
│   │   │
│   │   ├── services/
│   │   │   └── gradingService.ts
│   │   │
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── .env
│   └── package.json
│
└── README.md


A few explanations:

- models/: Mongoose schemas and database operations.

- controllers/: Request handling and application logic.

- routes/: Maps HTTP endpoints to controllers.

- middleware/: Authentication, authorization and error handling.

- services/: Reusable business logic, such as grading.

- config/: Database configuration.

- views/: Your frontend pages.

- components/: Reusable Vue interface elements.

- services/: Frontend API communication.

- stores/: Shared frontend state.

### 8\. Security and validation

Don't overlook this part. A quiz application handles user accounts and potentially exam results, so you need to protect its data.

| Security feature      | What it prevents                        |
| --------------------- | --------------------------------------- |
| Password hashing      | Storing readable passwords              |
| JWT authentication    | Unauthorized access                     |
| Admin authorization   | Students accessing admin functionality  |
| Input validation      | Invalid or malicious data               |
| MongoDB validation    | Incorrect document structures           |
| Error middleware      | Inconsistent error responses            |
| CORS configuration    | Unauthorized cross-origin access        |
| Environment variables | Exposing sensitive credentials          |
| Submission validation | Manipulated or invalid quiz submissions |

A few important rules:

- A student must not be able to create or delete quizzes.

- An admin must be authorized before accessing admin endpoints.

- A user must not be able to retrieve another user's private results unless authorized.

- The backend must calculate scores instead of trusting a score sent from Vue.

- Prevent users from submitting the same attempt multiple times.

- Validate that submitted question IDs actually belong to the quiz being attempted.

For authentication, you can use JWT with secure, HTTP-only cookies. Avoid storing passwords or sensitive tokens in plain text.

### 9\. Recommended development order

Don't start building all the pages at once. Build the application in stages, ensuring each part works before moving to the next.

### Development roadmap

- Stage 1 — Project setup

    Set up Vue, Express, TypeScript, MongoDB and your folder structures.

- Stage 2 — Database design

    Create the User, Quiz, Question and QuizAttempt schemas.

- Stage 3 — Authentication

    Implement registration, login, password hashing, JWT and role-based access.

- Stage 4 — Quiz management

    Implement quiz creation, retrieval, updating, publishing and deletion.

- Stage 5 — Question management

    Implement adding, retrieving, editing and deleting questions.

- Stage 6 — Quiz participation

    Implement starting an attempt, selecting answers, navigating questions and submitting.

- Stage 7 — Grading and results

    Implement answer evaluation, score calculation and result storage.

- Stage 8 — Frontend integration

    Connect Vue pages to Express endpoints and implement loading, success and error states.

- Stage 9 — Testing

    Test authentication, permissions, quiz creation, submissions and scoring.

### 10\. Technology checklist

These are the technologies and libraries I recommend for this particular assignment.

| Technology   | Purpose                   | Required?   |
| ------------ | ------------------------- | ----------- |
| Vue 3        | Frontend framework        | Yes         |
| TypeScript   | Type safety               | Yes         |
| Vue Router   | Frontend navigation       | Yes         |
| Express.js   | Backend framework         | Yes         |
| MongoDB      | Database                  | Yes         |
| Mongoose     | MongoDB object modelling  | Recommended |
| Pinia        | Frontend state management | Optional    |
| Axios        | HTTP requests             | Optional    |
| bcrypt       | Password hashing          | Recommended |
| jsonwebtoken | Authentication            | Recommended |
| Zod          | Input validation          | Optional    |
| dotenv       | Environment configuration | Recommended |
| Postman      | API testing               | Recommended |

### 11\. What you should be able to demonstrate to your lecturer

Your application should demonstrate that you understand the following concepts:

Backend understanding

0 of 10 understood

0%

MVC architecture

REST API development

Express routing

Controller logic

MongoDB and Mongoose

CRUD operations

TypeScript interfaces and types

Authentication and authorization

Middleware

Error handling

Frontend understanding

0 of 9 understood

0%

Vue components

Props and emits

Reactive state

Vue Router

Form handling

API integration

Conditional rendering

Component reusability

Loading and error states

Quiz application functionality

0 of 8 completed

0%

Registration and login work

Admin can create quizzes

Admin can manage questions

Students can take quizzes

Students can submit answers

Backend automatically grades answers

Results are saved in MongoDB

Students can view their results



Quick Postman Verification
Register (POST http://localhost:5000/api/v1/auth/register):

{
  "name": "caleb_admin",
  "email": "caleb@example.com",
  "password": "password123",
  "role": "admin"
}

Login (POST http://localhost:5000/api/v1/auth/login):

{
  "name": "caleb_admin",
  "password": "password123"
}

Current User (GET http://localhost:5000/api/v1/auth/me): Automatically authenticates via the jwt cookie set on login/register.



Create Quiz (POST /api/v1/quizzes) as admin:

{
  "title": "TypeScript Fundamentals",
  "description": "Core types, interfaces, and generics check",
  "duration": 15
}

Add Questions (POST /api/v1/quizzes/:quizId/questions) as admin:

{
  "questionText": "Which utility type makes all properties of T optional?",
  "type": "multiple-choice",
  "points": 2,
  "options": [
    { "text": "Partial<T>", "isCorrect": true },
    { "text": "Required<T>", "isCorrect": false },
    { "text": "Readonly<T>", "isCorrect": false }
  ]
}

Publish Quiz (PATCH /api/v1/quizzes/:quizId/publish) as admin.

Start Attempt (POST /api/v1/quizzes/:quizId/attempts) as student — returns attempt.id and questions (without isCorrect).


Submit Attempt (POST /api/v1/attempts/:attemptId/submit) as student:

{
  "answers": [
    { "questionId": "<QUESTION_ID>", "selectedAnswer": "Partial<T>" }
  ]
}

Review Result (GET /api/v1/attempts/:attemptId) — returns score, percentage, and full question review.