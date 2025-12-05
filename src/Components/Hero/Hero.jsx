import React from 'react';
import './Hero.css';
import profile_img from '../../assets/elvis.jpeg';
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="Profile" />
      <h1><span>Hi, I'm Elvis,</span> I am a finance educator and a creative storyteller</h1>
      <p>
         I break down finance with structure and rebuild it with story,
Blending experience in research, content creation, and education to make learning feel alive and meaningful.
      </p>
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink>
        </div>
        <a
          className="hero-resume"
          href="https://drive.google.com/file/d/1wEFvwtjyu2xKRnWkBgszCAhOw1_mab5w/view?usp=drive_link" // Direct download link
          download="Elvis_Mathew_Resume.pdf" // Optional: specify filename for the download
        >
          My Resume
        </a>
      </div>
    </div>
  );
};

export default Hero;