import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/elvi1.jpeg'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_img} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I am a finance educator with 5 years of experience in investment training, market research, and curriculum design. My background in teaching and financial analysis has strengthened my ability to break down complex topics and present them in a structured, meaningful way. Combining technical depth with thoughtful storytelling, I curate insights that are accurate, practical, and accessible for learners and brands.</p>
                    <p>My passion lies in using creative storytelling to bring technical concepts to life. I believe finance becomes more relatable when delivered with context, narrative, and emotion allowing people to connect the numbers with real decisions. Through this blend of logic and creativity, I curate insights that spark curiosity, deepen understanding, and make the world of finance feel approachable to everyone.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>Financial Analysis</p><hr style={{width:"90%"}}/></div>
                    <div className="about-skill"><p>Financial Research</p><hr style={{width:"90%"}}/></div>
                    <div className="about-skill"><p>Valuation</p><hr style={{width:"90%"}}/></div>
                    <div className="about-skill"><p>FA & TA</p><hr style={{width:"90%"}}/></div>
                    <div className="about-skill"><p>Creative Storytelling</p><hr style={{width:"90%"}}/></div>
                    <div className="about-skill"><p>Content curation</p><hr style={{width:"90%"}}/></div>
                    <div className="about-skill"><p>Content Writing</p><hr style={{width:"90%"}}/></div>
                     <div className="about-skill"><p>Performance ads</p><hr style={{width:"90%"}}/></div>
                    
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>5+</h1>
                <p>YEARS OF  EXPERIENCE IN FINTECH</p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>1000+</h1>
                <p>STUDENTS MENTORED IN FINANCE</p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>100+</h1>
                <p>RESEARCH-DRIVEN CONTENT PIECES CREATED</p>

            </div>
        </div>
    </div>
  )
}

export default About