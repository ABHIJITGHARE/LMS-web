const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
const Quiz = require('./models/Quiz');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB Connected');

  await User.deleteMany();
  await Course.deleteMany();
  await Lesson.deleteMany();
  await Quiz.deleteMany();

  // Users
  const admin = await User.create({ name: 'Admin User', email: 'admin@lms.com', password: 'admin123', role: 'admin' });
  const student = await User.create({ name: 'Ravi Kumar', email: 'ravi@lms.com', password: 'ravi123', role: 'student' });
  console.log('👤 Admin: admin@lms.com / admin123');
  console.log('👤 Student: ravi@lms.com / ravi123');

  // ── Course 1: JavaScript ─────────────────────────────────────────────────
  const jsCourse = await Course.create({
    title: 'JavaScript Fundamentals',
    description: 'Learn the core concepts of JavaScript from scratch. Perfect for beginners who want to start web development.',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=500',
    category: 'Programming',
    level: 'Beginner',
    duration: '10 hours',
    isPublished: true,
    tags: ['javascript', 'web', 'beginner'],
  });

  const jsLessons = await Lesson.insertMany([
    { course: jsCourse._id, title: 'Introduction to JavaScript', content: 'JavaScript is a lightweight, interpreted programming language with first-class functions. It is most well-known as the scripting language for Web pages.', videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk', duration: 15, order: 1, isPreview: true },
    { course: jsCourse._id, title: 'Variables & Data Types', content: 'Variables store data values. In JS we use let, const and var. Data types include strings, numbers, booleans, null, undefined, objects and symbols.', videoUrl: 'https://www.youtube.com/embed/edlFjlzxkSI', duration: 20, order: 2 },
    { course: jsCourse._id, title: 'Functions & Scope', content: 'A function is a reusable block of code. Scope determines the accessibility of variables. JS has global scope, function scope, and block scope.', videoUrl: 'https://www.youtube.com/embed/iLWTnMzWtj4', duration: 25, order: 3 },
    { course: jsCourse._id, title: 'Arrays & Objects', content: 'Arrays store multiple values in a single variable using square brackets. Objects store key-value pairs using curly braces.', videoUrl: 'https://www.youtube.com/embed/oigfaZ5ApsM', duration: 30, order: 4 },
    { course: jsCourse._id, title: 'DOM Manipulation', content: 'The DOM represents the HTML document as a tree of nodes. JavaScript can add, change, and remove HTML elements and attributes.', videoUrl: 'https://www.youtube.com/embed/0ik6X4DJKCc', duration: 35, order: 5 },
  ]);

  await Course.findByIdAndUpdate(jsCourse._id, { lessons: jsLessons.map(l => l._id) });

  const jsQuiz = await Quiz.create({
    course: jsCourse._id,
    title: 'JavaScript Fundamentals Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      { question: 'Which keyword declares a constant in JavaScript?', options: ['var', 'let', 'const', 'static'], correctAnswer: 2, explanation: 'const declares a block-scoped constant.' },
      { question: 'What does DOM stand for?', options: ['Document Object Model', 'Data Object Method', 'Display Object Manager', 'Dynamic Object Module'], correctAnswer: 0, explanation: 'DOM stands for Document Object Model.' },
      { question: 'Which method adds an element to the end of an array?', options: ['push()', 'pop()', 'shift()', 'unshift()'], correctAnswer: 0, explanation: 'push() adds one or more elements to the end of an array.' },
      { question: 'What is the output of typeof null?', options: ['"null"', '"undefined"', '"object"', '"boolean"'], correctAnswer: 2, explanation: 'typeof null returns "object" — a known JS quirk.' },
      { question: 'How do you write a comment in JavaScript?', options: ['<!-- comment -->', '# comment', '// comment', '** comment'], correctAnswer: 2, explanation: '// is used for single-line comments in JavaScript.' },
    ],
  });
  await Course.findByIdAndUpdate(jsCourse._id, { $push: { quizzes: jsQuiz._id } });

  // ── Course 2: React ───────────────────────────────────────────────────────
  const reactCourse = await Course.create({
    title: 'React for Beginners',
    description: 'Build modern UIs with React. Learn components, hooks, state management and more with hands-on projects.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500',
    category: 'Frontend',
    level: 'Intermediate',
    duration: '8 hours',
    isPublished: true,
    tags: ['react', 'frontend', 'javascript'],
  });

  const reactLessons = await Lesson.insertMany([
    { course: reactCourse._id, title: 'What is React?', content: 'React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small, isolated pieces of code called components.', videoUrl: 'https://www.youtube.com/embed/Tn6-PIqc4UM', duration: 12, order: 1, isPreview: true },
    { course: reactCourse._id, title: 'JSX & Components', content: 'JSX allows us to write HTML in JavaScript. Components let you split the UI into independent, reusable pieces.', videoUrl: 'https://www.youtube.com/embed/7fPXI_MnBOY', duration: 22, order: 2 },
    { course: reactCourse._id, title: 'Props & State', content: 'Props pass data between components. State manages local component data that can change over time and triggers re-renders.', videoUrl: 'https://www.youtube.com/embed/IYvD9oBCuJI', duration: 28, order: 3 },
    { course: reactCourse._id, title: 'useEffect Hook', content: 'useEffect lets you perform side effects in function components such as data fetching, subscriptions, and manually changing the DOM.', videoUrl: 'https://www.youtube.com/embed/0ZJgIjIuY7U', duration: 32, order: 4 },
  ]);

  await Course.findByIdAndUpdate(reactCourse._id, { lessons: reactLessons.map(l => l._id) });

  const reactQuiz = await Quiz.create({
    course: reactCourse._id,
    title: 'React Basics Quiz',
    passingScore: 70,
    timeLimit: 10,
    questions: [
      { question: 'What hook manages state in functional components?', options: ['useEffect', 'useState', 'useRef', 'useContext'], correctAnswer: 1, explanation: 'useState is the hook for managing local state.' },
      { question: 'What does JSX stand for?', options: ['JavaScript XML', 'JavaScript Extension', 'Java Syntax XML', 'None'], correctAnswer: 0, explanation: 'JSX stands for JavaScript XML.' },
      { question: 'How do you pass data to a child component?', options: ['State', 'Props', 'Context', 'Refs'], correctAnswer: 1, explanation: 'Props (properties) are used to pass data to child components.' },
      { question: 'Which hook handles side effects?', options: ['useState', 'useCallback', 'useEffect', 'useMemo'], correctAnswer: 2, explanation: 'useEffect is used for side effects like API calls.' },
    ],
  });
  await Course.findByIdAndUpdate(reactCourse._id, { $push: { quizzes: reactQuiz._id } });

  // ── Course 3: Node.js ─────────────────────────────────────────────────────
  const nodeCourse = await Course.create({
    title: 'Node.js & Express Mastery',
    description: 'Master backend development with Node.js and Express. Build REST APIs, connect to MongoDB and implement authentication.',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500',
    category: 'Backend',
    level: 'Intermediate',
    duration: '12 hours',
    isPublished: true,
    tags: ['nodejs', 'express', 'backend', 'api'],
  });

  const nodeLessons = await Lesson.insertMany([
    { course: nodeCourse._id, title: 'Intro to Node.js', content: 'Node.js is a JavaScript runtime built on Chrome V8 engine. It allows JavaScript to run on the server side.', videoUrl: 'https://www.youtube.com/embed/TlB_eWDSMt4', duration: 18, order: 1, isPreview: true },
    { course: nodeCourse._id, title: 'Express.js Basics', content: 'Express is a minimal and flexible Node.js web application framework that provides a robust set of features for building APIs.', videoUrl: 'https://www.youtube.com/embed/L72fhGm1tfE', duration: 24, order: 2 },
    { course: nodeCourse._id, title: 'REST APIs with Express', content: 'REST APIs allow different applications to communicate over HTTP using standard methods like GET, POST, PUT and DELETE.', videoUrl: 'https://www.youtube.com/embed/pKd0Rpw7O48', duration: 30, order: 3 },
    { course: nodeCourse._id, title: 'MongoDB & Mongoose', content: 'MongoDB is a NoSQL database that stores data in JSON-like documents. Mongoose provides a schema-based solution to model application data.', videoUrl: 'https://www.youtube.com/embed/vjf774RKrLc', duration: 35, order: 4 },
    { course: nodeCourse._id, title: 'Authentication with JWT', content: 'JWT (JSON Web Token) is a compact way to securely transmit information between parties as a JSON object. Used for stateless authentication.', videoUrl: 'https://www.youtube.com/embed/mbsmsi7l3r4', duration: 40, order: 5 },
  ]);

  await Course.findByIdAndUpdate(nodeCourse._id, { lessons: nodeLessons.map(l => l._id) });

  const nodeQuiz = await Quiz.create({
    course: nodeCourse._id,
    title: 'Node.js & Express Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      { question: 'What is Node.js built on?', options: ['SpiderMonkey', 'V8 Engine', 'Chakra', 'Rhino'], correctAnswer: 1, explanation: "Node.js is built on Google Chrome's V8 JavaScript engine." },
      { question: 'Which method handles GET requests in Express?', options: ['app.post()', 'app.put()', 'app.get()', 'app.delete()'], correctAnswer: 2, explanation: 'app.get() handles HTTP GET requests.' },
      { question: 'What does REST stand for?', options: ['Remote Execution State Transfer', 'Representational State Transfer', 'Request State Transfer', 'None'], correctAnswer: 1, explanation: 'REST = Representational State Transfer.' },
      { question: 'Which package is used for password hashing?', options: ['crypto', 'bcryptjs', 'hashlib', 'md5'], correctAnswer: 1, explanation: 'bcryptjs is commonly used for password hashing in Node.' },
      { question: 'What does JWT stand for?', options: ['Java Web Token', 'JSON Web Token', 'JavaScript Web Tag', 'None'], correctAnswer: 1, explanation: 'JWT stands for JSON Web Token.' },
    ],
  });
  await Course.findByIdAndUpdate(nodeCourse._id, { $push: { quizzes: nodeQuiz._id } });

  console.log('📚 3 courses seeded with lessons and quizzes');
  console.log('\n🎉 Database seeded successfully!');
  process.exit();
};

seed().catch((err) => { console.error(err); process.exit(1); });
