```jsx
import "./App.css";
import profile from "./assets/profile.png";

function App() {
  return (
    <div className="resume">

      {/* LEFT PANEL */}
      <div className="left">

        <div className="profile-section">
          <img
            src={profile}
            alt="Praneetha"
            className="profile-pic"
          />

          <h1>Praneetha</h1>
          <h2>Tatiparthi</h2>

          <p className="role">
            Computer Science Engineering Student
          </p>
        </div>

        <div className="section">
          <h3>CONTACT</h3>

          <p>📞 +91 XXXXX XXXXX</p>
          <p>📧 praneetha@gmail.com</p>
          <p>📍 Andhra Pradesh, India</p>
        </div>

        <div className="section">
          <h3>EDUCATION</h3>

          <div className="education">
            <h4>B.Tech CSE</h4>
            <p>KL University</p>
            <p>2025 - 2029</p>
          </div>

          <div className="education">
            <h4>Intermediate (MPC)</h4>
            <p>2023 - 2025</p>
            <p><strong>Percentage: 96%</strong></p>
          </div>

          <div className="education">
            <h4>SSC</h4>
            <p>2022 - 2023</p>
            <p><strong>Percentage: 95%</strong></p>
          </div>
        </div>

        <div className="section">
          <h3>LINKS</h3>

          <p>🔗 LinkedIn</p>
          <p>🔗 GitHub</p>
          <p>🔗 Portfolio</p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right">

        <div className="content-section">
          <h2>PROFESSIONAL SUMMARY</h2>

          <p>
            Highly motivated Computer Science Engineering student with
            strong skills in Python, Java, React, SQL, Artificial
            Intelligence, Machine Learning and Data Analytics.
            Passionate about building innovative software solutions
            and continuously learning emerging technologies.
          </p>
        </div>

        <div className="content-section">
          <h2>TECHNICAL SKILLS</h2>

          <div className="skill">
            <span>Python</span>
            <div className="bar"><div className="fill fill90"></div></div>
          </div>

          <div className="skill">
            <span>Java</span>
            <div className="bar"><div className="fill fill85"></div></div>
          </div>

          <div className="skill">
            <span>React JS</span>
            <div className="bar"><div className="fill fill80"></div></div>
          </div>

          <div className="skill">
            <span>Machine Learning</span>
            <div className="bar"><div className="fill fill75"></div></div>
          </div>

          <div className="skill">
            <span>SQL</span>
            <div className="bar"><div className="fill fill85"></div></div>
          </div>
        </div>

        <div className="content-section">
          <h2>PROJECTS</h2>

          <div className="card">
            <h3>Student Performance Prediction</h3>
            <p>
              Built a machine learning model to predict student
              performance using attendance and academic data.
            </p>
          </div>

          <div className="card">
            <h3>Smart Attendance Management System</h3>
            <p>
              Designed an attendance tracking application with
              reporting and analytics dashboard.
            </p>
          </div>

          <div className="card">
            <h3>AI Resume Analyzer</h3>
            <p>
              Developed a system that analyzes resumes and
              extracts important skills automatically.
            </p>
          </div>

          <div className="card">
            <h3>Personal Finance Tracker</h3>
            <p>
              Created an application to manage expenses,
              budgets and spending analytics.
            </p>
          </div>
        </div>

        <div className="content-section">
          <h2>CERTIFICATIONS</h2>

          <ul>
            <li>Python Programming</li>
            <li>Data Analytics Using Python</li>
            <li>Machine Learning Fundamentals</li>
            <li>Web Development with React JS</li>
            <li>Introduction to Artificial Intelligence</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>ACHIEVEMENTS</h2>

          <ul>
            <li>Maintained excellent academic performance.</li>
            <li>Successfully completed multiple technical projects.</li>
            <li>Participated in coding and technical workshops.</li>
            <li>Strong analytical and problem-solving abilities.</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>STRENGTHS</h2>

          <ul>
            <li>Quick Learner</li>
            <li>Problem Solving</li>
            <li>Team Collaboration</li>
            <li>Leadership Skills</li>
            <li>Adaptability</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>LANGUAGES</h2>

          <ul>
            <li>English</li>
            <li>Telugu</li>
            <li>Hindi</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default App;
```
