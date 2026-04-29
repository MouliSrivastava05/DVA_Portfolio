import React from 'react';

function App() {
  return (
    <>
      <div className="animated-bg">
        <div className="ambient-light ambient-1"></div>
        <div className="ambient-light ambient-2"></div>
        <div className="data-grid"></div>
      </div>
      <div className="container">
      <nav>
        <div className="logo">Mouli Srivastava<span>.</span></div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
        </ul>
      </nav>

      <main>
        <section className="hero">
          <h1>Data Analyst transforming complex data into strategic insights.</h1>
          <p>
            Proficient in Python, SQL, and data visualization. Specializing in exploratory data analysis and dashboard creation to support data-driven decision making.
          </p>
        </section>

        <section id="about">
          <h2 className="section-title">About Me</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '800px', fontSize: '1.05rem', lineHeight: '1.8' }}>
            I am an aspiring Data Analyst with strong skills in Python, SQL, and data visualization tools like Tableau. Proficient in data cleaning, exploratory data analysis (EDA), and dashboard creation to derive meaningful business insights. I have a strong foundation in statistics and problem-solving with a keen interest in using data to support better decision-making.
          </p>
        </section>

        <section id="projects">
          <h2 className="section-title">Selected Projects</h2>
          <div className="project-list">
            
            <div className="project">
              <div className="project-visuals">
                <div className="project-image-wrapper">
                  <img src="/market.png" alt="Market Performance Dashboard" className="project-image" />
                </div>
                <div className="project-info">
                  <h3 className="project-title">Market Performance Analytics</h3>
                  <a href="https://github.com/MouliSrivastava05/DVA_Capstone.git" target="_blank" rel="noreferrer" className="project-link">View Project &rarr;</a>
                </div>
              </div>
              <div className="project-details">
                <ul>
                  <li><strong>Dynamic Dashboarding:</strong> Developed an Excel "Market Performance Control Panel" to analyze 10k+ transactions, tracking $2.29M+ in revenue and key profitability KPIs.</li>
                  <li><strong>Data Engineering:</strong> Optimized dataset reliability by handling geographic nulls and engineering features like "Shipping Delay" to ensure precise metric calculation.</li>
                  <li><strong>Profit Leakage Analysis:</strong> Investigated 18.72% loss-making transactions, identifying a 30% discount threshold responsible for 60% of negative-margin sales.</li>
                  <li><strong>Strategic Insights:</strong> Visualized category and regional trends to provide a decision-support framework for optimizing pricing, logistics, and discount strategies.</li>
                </ul>
              </div>
            </div>

            <div className="project">
              <div className="project-visuals">
                <div className="project-image-wrapper">
                  <img src="/amazon.png" alt="Amazon Electronics Dashboard" className="project-image" />
                </div>
                <div className="project-info">
                  <h3 className="project-title">Amazon Electronics Market Intelligence</h3>
                  <a href="https://github.com/Aman739-code/E_G1_DVACapstone2.git" target="_blank" rel="noreferrer" className="project-link">View Project &rarr;</a>
                </div>
              </div>
              <div className="project-details">
                <ul>
                  <li><strong>ETL & Data Engineering:</strong> Built a Python ETL pipeline to clean 42k+ Amazon records, implementing automated outlier detection and price reconciliation to ensure 100% data integrity for analysis.</li>
                  <li><strong>Classification Engine:</strong> Developed a keyword-based classification algorithm to segment unstructured titles into 20+ categories, enabling granular performance benchmarking across the electronics sector.</li>
                  <li><strong>Analytical Insights:</strong> Performed statistical analysis to correlate discounts, "Best Seller" status, and customer engagement, identifying high-value categories for pricing and inventory optimization.</li>
                  <li><strong>Strategic Visualization:</strong> Designed an interactive Tableau dashboard to track market trends and KPIs, providing stakeholders with visual intelligence on customer satisfaction and competitive positioning.</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

        <section id="skills">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-container">
            <div className="skill-group">
              <h3>Languages & Databases</h3>
              <div className="skill-tags">
                <span className="tag">Python</span>
                <span className="tag">MySQL</span>
              </div>
            </div>
            <div className="skill-group">
              <h3>Libraries</h3>
              <div className="skill-tags">
                <span className="tag">Pandas</span>
                <span className="tag">NumPy</span>
                <span className="tag">Matplotlib</span>
                <span className="tag">Seaborn</span>
              </div>
            </div>
            <div className="skill-group">
              <h3>Visualization & Tools</h3>
              <div className="skill-tags">
                <span className="tag">Tableau</span>
                <span className="tag">Looker Studio</span>
                <span className="tag">Excel</span>
                <span className="tag">Google Sheets</span>
              </div>
            </div>
            <div className="skill-group">
              <h3>Core Competencies</h3>
              <div className="skill-tags">
                <span className="tag">Statistics</span>
                <span className="tag">Data Cleaning</span>
                <span className="tag">Feature Engineering</span>
                <span className="tag">EDA</span>
              </div>
            </div>
          </div>
        </section>

        <section id="education">
          <h2 className="section-title">Education & Co-curricular</h2>
          <div className="edu-list">
            
            <div className="edu-item">
              <div className="edu-date">2024 &mdash; Present</div>
              <div className="edu-content">
                <h3>Rishihood University</h3>
                <p>Bachelor of Technology (Artificial Intelligence) • Delhi-NCR</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: '500' }}>Grade: 7.2/10.0</p>
              </div>
            </div>

            <div className="edu-item">
              <div className="edu-date">2023 &mdash; 2024</div>
              <div className="edu-content">
                <h3>Lal Bahadur Shastri School</h3>
                <p>Intermediate (Class XII) • Kota, Rajasthan</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: '500' }}>Grade: 78.2%</p>
              </div>
            </div>

            <div className="edu-item">
              <div className="edu-date">2021 &mdash; 2022</div>
              <div className="edu-content">
                <h3>Lucknow Public School</h3>
                <p>Matriculation (Class X) • Lucknow, UP</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: '500' }}>Grade: 89.9%</p>
              </div>
            </div>

          </div>
        </section>

        <section id="contact">
          <h2 className="section-title">Get In Touch</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '1.05rem' }}>
            I am always open to discussing data-driven projects, analytical opportunities, or partnerships. Let's connect!
          </p>
          <div className="contact-bar">
            <a href="mailto:moulisrivastava5@gmail.com" className="contact-item">
              <i className="fas fa-envelope"></i> moulisrivastava5@gmail.com
            </a>
            <a href="https://linkedin.com/in/mouli-srivastava-083298333" target="_blank" rel="noreferrer" className="contact-item">
              <i className="fab fa-linkedin"></i> LinkedIn
            </a>
            <span className="contact-item" style={{ pointerEvents: 'none' }}>
              <i className="fas fa-map-marker-alt"></i> Delhi-NCR
            </span>
          </div>
        </section>

      </main>

      <footer>
        <p>&copy; 2026 Mouli Srivastava. All rights reserved.</p>
      </footer>
    </div>
    </>
  );
}

export default App;
