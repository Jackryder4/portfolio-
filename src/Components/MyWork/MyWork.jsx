// MyWork.jsx
import React, { useState } from 'react';
import './MyWork.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import arrow_icon from '../../assets/arrow_icon.svg';
import work1 from '../../assets/project_1.png';
import work2 from '../../assets/project_2.png';
import work3 from '../../assets/project_3.png';
import work4 from '../../assets/project_4.png';
import work5 from '../../assets/project_5.png';
import work6 from '../../assets/project_6.png';

const Work_Data = [
  {
    w_no: '01',
    w_name: 'Project One',
    w_desc:
      'A short summary of Project One. Describe the tech stack, role and the outcome. This section can be longer, so Read More toggles the full text.',
    img: work1,
  },
  {
    w_no: '02',
    w_name: 'Project Two',
    w_desc:
      'Project Two focused on responsive UI and performance optimizations. Include contributions, libraries used and a measurable result (e.g., 30% faster).',
    img: work2,
  },
  {
    w_no: '03',
    w_name: 'Project Three',
    w_desc:
      'Project Three was about backend APIs, authentication flows and deployment pipelines. Add any interesting challenges or metrics here.',
    img: work3,
  },
  {
    w_no: '04',
    w_name: 'Project Four',
    w_desc:
      'Project Four is a product design + implementation that solved X problem for Y users. Mention frameworks, integrations and testing approach.',
    img: work4,
  },
  {
    w_no: '05',
    w_name: 'Project Five',
    w_desc:
      'Project Five covers data visualization and analytics. Explain the charting approach, datasets, and insights delivered to stakeholders.',
    img: work5,
  },
  {
    w_no: '06',
    w_name: 'Project Six',
    w_desc:
      'Project Six is a prototype / POC demonstrating an innovative feature. Highlight the core idea, constraints and what you learned from it.',
    img: work6,
  },
];

const MyWork = () => {
  const [showFullContent, setShowFullContent] = useState({});

  const handleReadMoreClick = (index) => {
    setShowFullContent((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section id="work" className="mywork">
      <div className="mywork-title">
        <h1>My Work</h1>
        <img src={theme_pattern} alt="pattern" />
      </div>

      <div className="mywork-container">
        {Work_Data.map((work, index) => (
          <div key={index} className="mywork-item">
            <img src={work.img} alt={work.w_name} />

            <div className="overlay">
              <h2>{work.w_name}</h2>
              <div
                className="mywork-showmore"
                onClick={() => handleReadMoreClick(index)}
                role="button"
                tabIndex={0}
                onKeyPress={() => handleReadMoreClick(index)}
              >
                <a>
                  {showFullContent[index] ? 'Read Less' : 'Read More'}
                  <img src={arrow_icon} alt="arrow" />
                </a>
              </div>
            </div>

            {/* below the image show number + description (collapsed/expanded) */}
            <div style={{ padding: '16px 0' }}>
              <h3>{work.w_no}</h3>
              {!showFullContent[index] ? (
                <p>
                  {work.w_desc.length > 120
                    ? work.w_desc.substring(0, 120) + '...'
                    : work.w_desc}
                </p>
              ) : (
                <p>{work.w_desc}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyWork;
