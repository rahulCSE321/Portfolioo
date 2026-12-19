import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Technology in Computer Science And Engineering</h4>
                <h5>Sharda University</h5>
              </div>
              <h3>2020-2024</h3>
            </div>
            <p>
              With a strong foundation in Object-Oriented Programming (OOP), Data Structures and Algorithms (DSA), Database Management Systems (DBMS), Operating Systems, Computer Networks, Computer Architecture, Software Engineering Principles, System Design, Design Patterns, Distributed Systems, Cloud Computing, Cybersecurity, Web Technologies, Mobile Computing, Artificial Intelligence, Machine Learning, and Data Management.


            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Scriza Pvt Ltd</h5>
              </div>
              <h3>2024 - Now</h3>
            </div>
            <p>
              Developed and managed web projects, mobile applications including
              frontend/backend, CMS dashboards, and responsive, accessible
              software with React, Angular, Next.js, Node.js, Django, Java,
              MySQL, MongoDB, and JavaScript.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in"></div>
            <p>
              Built web features, product prototypes, and reusable
              components/microservices, and implemented UI improvements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
