import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Sparkles, Search, Users, Edit3, Eye, X, Plus, MapPin, Briefcase, DollarSign, Clock, Star } from 'lucide-react';

const VN_PROVINCES = [
  "Hà Nội", "TP HCM", "Đà Nẵng", "Hải Phòng", "Cần Thơ", "An Giang", "Bà Rịa - Vũng Tàu", 
  "Bắc Giang", "Bắc Kạn", "Bạc Liêu", "Bắc Ninh", "Bến Tre", "Bình Định", "Bình Dương", 
  "Bình Phước", "Bình Thuận", "Cà Mau", "Cao Bằng", "Đắk Lắk", "Đắk Nông", "Điện Biên", 
  "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang", "Hà Nam", "Hà Tĩnh", "Hải Dương", 
  "Hậu Giang", "Hòa Bình", "Hưng Yên", "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", 
  "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Long An", "Nam Định", "Nghệ An", "Ninh Bình", 
  "Ninh Thuận", "Phú Thọ", "Phú Yên", "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", 
  "Quảng Trị", "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên", "Thanh Hóa", 
  "Thừa Thiên Huế", "Tiền Giang", "Trà Vinh", "Tuyên Quang", "Vĩnh Long", "Vĩnh Phúc", "Yên Bái"
];

const JOB_TITLES_DB = [
  "Frontend Developer", "Backend Developer", "Fullstack Developer", "Java Engineer", 
  "Python Developer", "ReactJS Developer", "NodeJS Engineer", "Data Scientist", 
  "Data Analyst", "Machine Learning Engineer", "DevOps Engineer", "Cloud Architect",
  "Software Tester (QC/QA)", "Business Analyst (BA)", "Product Manager", "Project Manager",
  "UI/UX Designer", "Graphic Designer", "Marketing Executive", "Digital Marketing Specialist",
  "SEO Specialist", "Content Writer", "HR Executive", "Recruitment Specialist", 
  "Accountant", "Sales Executive", "Customer Service Representative"
];

const STREET_SUGGESTIONS = {
  "Hà Nội": ["Đường Cầu Giấy, Quận Cầu Giấy", "Đường Nguyễn Trãi, Quận Thanh Xuân", "Đường Láng, Quận Đống Đa", "Đường Trần Duy Hưng, Quận Đống Đa", "Đường Phạm Hùng, Quận Cầu Giấy", "Khu công nghệ cao Hòa Lạc, Thạch Thất", "Phố Duy Tân, Quận Cầu Giấy"],
  "TP HCM": ["Đường Nguyễn Văn Linh, Quận 7", "Đường Điện Biên Phủ, Quận 7", "Đường Cộng Hòa, Bình Thạnh", "Đường Nguyễn Thị Minh Khai, Quận 3", "Đường Phạm Văn Đồng, Tân Bình", "Khu công nghệ cao, Quận 9", "Đường Lê Duẩn, Quận 1"],
  "Đà Nẵng": ["Đường Nguyễn Văn Linh, Hải Châu", "Đường Lê Duẩn, Hải Châu", "Đường Bạch Đằng, Hải Châu", "Đường Trần Phú, Hải Châu", "Đường 2/9, Hải Châu", "Khu công nghiệp phần mềm, Sơn Trà", "Đường Võ Nguyên Giáp, Sơn Trà"]
};

const EXPERIENCE_LEVELS = ["Không yêu cầu kinh nghiệm", "Fresher / Thực tập sinh", "Junior (1-3 năm)", "Mid-level (3-5 năm)", "Senior (5+ năm)", "Quản lý / Trưởng phòng"];
const JOB_TYPES = ["Full-time", "Part-time", "Freelance", "Contract"];
const JOB_CATEGORIES = ["IT - Phần mềm", "Marketing / PR", "Kế toán / Kiểm toán", "Nhân sự (HR)", "Kinh doanh / Bán hàng", "Thiết kế / Nghệ thuật", "Giáo dục / Đào tạo", "Khác"];
const WRITING_TONES = ["Tiêu chuẩn", "Chuyên nghiệp", "Học thuật", "Thân thiện", "Hài hước", "Truyền cảm hứng"];
const LANGUAGES = ["Tiếng Việt", "Tiếng Anh", "Tiếng Nhật", "Tiếng Hàn", "Tiếng Trung", "Tiếng Pháp", "Tiếng Đức", "Tiếng Tây Ban Nha", "Tiếng Nga", "Tiếng Ả Rập"];
const JARGON_LEVELS = ["Cơ bản", "Trung bình", "Nâng cao"];
const COMMON_BENEFITS = ["Chế độ bảo hiểm", "Chế độ thưởng", "Chăm sóc sức khỏe", "Du lịch", "Đào tạo", "Tăng lương", "Phụ cấp", "Laptop", "Nghỉ phép năm", "CLB thể thao", "Đồng phục", "Làm việc từ xa (Remote)"];

