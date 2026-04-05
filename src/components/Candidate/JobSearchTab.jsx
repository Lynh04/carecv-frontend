// src/components/Candidate/JobSearchTab.jsx
import React, { useState, useEffect } from 'react';
import { Search, MapPin, Filter } from 'lucide-react';
import JobCard from '../UI/JobCard';

const MOCK_JOBS = [
  { id: 1, title: "Senior UI/UX Designer", company: "Google Vietnam", logoColor: "#ea4335", location: "TP. Hồ Chí Minh", type: "Full-time", salary: "$2,000 - $4,000", postedAt: "2 ngày trước", matchScore: 98, skills: ["Figma", "Prototyping", "User Research"] },
  { id: 2, title: "Frontend Developer (React)", company: "Spotify", logoColor: "#1db954", location: "Remote", type: "Full-time", salary: "$1,500 - $3,000", postedAt: "5 giờ trước", matchScore: 92, skills: ["ReactJS", "TypeScript", "Tailwind"] },
  { id: 3, title: "Data Scientist", company: "Shopee VN", logoColor: "#ff5722", location: "Hà Nội", type: "Hybrid", salary: "$2,500 - $5,000", postedAt: "1 tuần trước", matchScore: 85, skills: ["Python", "Machine Learning", "SQL"] },
  { id: 4, title: "Backend Node.js Engineer", company: "TechCorp", logoColor: "#2563eb", location: "Đà Nẵng", type: "Full-time", salary: "Thỏa thuận", postedAt: "Vừa xong", matchScore: 78, skills: ["Node.js", "Express", "MongoDB"] }
];

const JobSearchTab = () => {
  const [jobsList, setJobsList] = useState([]);

  useEffect(() => {
    setJobsList(MOCK_JOBS);
  }, []);

  return (
    <div className="jobs-content fade-in-up">
      <div className="page-header">
        <h1 className="page-title">Khám phá Cơ hội Nghề nghiệp</h1>
        <p className="page-subtitle">Hệ thống AI đã tự động lọc các công việc có tỷ lệ khớp trên 70% với CV của bạn.</p>
      </div>

      <div className="premium-filter-bar">
        <div className="search-input-group">
            <Search size={20} color="#64748b" className="search-icon" />
            <input type="text" placeholder="Tìm kiếm chức danh, kỹ năng, công ty..." className="search-input-premium" />
        </div>
        <div className="filter-divider"></div>
        <div className="select-group">
            <MapPin size={18} color="#64748b" />
            <select className="select-premium">
                <option>Tất cả địa điểm</option>
                <option>Hà Nội</option>
                <option>TP. Hồ Chí Minh</option>
                <option>Đà Nẵng</option>
            </select>
        </div>
        <div className="filter-divider"></div>
        <button className="btn-filter-toggle"><Filter size={18} /> Lọc nâng cao</button>
        <button className="btn-search-primary">Tìm kiếm</button>
      </div>

      <div className="job-grid-premium" style={{ marginTop: '32px' }}>
        {jobsList.map((job) => <JobCard key={job.id} job={job} />)}
      </div>
    </div>
  );
};

export default JobSearchTab;