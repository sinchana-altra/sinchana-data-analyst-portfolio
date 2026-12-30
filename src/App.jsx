
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <h2 className="logo">Sinchana.</h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HOME */}
      <section className="home" id="home">
        <div className="home-content">

          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Sinchana HR</span>
          </h1>

          <h2>Aspiring Data Analyst</h2>

          <p className="description">
            Electronics and Communication Engineering graduate
            passionate about Data Analytics, Python, SQL and
            Microsoft Excel. I enjoy cleaning data, analyzing
            information and transforming raw data into meaningful
            business insights.
          </p>

          <div className="home-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects
            </a>

            <a href="#contact" className="outline-btn">
              Contact Me
            </a>
          </div>

        </div>
      </section>

      {/* ABOUT ME */}
      <section className="about section" id="about">

        <h2 className="section-title">About Me</h2>

        <div className="about-content">

          <h3>Hello! I'm Sinchana HR</h3>

          <p>
            I am a Bachelor of Engineering graduate in
            Electronics and Communication Engineering from
            Kalpataru Institute of Technology, Tiptur.

            I am passionate about Data Analytics and interested
            in converting raw data into useful information for
            business decision-making.

            I am developing my skills in Python, SQL,
            Microsoft Excel and Pandas. I have worked on
            practical projects involving data cleaning,
            data validation, exploratory data analysis,
            KPI calculation and dashboard development.

            I am looking for an opportunity as a Data Analyst
            where I can apply my analytical skills and continue
            learning.
          </p>

          <div className="about-details">
            <p><strong>Full Name:</strong> Sinchana HR</p>
            <p><strong>Degree:</strong> BE - Electronics and Communication Engineering</p>
            <p><strong>College:</strong> Kalpataru Institute of Technology</p>
            <p><strong>Graduation:</strong> 2026</p>
            <p><strong>Location:</strong> Bengaluru, Karnataka</p>
            <p><strong>Career Interest:</strong> Data Analyst</p>
          </div>

        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="skills section" id="skills">

        <h2 className="section-title">Technical Skills</h2>

        <p className="section-description">
          Tools and technologies I use for data analysis
          and problem-solving.
        </p>

        <div className="skills-container">

          <div className="skill-card">
            <h3>Python</h3>
            <p>Python Basics, Pandas, Data Structures</p>
          </div>

          <div className="skill-card">
            <h3>SQL</h3>
            <p>MySQL, Joins, Subqueries, Group By, Window Functions</p>
          </div>

          <div className="skill-card">
            <h3>Microsoft Excel</h3>
            <p>Data Cleaning, VLOOKUP, Pivot Tables, Formulas</p>
          </div>

          <div className="skill-card">
            <h3>Data Analysis</h3>
            <p>Data Cleaning, EDA, Data Validation, KPI Analysis</p>
          </div>

          <div className="skill-card">
            <h3>Data Visualization</h3>
            <p>Charts, Reports, Data Interpretation</p>
          </div>

          <div className="skill-card">
            <h3>Tools & Platforms</h3>
            <p>Jupyter Notebook, VS Code, MySQL Workbench, GitHub</p>
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">

        <h2 className="section-title">My Projects</h2>

        <p className="section-description">
          Practical projects demonstrating my technical
          and analytical skills.
        </p>

        <div className="project-container">

          {/* PANDAS PROJECT */}
          <div className="project-card">
            <span className="project-tag">Python & Pandas</span>

            <h3>Retail Sales Data Analysis</h3>

            <p>
              Analyzed a retail sales dataset containing
              customer, product, order and transaction details.
              Performed data cleaning, handled missing values,
              removed duplicate records, validated data and
              performed feature engineering.
            </p>

            <h4>Key Activities</h4>
            <ul>
              <li>Data cleaning and preprocessing</li>
              <li>Missing value and duplicate handling</li>
              <li>Exploratory Data Analysis</li>
              <li>KPI calculation and sales analysis</li>
              <li>Category and city-wise analysis</li>
            </ul>

            <h4>Tools Used</h4>
            <p>Python | Pandas | Jupyter Notebook</p>

            <div className="project-result">
              <h4>Key Results</h4>
              <p>Total Orders: 2,494</p>
              <p>Unique Customers: 495</p>
              <p>Net Sales: ₹9,47,08,535.51</p>
              <p>Top Revenue Category: Fashion</p>
              <p>Top Revenue City: Chennai</p>
            </div>
          </div>

          {/* CASE STUDY */}
          <div className="project-card">
            <span className="project-tag">Data Analytics Case Study</span>

            <h3>Customer Support Service Operations</h3>

            <p>
              Analyzed customer support service operations
              to understand customer satisfaction and
              escalation performance. Evaluated service
              metrics and compared performance before
              and after the analysis.
            </p>

            <h4>Key Activities</h4>
            <ul>
              <li>Customer support data analysis</li>
              <li>CSAT analysis</li>
              <li>Escalation rate calculation</li>
              <li>Service performance comparison</li>
              <li>Pivot table analysis</li>
            </ul>

            <h4>Tools Used</h4>
            <p>Microsoft Excel | Pivot Tables | Data Analysis</p>

            <div className="project-result">
              <h4>Key Results</h4>
              <p>Analyzed customer satisfaction metrics.</p>
              <p>Compared escalation rates before and after analysis.</p>
              <p>Created delivery analysis using Pivot Tables.</p>
            </div>
          </div>

          {/* GRIDSENSE PROJECT */}
          <div className="project-card">
            <span className="project-tag">Analytics Dashboard</span>

            <h3>GridSense Energy Analytics</h3>

            <p>
              Developed an energy analytics dashboard
              to monitor energy-related information,
              assets, alerts and forecast records.
              Built a web interface connected to
              a FastAPI backend.
            </p>

            <h4>Key Activities</h4>
            <ul>
              <li>Energy data monitoring</li>
              <li>Dashboard development</li>
              <li>API integration</li>
              <li>Asset and alert monitoring</li>
              <li>Forecast data presentation</li>
            </ul>

            <h4>Tools Used</h4>
            <p>React.js | FastAPI | Python</p>

            <div className="project-result">
              <h4>Project Overview</h4>
              <p>10 Assets</p>
              <p>3 Alerts</p>
              <p>4 Forecast Records</p>
              <p>2 High-Risk Records</p>
            </div>
          </div>

        </div>
      </section>

      {/* EDUCATION */}
      <section className="education section" id="education">

        <h2 className="section-title">Education</h2>

        <div className="education-card">
          <h3>Bachelor of Engineering</h3>
          <p>Electronics and Communication Engineering</p>
          <p>Kalpataru Institute of Technology, Tiptur</p>
          <p>CGPA: 7.78</p>
        </div>

      </section>

      {/* CERTIFICATIONS */}
      <section className="certifications section" id="certifications">

        <h2 className="section-title">Certifications</h2>

        <div className="cert-container">
          <div className="cert-card">
            IBM - Data Analysis with Python
          </div>

          <div className="cert-card">
            Infosys Springboard - Python and AI
          </div>

          <div className="cert-card">
            TCS iON - Career Edge
          </div>

          <div className="cert-card">
            Cisco - Modern AI
          </div>
        </div>

      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">

        <h2 className="section-title">Contact Me</h2>

        <p className="section-description">
          I am looking for Data Analyst opportunities.
          Feel free to connect with me.
        </p>

        <div className="contact-container">

          <p>
            <strong>Location:</strong> Bengaluru, Karnataka, India
          </p>

          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:sinchanahr679@gmail.com">
              sinchanahr679@gmail.com
            </a>
          </p>

          <p>
            <strong>GitHub:</strong>{' '}
            <a
              href="https://github.com/sinchana-altra"
              target="_blank"
              rel="noreferrer"
            >
              github.com/sinchana-altra
            </a>
          </p>

          <p>
            <strong>LinkedIn:</strong>{' '}
            <a
              href="https://www.linkedin.com/in/sinchanahr/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/sinchanahr
            </a>
          </p>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © 2026 Sinchana HR. All Rights Reserved.
        </p>
        <p>Designed and Developed by Sinchana HR</p>
      </footer>

    </div>
  )
}

export default App