const RecruiterJobsTab = ({ currentUser, goToCandidates }) => {
  const [jobs, setJobs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [viewingJob, setViewingJob] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [showTitleSuggestions, setShowTitleSuggestions] = useState(false);
  const [showAddressSuggestions, setShowAddressSuggestions] = useState(false);
  
  const titleWrapperRef = useRef(null);
  const addressWrapperRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '', job_category: 'IT - Phần mềm', job_type: 'Full-time', vacancies: 1,
    location: 'Hà Nội', detailed_address: '', salary_min: '', salary_max: '', currency: 'VND',
    experience_level: 'Không yêu cầu kinh nghiệm', industry_tags: '', deadline: '',
    description: '', requirements: '', benefits: ''
  });

  const [aiConfig, setAiConfig] = useState({
    expected_competencies: '', tone: 'Tiêu chuẩn', language: 'Tiếng Việt', jargon_level: 'Trung bình', selected_benefits: []
  });

  useEffect(() => {
    if (currentUser?.id) fetchJobs();
  }, [currentUser]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (titleWrapperRef.current && !titleWrapperRef.current.contains(event.target)) setShowTitleSuggestions(false);
      if (addressWrapperRef.current && !addressWrapperRef.current.contains(event.target)) setShowAddressSuggestions(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/jobs/list/${currentUser.id}`);
      setJobs(res.data);
    } catch (error) {}
  };

  const handleInput = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleNumberInput = (e) => {
    const { name, value } = e.target;
    const rawValue = value.replace(/\D/g, '');
    const formattedValue = rawValue ? parseInt(rawValue, 10).toLocaleString('vi-VN') : '';
    setFormData({ ...formData, [name]: formattedValue });
  };

  const handleAiInput = (e) => setAiConfig({ ...aiConfig, [e.target.name]: e.target.value });

  const selectTitleSuggestion = (title) => {
    setFormData({ ...formData, title });
    setShowTitleSuggestions(false);
  };

  const selectAddressSuggestion = (address) => {
    setFormData({ ...formData, detailed_address: address });
    setShowAddressSuggestions(false);
  };

  const filteredTitles = JOB_TITLES_DB.filter(t => t.toLowerCase().includes(formData.title.toLowerCase()));
  const currentCityStreets = STREET_SUGGESTIONS[formData.location] || ["Khu vực trung tâm", "Tòa nhà văn phòng", "Khu công nghiệp"];
  const filteredAddresses = formData.detailed_address ? currentCityStreets.filter(a => a.toLowerCase().includes(formData.detailed_address.toLowerCase())) : currentCityStreets;

  const toggleBenefit = (benefit) => {
    setAiConfig(prev => {
      const isSelected = prev.selected_benefits.includes(benefit);
      if (isSelected) return { ...prev, selected_benefits: prev.selected_benefits.filter(b => b !== benefit) };
      return { ...prev, selected_benefits: [...prev.selected_benefits, benefit] };
    });
  };

  const openCreateModal = () => {
    setEditingJobId(null);
    setFormData({ 
        title: '', job_category: 'IT - Phần mềm', job_type: 'Full-time', vacancies: 1,
        location: 'Hà Nội', detailed_address: '', salary_min: '', salary_max: '', currency: 'VND',
        experience_level: 'Không yêu cầu kinh nghiệm', industry_tags: '', deadline: '',
        description: '', requirements: '', benefits: '' 
    });
    setAiConfig({ expected_competencies: '', tone: 'Tiêu chuẩn', language: 'Tiếng Việt', jargon_level: 'Trung bình', selected_benefits: [] });
    setIsModalOpen(true);
  };

  const openEditModal = (job) => {
    let sMin = '', sMax = '';
    if (job.salary_range && job.salary_range !== 'Thỏa thuận') {
       const parts = job.salary_range.split(' - ');
       sMin = parts[0] || '';
       sMax = parts[1] || '';
    }
    setFormData({
        title: job.title, job_category: job.job_category, job_type: job.job_type, vacancies: job.vacancies,
        location: job.location, detailed_address: job.detailed_address, salary_min: sMin, salary_max: sMax,
        currency: job.currency, experience_level: job.experience_level, industry_tags: job.industry_tags,
        deadline: job.deadline, description: job.description, requirements: job.requirements, benefits: job.benefits
    });
    setEditingJobId(job.id);
    setIsModalOpen(true);
  };

  const toggleJobStatus = async (jobId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    try {
        await axios.patch(`http://127.0.0.1:8000/api/jobs/status/${jobId}`, { status: newStatus });
        fetchJobs();
    } catch (error) {
        alert("Lỗi đổi trạng thái");
    }
  };

  const handleGenerateJD = async () => {
    if (!formData.title || !aiConfig.expected_competencies) return alert("Vui lòng điền Tiêu đề và Mô tả năng lực kỳ vọng!");
    setIsGenerating(true);
    try {
      const payload = {
        title: formData.title, job_category: formData.job_category, experience_level: formData.experience_level,
        company_name: currentUser?.full_name || '', company_description: currentUser?.description || '',
        expected_competencies: aiConfig.expected_competencies, actual_benefits: aiConfig.selected_benefits.join(', '),
        tone: aiConfig.tone, language: aiConfig.language, jargon_level: aiConfig.jargon_level
      };
      const res = await axios.post('http://127.0.0.1:8000/api/ai/generate-jd', payload);
      const data = res.data.data;
      setFormData(prev => ({
        ...prev, 
        description: data.description || prev.description, 
        requirements: data.requirements || prev.requirements, 
        benefits: data.benefits || prev.benefits,
        industry_tags: data.industry_tags || prev.industry_tags // Cập nhật tag từ AI
      }));
    } catch (error) {
      alert("Lỗi AI.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.deadline) return alert("Vui lòng điền đủ Tiêu đề và Hạn nộp!");
    try {
      const finalSalary = formData.salary_min || formData.salary_max ? `${formData.salary_min ? formData.salary_min : '0'} - ${formData.salary_max ? formData.salary_max : 'Trở lên'}` : 'Thỏa thuận';
      const payload = { ...formData, salary_range: finalSalary };
      
      if (editingJobId) {
          await axios.put(`http://127.0.0.1:8000/api/jobs/update/${editingJobId}`, payload);
      } else {
          payload.recruiter_id = currentUser.id;
          await axios.post('http://127.0.0.1:8000/api/jobs/create', payload);
      }
      setIsModalOpen(false);
      fetchJobs();
    } catch (error) {
      alert("Lỗi lưu.");
    }
  };

  const formatDate = (ds) => {
      if (!ds) return '';
      const d = new Date(ds);
      return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  return (
    <div style={{minHeight: '80vh', paddingBottom: '60px'}}>
      
      {/* --- MODAL XEM CHI TIẾT --- */}
      {viewingJob && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ width: '800px', maxHeight: '90vh', background: 'white', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '20px', color: '#0f172a' }}>{viewingJob.title}</h2>
                        <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Mã tin: #{viewingJob.id} | Ngày đăng: {formatDate(viewingJob.created_at)}</div>
                    </div>
                    <button onClick={() => setViewingJob(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}><X size={24} /></button>
                </div>
                <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
                        <span style={{ background: '#f1f5f9', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', color: '#475569' }}><MapPin size={16} /> {viewingJob.location}</span>
                        <span style={{ background: '#ecfdf5', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', fontWeight: 'bold' }}><DollarSign size={16} /> {viewingJob.salary_range} {viewingJob.currency}</span>
                        <span style={{ background: '#eff6ff', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', color: '#1d4ed8' }}><Briefcase size={16} /> {viewingJob.job_type}</span>
                        <span style={{ background: '#fffbeb', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', color: '#d97706' }}><Clock size={16} /> Hạn nộp: {formatDate(viewingJob.deadline)}</span>
                    </div>
                    <h3 style={{ fontSize: '16px', color: '#0f172a', marginBottom: '12px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>Mô tả công việc</h3>
                    <div style={{ fontSize: '14px', color: '#334155', lineHeight: 1.6, whiteSpace: 'pre-wrap', marginBottom: '24px' }}>{viewingJob.description}</div>
                    <h3 style={{ fontSize: '16px', color: '#0f172a', marginBottom: '12px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>Yêu cầu ứng viên</h3>
                    <div style={{ fontSize: '14px', color: '#334155', lineHeight: 1.6, whiteSpace: 'pre-wrap', marginBottom: '24px' }}>{viewingJob.requirements}</div>
                    <h3 style={{ fontSize: '16px', color: '#0f172a', marginBottom: '12px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>Quyền lợi</h3>
                    <div style={{ fontSize: '14px', color: '#334155', lineHeight: 1.6, whiteSpace: 'pre-wrap', marginBottom: '24px' }}>{viewingJob.benefits}</div>
                </div>
            </div>
          </div>
      )}

      {/* --- MODAL TẠO/SỬA TIN --- */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ width: '1000px', maxHeight: '90vh', background: '#f8fafc', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
              <h2 style={{ margin: 0, fontSize: '20px', color: '#1e3a8a', fontWeight: 800 }}>{editingJobId ? 'CHỈNH SỬA TIN TUYỂN DỤNG' : 'ĐĂNG TUYỂN DỤNG MỚI'}</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><X size={24} color="#64748b" /></button>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
              {/* KHỐI THÔNG TIN CƠ BẢN */}
              <div style={{ background: 'white', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: '#0f172a', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>THÔNG TIN CƠ BẢN</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div ref={titleWrapperRef} style={{ position: 'relative' }}>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Chức danh tuyển dụng *</label>
                    <input type="text" name="title" value={formData.title} onChange={handleInput} onFocus={() => setShowTitleSuggestions(true)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                    {showTitleSuggestions && formData.title.length > 0 && filteredTitles.length > 0 && (
                      <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', marginTop: '4px', maxHeight: '200px', overflowY: 'auto', zIndex: 10, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                        {filteredTitles.map(t => <div key={t} onClick={() => selectTitleSuggestion(t)} style={{ padding: '10px 14px', cursor: 'pointer', fontSize: '13px', borderBottom: '1px solid #f1f5f9' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#f8fafc'} onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}>{t}</div>)}
                      </div>
                    )}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Ngành nghề *</label>
                    <select name="job_category" value={formData.job_category} onChange={handleInput} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}>
                      {JOB_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Hình thức</label>
                    <select name="job_type" value={formData.job_type} onChange={handleInput} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}>
                      {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Cấp bậc</label>
                    <select name="experience_level" value={formData.experience_level} onChange={handleInput} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}>
                      {EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Số lượng cần tuyển</label>
                    <input type="number" name="vacancies" value={formData.vacancies} onChange={handleInput} min="1" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Tỉnh/Thành phố *</label>
                    <select name="location" value={formData.location} onChange={handleInput} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}>
                      {VN_PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div ref={addressWrapperRef} style={{ position: 'relative' }}>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Địa chỉ làm việc chi tiết</label>
                    <input type="text" name="detailed_address" value={formData.detailed_address} onChange={handleInput} onFocus={() => setShowAddressSuggestions(true)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                    {showAddressSuggestions && filteredAddresses.length > 0 && (
                      <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', marginTop: '4px', maxHeight: '200px', overflowY: 'auto', zIndex: 10, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                        {filteredAddresses.map(a => <div key={a} onClick={() => selectAddressSuggestion(a)} style={{ padding: '10px 14px', cursor: 'pointer', fontSize: '13px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '8px' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}><MapPin size={14} color="#94a3b8" /> {a}</div>)}
                      </div>
                    )}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Mức lương (Để trống nếu thỏa thuận)</label>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <input type="text" name="salary_min" value={formData.salary_min} onChange={handleNumberInput} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} placeholder="Từ" />
                        <span style={{color: '#64748b'}}>-</span>
                        <input type="text" name="salary_max" value={formData.salary_max} onChange={handleNumberInput} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} placeholder="Đến" />
                        <select name="currency" value={formData.currency} onChange={handleInput} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}>
                            <option value="VND">VND</option>
                            <option value="USD">USD</option>
                        </select>
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Hạn nhận hồ sơ *</label>
                    <input type="date" name="deadline" value={formData.deadline} onChange={handleInput} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                  </div>
                </div>
              </div>

              {/* KHỐI AI GENERATOR */}
              <div style={{ background: 'white', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #1e3a8a', boxShadow: '0 4px 15px rgba(30,58,138,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: '#1e3a8a' }}>
                  <Sparkles size={20} />
                  <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>TẠO MÔ TẢ CÔNG VIỆC VỚI CARECV AI</h3>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: '#475569' }}>Mô tả năng lực kỳ vọng (Gạch đầu dòng ý chính)</label>
                  <textarea name="expected_competencies" value={aiConfig.expected_competencies} onChange={handleAiInput} rows="3" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #bfdbfe', background: '#eff6ff', outline: 'none' }}></textarea>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '8px', color: '#475569' }}>Phong cách viết</label>
                    <select name="tone" value={aiConfig.tone} onChange={handleAiInput} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }}>
                      {WRITING_TONES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '8px', color: '#475569' }}>Ngôn ngữ viết</label>
                    <select name="language" value={aiConfig.language} onChange={handleAiInput} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }}>
                      {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '8px', color: '#475569' }}>Từ chuyên ngành</label>
                    <select name="jargon_level" value={aiConfig.jargon_level} onChange={handleAiInput} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }}>
                      {JARGON_LEVELS.map(j => <option key={j} value={j}>{j}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '12px', color: '#475569' }}>Quyền lợi / Phúc lợi thực tế</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                    {COMMON_BENEFITS.map(b => (
                      <label key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={aiConfig.selected_benefits.includes(b)} onChange={() => toggleBenefit(b)} /> {b}
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <button onClick={handleGenerateJD} disabled={isGenerating} style={{ background: '#1e3a8a', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', opacity: isGenerating ? 0.7 : 1 }}>
                    {isGenerating ? 'AI Đang Viết...' : 'TẠO BẰNG AI'}
                  </button>
                </div>
              </div>

              {/* KHỐI NỘI DUNG CHI TIẾT */}
              <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: '#0f172a', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>NỘI DUNG CHI TIẾT</h3>
                
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                    Từ khóa / Kỹ năng (Tags) <span style={{ color: '#64748b', fontWeight: 400 }}>- Ngăn cách bằng dấu phẩy</span>
                  </label>
                  <input 
                    type="text" 
                    name="industry_tags" 
                    value={formData.industry_tags} 
                    onChange={handleInput} 
                    placeholder="VD: ReactJS, Python, Tiếng Anh giao tiếp, Kỹ năng thuyết trình..." 
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontWeight: 500, color: '#1e3a8a' }} 
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Mô tả công việc</label>
                  <textarea name="description" value={formData.description} onChange={handleInput} rows="6" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}></textarea>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Yêu cầu ứng viên</label>
                  <textarea name="requirements" value={formData.requirements} onChange={handleInput} rows="6" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}></textarea>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Quyền lợi</label>
                  <textarea name="benefits" value={formData.benefits} onChange={handleInput} rows="6" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}></textarea>
                </div>
              </div>
            </div>

            <div style={{ padding: '16px 24px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: '12px', background: 'white' }}>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'white', border: '1px solid #cbd5e1', padding: '10px 24px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>Hủy</button>
              <button onClick={handleSubmit} style={{ background: '#10b981', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>LƯU TIN TUYỂN DỤNG</button>
            </div>
          </div>
        </div>
      )}

      {/* --- GIAO DIỆN CHÍNH (HEADER & LIST JOB CARDS MỚI) --- */}
      <header className="page-header" style={{ maxWidth: '1200px', margin: '40px auto 32px', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', marginBottom: '8px', letterSpacing: '-0.5px' }}>Quản lý Tin tuyển dụng</h1>
          <p style={{ fontSize: '15px', color: '#64748b', margin: 0 }}>Tạo, chỉnh sửa và theo dõi hiệu suất các vị trí đang mở</p>
        </div>
        <button 
          onClick={openCreateModal}
          style={{ background: '#1e3a8a', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(30, 58, 138, 0.2)', transition: 'all 0.3s' }}
          onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(30, 58, 138, 0.3)' }}
          onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(30, 58, 138, 0.2)' }}
        >
            <Plus size={18} /> Đăng tin mới
        </button>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto 32px', padding: '0 20px', display: 'flex', gap: '16px' }}>
        <select style={{ padding: '12px 20px', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', color: '#0f172a', fontSize: '14px', fontWeight: 500, outline: 'none', minWidth: '200px', cursor: 'pointer' }}>
            <option>Tất cả trạng thái</option>
            <option>Đang mở</option>
            <option>Đã đóng</option>
        </select>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '12px', background: 'white', border: '1px solid #e2e8f0', padding: '12px 20px', borderRadius: '12px' }}>
            <Search size={18} color="#94a3b8" />
            <input type="text" placeholder="Tìm kiếm theo tiêu đề công việc..." style={{ border: 'none', outline: 'none', width: '100%', fontSize: '14px', color: '#0f172a' }} />
        </div>
      </div>

      {/* --- GRID CÁC THẺ VIỆC LÀM (CARDS MỚI CỰC XỊN) --- */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px', maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {jobs.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px', background: 'white', borderRadius: '20px', border: '1px dashed #cbd5e1', color: '#64748b' }}>
              <Briefcase size={48} color="#cbd5e1" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '18px', color: '#334155', margin: '0 0 8px' }}>Chưa có tin tuyển dụng nào</h3>
              <p style={{ fontSize: '14px', margin: 0 }}>Hãy tạo tin tuyển dụng đầu tiên của bạn để thu hút ứng viên.</p>
          </div>
        ) : (
          jobs.map(job => (
            <div key={job.id} style={{
                background: 'white',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                borderTop: job.status === 'active' ? '4px solid #10b981' : '4px solid #cbd5e1',
                padding: '24px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                position: 'relative'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 20px -5px rgba(0,0,0,0.1)'; e.currentTarget.style.borderColor = '#bfdbfe'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05)'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
            >
                {/* Header thẻ: Tựa đề & Trạng thái */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ flex: 1, paddingRight: '12px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0', lineHeight: 1.3 }}>{job.title}</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#475569', background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px', fontWeight: 500 }}><Briefcase size={14} color="#64748b"/> {job.job_type}</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#475569', background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px', fontWeight: 500 }}><MapPin size={14} color="#64748b"/> {job.location}</span>
                            {job.salary_range && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#059669', background: '#ecfdf5', padding: '4px 8px', borderRadius: '6px', fontWeight: 600 }}><DollarSign size={14} color="#10b981"/> {job.salary_range}</span>}
                        </div>
                    </div>
                    
                    <button
                        onClick={() => toggleJobStatus(job.id, job.status)}
                        style={{
                            background: job.status === 'active' ? '#ecfdf5' : '#f1f5f9',
                            color: job.status === 'active' ? '#059669' : '#64748b',
                            border: 'none',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)' }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                    >
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: job.status === 'active' ? '#10b981' : '#94a3b8' }}></div>
                        {job.status === 'active' ? 'Đang mở' : 'Đã đóng'}
                    </button>
                </div>

                {/* Khối Thống Kê Ứng viên */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                    <div style={{ flex: 1, borderRight: '1px solid #e2e8f0' }}>
                        <p style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, margin: '0 0 4px 0', textTransform: 'uppercase' }}>Tổng ứng viên</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Users size={20} color="#3b82f6" />
                            <span style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>0</span>
                        </div>
                    </div>
                    <div style={{ flex: 1, paddingLeft: '4px' }}>
                        <p style={{ fontSize: '12px', color: '#059669', fontWeight: 600, margin: '0 0 4px 0', textTransform: 'uppercase' }}>Phù hợp cao</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Star size={20} color="#10b981" fill="#10b981" opacity={0.2} />
                            <span style={{ fontSize: '24px', fontWeight: 800, color: '#059669' }}>0</span>
                        </div>
                    </div>
                </div>

                {/* Footer: Ngày đăng & Nút thao tác */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '16px', borderTop: '1px dashed #e2e8f0' }}>
                    <div style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                        <Clock size={14} /> Đăng ngày: {formatDate(job.created_at)}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {/* Nút Xem */}
                        <button title="Xem chi tiết" onClick={() => setViewingJob(job)} style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color = '#2563eb'; e.currentTarget.style.borderColor = '#2563eb'; e.currentTarget.style.background = '#eff6ff'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.background = 'white'; }}>
                            <Eye size={16} />
                        </button>
                        {/* Nút Sửa */}
                        <button title="Chỉnh sửa" onClick={() => openEditModal(job)} style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.2s' }} onMouseOver={(e) => { e.currentTarget.style.background = '#fff7ed'; e.currentTarget.style.borderColor = '#ea580c'; }} onMouseOut={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = '#e2e8f0'; }}>
                            <Edit3 size={16} />
                        </button>
                        {/* Nút Xem ứng viên */}
                        <button title="Quản lý ứng viên" onClick={goToCandidates} style={{ padding: '0 12px', height: '32px', borderRadius: '8px', border: 'none', background: '#1e3a8a', color: 'white', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: '0.2s' }} onMouseOver={(e) => { e.currentTarget.style.background = '#1e40af'; }} onMouseOut={(e) => { e.currentTarget.style.background = '#1e3a8a'; }}>
                            <Users size={16} /> Ứng viên
                        </button>
                    </div>
                </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecruiterJobsTab;