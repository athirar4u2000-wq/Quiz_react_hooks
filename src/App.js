import React, { useState, useEffect, createContext, useContext } from 'react';

const questions = [
  {
    id: 1,
    questionText: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyper Tabular Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    id: 2,
    questionText: "Which HTML element is used to define the largest heading?",
    options: ["<heading>", "<h6>", "<head>", "<h1>"],
    answer: "<h1>"
  },
  {
    id: 3,
    questionText: "What is the correct HTML element for inserting a line break?",
    options: ["<br>", "<lb>", "<break>", "<newline>"],
    answer: "<br>"
  },
  {
    id: 4,
    questionText: "Which character is used to indicate an end tag in HTML?",
    options: ["<", "*", "/", "^"],
    answer: "/"
  },
  {
    id: 5,
    questionText: "Which HTML attribute is used to define inline styles?",
    options: ["class", "font", "styles", "style"],
    answer: "style"
  },
  {
    id: 6,
    questionText: "Choose the correct HTML element to define important text:",
    options: ["<strong>", "<important>", "<i>", "<b>"],
    answer: "<strong>"
  },
  {
    id: 7,
    questionText: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    id: 8,
    questionText: "Which HTML element is used to display an image?",
    options: ["<picture>", "<image>", "<img>", "<src>"],
    answer: "<img>"
  },
  {
    id: 9,
    questionText: "An ordered list in HTML starts with which tag?",
    options: ["<ul>", "<li>", "<list>", "<ol>"],
    answer: "<ol>"
  },
  {
    id: 10,
    questionText: "Which HTML5 element is used to define the footer of a document or section?",
    options: ["<bottom>", "<footer>", "<section>", "<foot>"],
    answer: "<footer>"
  }
];

const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: '', email: '', isLoggedIn: false });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

// --- Header Component ---
const Header = () => {
  const { user } = useContext(UserContext);
  return (
    <header className="app-header">
      <h1>🧠 HTML Quiz Portal</h1>
      {user.isLoggedIn && (
        <div className="user-info">
          <span>👤 {user.name} ({user.email})</span>
        </div>
      )}
    </header>
  );
};

// --- Login Component ---
const Login = () => {
  const { setUser } = useContext(UserContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      setUser({ name, email, isLoggedIn: true });
    }
  };

  return (
    <div className="login-container">
      <h2>Welcome to the HTML Quiz</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Enter Full Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          type="email" 
          placeholder="Enter Email ID" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <button type="submit">Start Quiz</button>
      </form>
    </div>
  );
};

// --- Result Component ---
// Added timedOut prop to display the custom time over message banner
const Result = ({ score, total, onRestart, timedOut }) => {
  const { user } = useContext(UserContext);
  const percentage = Math.round((score / total) * 100);
  const wrongAnswers = total - score;

  let performanceMessage = "";
  let messageClass = "";

  if (percentage > 80) {
    performanceMessage = "Excellent!";
    messageClass = "excellent";
  } else if (percentage >= 60) {
    performanceMessage = "Good!";
    messageClass = "good";
  } else {
    performanceMessage = "Needs Improvement.";
    messageClass = "improve";
  }

  return (
    <div className="result-container">
      {/* Time over message banner */}
      {timedOut && (
        <div className="timeout-banner" style={{ backgroundColor: '#ffcccc', color: '#cc0000', padding: '10px', borderRadius: '5px', marginBottom: '15px', fontWeight: 'bold', textAlign: 'center' }}>
          ⏰ Time's up! Your quiz has been auto-submitted.
        </div>
      )}

      <h2>Quiz Results</h2>
      <hr />
      <div className="result-details">
        <p><strong>Candidate Name:</strong> <span>{user.name}</span></p>
        <p><strong>Email ID:</strong> <span>{user.email}</span></p>
        <p><strong>Total Questions:</strong> <span>{total}</span></p>
        <p><strong>Correct Answers:</strong> <span>{score}</span></p>
        <p><strong>Wrong Answers:</strong> <span>{wrongAnswers}</span></p>
        <p><strong>Final Score:</strong> <span>{score} / {total}</span></p>
        <p><strong>Percentage:</strong> <span>{percentage}%</span></p>
      </div>

      <div className={`feedback-box ${messageClass}`}>
        <h3>Performance: {performanceMessage}</h3>
      </div>

      <button className="restart-btn" onClick={onRestart}>Restart Quiz</button>
    </div>
  );
};

// --- Quiz Component ---
const Quiz = () => {
  const { user } = useContext(UserContext);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false); // Track if termination was due to time

  // Countdown timer loop
  useEffect(() => {
    if (timeLeft === 0) {
      setIsTimedOut(true); // Flag the timeout 
      setIsSubmitted(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleOptionSelect = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: option
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    if (!selectedAnswers[currentQuestion]) {
      alert("Please select an answer before submitting!");
      return;
    }
    setIsSubmitted(true);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setTimeLeft(60);
    setIsSubmitted(false);
    setIsTimedOut(false); // Reset the timeout tracking flag
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) {
        score++;
      }
    });
    return score;
  };

  if (isSubmitted) {
    return (
      <Result 
        score={calculateScore()} 
        total={questions.length} 
        onRestart={handleRestart} 
        timedOut={isTimedOut}
      />
    );
  }

  const currentQData = questions[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-meta">
        <h3>User: {user.name}</h3>
        <div className={`timer ${timeLeft <= 10 ? 'urgent' : ''}`}>
          ⏰ Time Left: {timeLeft}s
        </div>
      </div>

      <div className="progress">
        Question {currentQuestion + 1} of {questions.length}
      </div>

      <div className="question-card">
        <h3>{currentQData.questionText}</h3>
        <div className="options-list">
          {currentQData.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${selectedAnswers[currentQuestion] === option ? 'selected' : ''}`}
              onClick={() => handleOptionSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="navigation-controls">
        <button onClick={handlePrev} disabled={currentQuestion === 0}>
          Previous
        </button>
        
        {currentQuestion === questions.length - 1 ? (
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Quiz
          </button>
        ) : (
          <button onClick={handleNext} disabled={!selectedAnswers[currentQuestion]}>
            Next
          </button>
        )}
      </div>
    </div>
  );
};

const MainApp = () => {
  const { user } = useContext(UserContext);

  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        {!user.isLoggedIn ? <Login /> : <Quiz />}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <UserProvider>
      <MainApp />
    </UserProvider>
  );
}