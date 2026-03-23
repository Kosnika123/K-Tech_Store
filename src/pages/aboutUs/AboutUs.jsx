import React from 'react';
import { NavLink } from 'react-router-dom';
// import Navbar from '../../component/Navbar/Navbar';
import heroBg from '../../image/Hero4.jpg';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';


// Component for individual animated stats
const StatItem = ({ end, suffix, label, decimals = 0 }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div ref={ref}>
      <div className="stat-num">
        {inView ? (
          <CountUp end={end} duration={2.5} suffix={suffix} decimals={decimals} />
        ) : (
          `0${suffix}`
        )}
      </div>
      <p>{label}</p>
    </div>
  );
};

const AboutUs = () => {
  const teamMembers = [
    { name: 'John Doe', role: 'CEO & Founder' },
    { name: 'Jane Smith', role: 'CTO' },
    { name: 'Mike Johnson', role: 'Head of Design' },
    { name: 'Sarah Lee', role: 'Marketing Lead' },
  ];

  return (
    <div className="about-page">


      <style 
        dangerouslySetInnerHTML={{ 
          __html: `
        .about-page {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          background-color: #f9fafb;
          color: #1f2937;
          line-height: 1.5;
        }

        .hero {
          position: relative;
          height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), 
                      url(${heroBg}) center/cover no-repeat;
          color: white;
          text-align: center;
          padding: 0 20px;
        }

        .hero-h1 { font-size: clamp(2.5rem, 8vw, 4rem); font-weight: 800; margin-bottom: 1rem; }
        .hero-p { font-size: 1.25rem; margin-bottom: 2rem; opacity: 0.9; max-width: 700px; }

        .section-padding { padding: 80px 20px; }
        .container { max-width: 1100px; margin: 0 auto; }
        .section-title { font-size: 2.25rem; font-weight: 700; text-align: center; margin-bottom: 3rem; }

        .grid-3 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .card {
          background: white;
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
          text-align: center;
          transition: transform 0.3s ease;
        }
        .card:hover { transform: translateY(-10px); }
        .icon-circle {
          width: 60px; height: 60px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px; font-size: 1.5rem; color: white;
        }

        .team-bg { background-color: #111827; color: white; }
        .grid-4 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2.5rem;
          text-align: center;
        }
        .avatar {
          width: 120px; height: 120px; background: #3b82f6; 
          border-radius: 50%; margin: 0 auto 20px;
          display: flex; align-items: center; justify-content: center; font-size: 2.5rem;
        }

        .stats-bar {
          background: #2563eb; color: white; padding: 60px 20px;
          display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 2rem; text-align: center;
        }
        .stat-num { font-size: 2.5rem; font-weight: 800; }

        .btn-blue {
          background: #2563eb; color: white; padding: 14px 32px;
          border-radius: 8px; font-weight: 600; text-decoration: none;
          display: inline-block; transition: 0.2s;
        }
        .btn-blue:hover { background: #1d4ed8; }
        
        .btn-outline {
          border: 2px solid #d1d5db; color: #374151; padding: 12px 30px;
          border-radius: 8px; font-weight: 600; text-decoration: none;
          display: inline-block; margin-left: 10px;
        }

        @media (max-width: 600px) {
          .btn-outline { margin-left: 0; margin-top: 10px; }
        }
      ` 
        }} 
      />

      <section className="hero">
        <div>
          <h1 className="hero-h1">About K-TECH</h1>
          <p className="hero-p">Revolutionizing E-Commerce with Cutting-Edge Technology</p>
          <NavLink to="/products" className="btn-blue">Shop Now</NavLink>
        </div>
      </section>

      <section className="section-padding container">
        <h2 className="section-title">Our Mission</h2>
        <div className="grid-3">
          <div className="card">
            <div className="icon-circle" style={{backgroundColor: '#2563eb'}}>🚀</div>
            <h3>Innovate</h3>
            <p>Pushing the boundaries of e-commerce technology with AI-driven recommendations.</p>
          </div>
          <div className="card">
            <div className="icon-circle" style={{backgroundColor: '#059669'}}>🛡️</div>
            <h3>Secure</h3>
            <p>Enterprise-grade security ensures your data and transactions are protected.</p>
          </div>
          <div className="card">
            <div className="icon-circle" style={{backgroundColor: '#7c3aed'}}>⚡</div>
            <h3>Fast</h3>
            <p>Lightning-fast loading and optimized performance for the best shopping experience.</p>
          </div>
        </div>
      </section>

      <section className="section-padding team-bg">
        <div className="container">
          <h2 className="section-title" style={{color: 'white'}}>Meet Our Team</h2>
          <div className="grid-4">
            {teamMembers.map((member, i) => (
              <div key={i}>
                <div className="avatar">👤</div>
                <h3 style={{marginBottom: '5px'}}>{member.name}</h3>
                <p style={{color: '#60a5fa'}}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIXED STATS SECTION */}
      <div className="stats-bar">
        <StatItem end={10} suffix="K+" label="Customers" />
        <StatItem end={50} suffix="K+" label="Products Sold" />
        <StatItem end={99.9} suffix="%" label="Uptime" decimals={1} />
        <StatItem end={5} suffix="+" label="Years" />
      </div>

      <section className="section-padding" style={{textAlign: 'center', background: 'white'}}>
        <h2 className="section-title">Ready to Start Shopping?</h2>
        <p style={{marginBottom: '30px', fontSize: '1.1rem'}}>Join thousands of satisfied customers today.</p>
        <NavLink to="/signup" className="btn-blue">Get Started</NavLink>
        <NavLink to="/products" className="btn-outline">View Products</NavLink>
      </section>
    
    </div>
  );
};

export default AboutUs;