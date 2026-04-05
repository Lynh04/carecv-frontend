// src/components/UI/JobCard.jsx
import React from 'react';
import { MapPin, Briefcase, DollarSign, Clock, Bookmark, Sparkles } from 'lucide-react';

const JobCard = ({ job }) => {
  let badgeClass = "badge-high";
  if (job.matchScore < 90 && job.matchScore >= 80) badgeClass = "badge-medium";
  else if (job.matchScore < 80) badgeClass = "badge-low";

  return (
    <div className="premium-job-card">
      <div className="job-card-header">
        <div className="company-info-group">
          <div className="company-logo-premium" style={{ backgroundColor: job.logoColor }}>
            {job.company.charAt(0)}
          </div>
          <div>
            <h3 className="job-title-premium">{job.title}</h3>
            <p className="company-name-premium">{job.company}</p>
          </div>
        </div>
        <div className="match-score-container">
          <span className="match-label">AI Match</span>
          <span className={`match-badge-premium ${badgeClass}`}>
            <Sparkles size={12} /> {job.matchScore}%
          </span>
        </div>
      </div>

      <div className="job-tags-group">
        <span className="job-tag"><MapPin size={14} /> {job.location}</span>
        <span className="job-tag"><Briefcase size={14} /> {job.type}</span>
        <span className="job-tag text-green"><DollarSign size={14} /> {job.salary}</span>
      </div>

      <div className="skills-pill-group">
        {job.skills.map((skill, index) => (
          <span key={index} className="skill-pill">{skill}</span>
        ))}
      </div>

      <div className="job-card-footer">
        <span className="posted-time"><Clock size={14} /> {job.postedAt}</span>
        <div className="card-actions">
          <button className="btn-icon-bookmark" title="Lưu tin"><Bookmark size={18} /></button>
          <button className="btn-apply-premium">Ứng tuyển ngay</button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;