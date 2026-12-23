# 🎓 LearnMERN — Full Stack LMS (Learning Management System)

A complete MERN stack Learning Management System with course management, progress tracking, quizzes, certificates, and admin dashboard.

---

## 🚀 Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18, React Router v6, Axios    |
| State       | Context API (Auth)                  |
| Backend     | Node.js, Express.js                 |
| Database    | MongoDB, Mongoose                   |
| Auth        | JWT + bcryptjs                      |
| Dev Tools   | Vite, Nodemon, Concurrently         |
| Fonts       | Sora + DM Sans (Google Fonts)       |

---

## 📁 Project Structure

```
mern-lms/
├── package.json                  ← Root runner
├── .gitignore
│
├── server/
│   ├── server.js                 ← Express entry point
│   ├── .env                      ← Environment variables
│   ├── package.json
│   ├── seed.js                   ← Sample data seeder
│   ├── models/
│   │   ├── User.js               ← student / admin roles
│   │   ├── Course.js             ← Course with lessons & quizzes
│   │   ├── Lesson.js             ← Video + content lessons
│   │   ├── Quiz.js               ← Questions with options & answers
│   │   ├── Enrollment.js         ← Progress tracking per student
│   │   └── Certificate.js        ← Issued certificates with UUID
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   ├── lessonController.js
│   │   ├── quizController.js
│   │   ├── enrollmentController.js
│   │   ├── certificateController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── lessonRoutes.js
│   │   ├── quizRoutes.js
│   │   ├── enrollmentRoutes.js
│   │   ├── certificateRoutes.js
│   │   └── adminRoutes.js
│   └── middleware/
│       ├── authMiddleware.js     ← protect + admin + student
│       └── errorMiddleware.js   ← 404 + global error handler
│
└── client/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx
        ├── App.jsx               ← All routes defined
        ├── index.css             ← Full dark theme + Sora font
        ├── services/
        │   └── api.js            ← All Axios API calls
        ├── context/
        │   └── AuthContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── Loader.jsx
        │   ├── Message.jsx
        │   ├── ProgressBar.jsx
        │   ├── CourseCard.jsx
        │   ├── PrivateRoute.jsx
        │   └── AdminRoute.jsx
        └── pages/
            ├── HomePage.jsx
            ├── CoursesPage.jsx
            ├── CourseDetailPage.jsx
            ├── LearnPage.jsx          ← Lesson player + sidebar
            ├── QuizPage.jsx           ← Timer + scoring + breakdown
            ├── DashboardPage.jsx      ← Student learning dashboard
            ├── CertificatesPage.jsx   ← Generate & view certs
            ├── ProfilePage.jsx
            ├── LoginPage.jsx          ← With demo login buttons
            ├── RegisterPage.jsx
            ├── NotFoundPage.jsx
            └── admin/
                ├── AdminDashboard.jsx ← Stats + recent enrollments
                ├── AdminCourses.jsx   ← Course list + publish toggle
                ├── AdminCourseEdit.jsx← Full course/lesson/quiz editor
                └── AdminStudents.jsx  ← Student table + search
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/mern-lms.git
cd mern-lms
```

### 2. Install all dependencies
```bash
npm run install-all
```

### 3. Configure environment variables
Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-lms
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

> 💡 For MongoDB Atlas: replace MONGO_URI with your Atlas connection string.

### 4. Seed the database
```bash
npm run seed
```

This creates:
- **3 Courses** (JavaScript, React, Node.js) with lessons and quizzes
- **Admin**: `admin@lms.com` / `admin123`
- **Student**: `ravi@lms.com` / `ravi123`

### 5. Run the app
```bash
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

---

## 🔌 API Endpoints

### Auth
| Method | Route                 | Access  | Description        |
|--------|-----------------------|---------|--------------------|
| POST   | /api/auth/register    | Public  | Register user      |
| POST   | /api/auth/login       | Public  | Login              |
| GET    | /api/auth/profile     | Private | Get profile        |
| PUT    | /api/auth/profile     | Private | Update profile     |

### Courses
| Method | Route                 | Access  | Description          |
|--------|-----------------------|---------|----------------------|
| GET    | /api/courses          | Public  | Get all published    |
| GET    | /api/courses/all      | Admin   | Get all (incl. draft)|
| GET    | /api/courses/:id      | Public  | Get single course    |
| POST   | /api/courses          | Admin   | Create course        |
| PUT    | /api/courses/:id      | Admin   | Update course        |
| DELETE | /api/courses/:id      | Admin   | Delete course        |

### Lessons
| Method | Route                           | Access  | Description       |
|--------|---------------------------------|---------|-------------------|
| POST   | /api/lessons                    | Admin   | Create lesson     |
| GET    | /api/lessons/course/:courseId   | Private | Get by course     |
| GET    | /api/lessons/:id                | Private | Get single lesson |
| PUT    | /api/lessons/:id                | Admin   | Update lesson     |
| DELETE | /api/lessons/:id                | Admin   | Delete lesson     |

### Quizzes
| Method | Route                           | Access  | Description        |
|--------|---------------------------------|---------|--------------------|
| POST   | /api/quizzes                    | Admin   | Create quiz        |
| GET    | /api/quizzes/course/:courseId   | Private | Get by course      |
| GET    | /api/quizzes/:id                | Private | Get quiz (no answers)|
| POST   | /api/quizzes/:id/submit         | Private | Submit & get score |
| DELETE | /api/quizzes/:id                | Admin   | Delete quiz        |

### Enrollments
| Method | Route                                   | Access  | Description            |
|--------|-----------------------------------------|---------|------------------------|
| POST   | /api/enrollments                        | Private | Enroll in course       |
| GET    | /api/enrollments/my                     | Private | My enrollments         |
| GET    | /api/enrollments/:courseId              | Private | Get enrollment + progress|
| PUT    | /api/enrollments/:courseId/complete-lesson | Private | Mark lesson complete |
| GET    | /api/enrollments/all                    | Admin   | All enrollments        |

### Certificates
| Method | Route                          | Access  | Description           |
|--------|--------------------------------|---------|-----------------------|
| POST   | /api/certificates/generate     | Private | Generate certificate  |
| GET    | /api/certificates/my           | Private | My certificates       |
| GET    | /api/certificates/verify/:id   | Public  | Verify certificate    |
| GET    | /api/certificates/all          | Admin   | All certificates      |

### Admin
| Method | Route                | Access | Description         |
|--------|----------------------|--------|---------------------|
| GET    | /api/admin/stats     | Admin  | Dashboard stats     |
| GET    | /api/admin/students  | Admin  | All students + data |

---

## ✨ Features

### Student
- ✅ Browse & search courses by keyword + category + level
- ✅ View course detail with curriculum and quizzes
- ✅ Enroll in courses (free)
- ✅ Video lesson player with YouTube embed
- ✅ Mark lessons as complete
- ✅ Visual progress bar per course
- ✅ Take timed quizzes with question navigation
- ✅ View quiz score + detailed answer breakdown
- ✅ Auto-detect course completion (100% lessons)
- ✅ Generate & view certificates
- ✅ Certificate verification by ID
- ✅ Personal dashboard with stats & filter tabs
- ✅ Edit profile & change password

### Admin
- ✅ Dashboard with 6 key stats
- ✅ Recent enrollment activity
- ✅ Create / edit / delete courses
- ✅ Publish / unpublish courses
- ✅ Add lessons (video URL + content + duration)
- ✅ Create quizzes with N questions
- ✅ Manage all students with search

---

## 🔮 Future Enhancements

- [ ] Instructor role (create own courses)
- [ ] Video upload (Cloudinary)
- [ ] Discussion forum per course
- [ ] Email notifications (Nodemailer)
- [ ] Course rating & reviews
- [ ] Stripe payment for premium courses
- [ ] Course completion email with certificate PDF
- [ ] Analytics charts (Chart.js)

---

## 🛠️ Available Scripts

| Command               | Description                      |
|-----------------------|----------------------------------|
| `npm run dev`         | Run client + server together     |
| `npm run server`      | Run backend only (port 5000)     |
| `npm run client`      | Run frontend only (port 3000)    |
| `npm run seed`        | Seed database with sample data   |
| `npm run build`       | Build frontend for production    |
| `npm run install-all` | Install all dependencies         |

---

## 🎨 Design System

- **Theme**: Dark mode with deep navy backgrounds
- **Fonts**: Sora (headings) + DM Sans (body)
- **Colors**: Indigo primary `#4f46e5`, Cyan accent `#06b6d4`
- **Animations**: Floating hero cards, progress bar transitions
- **Responsive**: Mobile-first, hamburger menu, stacked layouts

---

## 📝 License

MIT © LearnMERN
