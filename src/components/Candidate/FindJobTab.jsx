import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
    Search, MapPin, DollarSign, Building2, Clock, Send, X,
    Filter, ChevronLeft, ChevronRight, Loader2, Bookmark, Briefcase,
    Target, ShieldCheck, Sparkles, BrainCircuit, ChevronDown
} from 'lucide-react';

const FindJobTab = ({ currentUser, goToCVBuilder }) => {
    // ==========================================
    // 1. STATES QUẢN LÝ DỮ LIỆU
    // ==========================================
    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [myCVs, setMyCVs] = useState([]);

    // States Bộ lọc
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('Tất cả');
    const [salaryFilter, setSalaryFilter] = useState('Tất cả mức lương');
    const [experienceFilter, setExperienceFilter] = useState('Tất cả kinh nghiệm');
    const [dateFilter, setDateFilter] = useState('Tất cả thời gian');
    const [categoryFilter, setCategoryFilter] = useState('Tất cả ngành nghề');

    // States Modal
    const [selectedJob, setSelectedJob] = useState(null);
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
    const [selectedCvId, setSelectedCvId] = useState('');
    const [isApplying, setIsApplying] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // States cho Custom Dropdown
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isLocationOpen, setIsLocationOpen] = useState(false);
    const categoryRef = useRef(null);
    const locationRef = useRef(null);

    // Xử lý click ra ngoài để đóng menu
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (categoryRef.current && !categoryRef.current.contains(event.target)) setIsCategoryOpen(false);
            if (locationRef.current && !locationRef.current.contains(event.target)) setIsLocationOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // States Phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const jobsPerPage = 20;
    const [applyMethod, setApplyMethod] = useState('system'); // Quản lý Tab: 'system' hoặc 'upload'
    const [uploadFile, setUploadFile] = useState(null); // Chứa file PDF
    // Danh sách Tỉnh thành (Remote ưu tiên lên đầu)
    const VIETNAM_PROVINCES = [
        "Làm việc từ xa (Remote)", "Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng",
        "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu",
        "Bắc Ninh", "Bến Tre", "Bình Định", "Bình Dương", "Bình Phước",
        "Bình Thuận", "Cà Mau", "Cần Thơ", "Cao Bằng", "Đắk Lắk", "Đắk Nông",
        "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang", "Hà Nam",
        "Hà Tĩnh", "Hải Dương", "Hải Phòng", "Hậu Giang", "Hòa Bình", "Hưng Yên",
        "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", "Lâm Đồng", "Lạng Sơn",
        "Lào Cai", "Long An", "Nam Định", "Nghệ An", "Ninh Bình", "Ninh Thuận",
        "Phú Thọ", "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị",
        "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên", "Thanh Hóa",
        "Thừa Thiên Huế", "Tiền Giang", "Trà Vinh", "Tuyên Quang", "Vĩnh Long",
        "Vĩnh Phúc", "Yên Bái", "Phú Yên"
    ];

    // CẤU TRÚC DỮ LIỆU CHA - CON (Tạo ảo trên Frontend)
    const CATEGORY_TREE = {
        "💻 Công nghệ & Kỹ thuật": [
            "Software Engineering", 
            "Cơ khí / Kỹ thuật", 
            "Xây dựng / Kiến trúc"
        ],
        "💼 Kinh doanh & Chuyên môn": [
            "Marketing & PR", 
            "Kế toán / Kiểm toán", 
            "Giáo dục / Đào tạo",
            "Y tế / Chăm sóc sức khỏe"
        ],
        "🏭 Sản xuất & Vận tải": [
            "Sản xuất / Công nhân", 
            "Logistics / Xuất nhập khẩu", 
            "Vận tải / Kho bãi"
        ],
        "🛠️ Dịch vụ & Phổ thông": [
            "Lao động phổ thông", 
            "Dịch vụ / Ăn uống / Tạp vụ"
        ]
    };

    // ==========================================
    // 2. EFFECTS CALL API
    // ==========================================
    useEffect(() => {
        fetchJobs();
        if (currentUser?.id) {
            fetchMyCVs();
        }
    }, [currentUser]);

    const fetchJobs = async () => {
        setIsLoading(true);
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/jobs/public');
            const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
            const reversedData = [...data].reverse();
            setJobs(reversedData);
            setFilteredJobs(reversedData);
        } catch (error) {
            console.error("Lỗi lấy danh sách việc làm:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchMyCVs = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/cv/list/${currentUser.id}`);
            setMyCVs(res.data || []);
        } catch (error) {
            console.error("Lỗi lấy danh sách CV:", error);
        }
    };

    // ==========================================
    // 3. LOGIC LỌC NÂNG CAO & SẮP XẾP
    // ==========================================
    useEffect(() => {
        // Dùng [...jobs] để tạo bản sao, tránh lỗi tham chiếu khi dùng hàm .sort()
        let result = [...jobs];

        // Lọc Text
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(job =>
                (job.title && job.title.toLowerCase().includes(term)) ||
                (job.company && job.company.toLowerCase().includes(term)) ||
                (job.company_name && job.company_name.toLowerCase().includes(term))
            );
        }

        // Lọc Ngành nghề
        if (categoryFilter !== 'Tất cả ngành nghề') {
            result = result.filter(job =>
                job.job_category === categoryFilter
            );
        }

        // Lọc Địa điểm
        if (locationFilter !== 'Tất cả' && locationFilter !== 'Tất cả địa điểm') {
            result = result.filter(job =>
                job.location && job.location.includes(locationFilter)
            );
        }

        // Lọc Kinh nghiệm
        if (experienceFilter !== 'Tất cả kinh nghiệm') {
            result = result.filter(job =>
                job.experience_level === experienceFilter
            );
        }

        // Lọc Lương
        if (salaryFilter !== 'Tất cả mức lương') {
            result = result.filter(job => {
                if (!job.salary_range || job.salary_range.toLowerCase().includes("thỏa thuận")) {
                    return salaryFilter === "Thỏa thuận";
                }
                if (salaryFilter === "Thỏa thuận") return false;

                const nums = job.salary_range.replace(/[^0-9]/g, ' ').trim().split(/\s+/);
                const maxSal = nums.length > 0 ? Math.max(...nums.map(Number)) : 0;

                if (salaryFilter === "Dưới 10 Triệu") return maxSal > 0 && maxSal < 10;
                if (salaryFilter === "10 - 20 Triệu") return maxSal >= 10 && maxSal <= 20;
                if (salaryFilter === "20 - 30 Triệu") return maxSal > 20 && maxSal <= 30;
                if (salaryFilter === "Trên 30 Triệu") return maxSal > 30;

                return false;
            });
        }

        // Hàm hỗ trợ Parse ngày chuẩn xác (Dùng chung cho cả Lọc và Sắp xếp)
        const parseDate = (dateStr) => {
            if (!dateStr) return new Date(0);
            let d = new Date(dateStr);
            if (isNaN(d.getTime()) && typeof dateStr === 'string' && dateStr.includes('/')) {
                const parts = dateStr.split('/');
                if (parts.length >= 3) {
                    d = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
                }
            }
            return d;
        };

        // LỌC NGÀY ĐĂNG
        if (dateFilter !== 'Tất cả thời gian') {
            const now = new Date();
            result = result.filter(job => {
                const jobDate = parseDate(job.created_at || job.postedAt);
                if (jobDate.getTime() === 0) return false; 

                const diffTime = Math.abs(now.getTime() - jobDate.getTime());
                const diffDays = diffTime / (1000 * 60 * 60 * 24);

                if (dateFilter === '24 giờ qua') return diffDays <= 1;
                if (dateFilter === '1 tuần qua') return diffDays <= 7;
                if (dateFilter === '1 tháng qua') return diffDays <= 30;
                if (dateFilter === '1 năm qua') return diffDays <= 365;
                
                return true;
            });
        }

        // ========================================================
        // SẮP XẾP: LUÔN ƯU TIÊN VIỆC LÀM MỚI NHẤT LÊN ĐẦU
        // ========================================================
        result.sort((a, b) => {
            const dateA = parseDate(a.created_at || a.postedAt);
            const dateB = parseDate(b.created_at || b.postedAt);
            // Sắp xếp giảm dần: Lấy ngày B trừ ngày A (Mới nhất -> Cũ nhất)
            return dateB.getTime() - dateA.getTime();
        });

        setFilteredJobs(result);
        setCurrentPage(1);
        
    }, [searchTerm, locationFilter, salaryFilter, experienceFilter, dateFilter, categoryFilter, jobs]);

    // ==========================================
    // 4. CÁC HÀM XỬ LÝ (HANDLERS)
    // ==========================================
    const handleApply = async () => {
    setIsApplying(true);
    try {
        if (applyMethod === 'system') {
            // NẾU DÙNG CV HỆ THỐNG
            if (!selectedCvId) return alert("Vui lòng chọn 1 bản CV để ứng tuyển!");
            await axios.post('http://127.0.0.1:8000/api/jobs/apply', {
                job_id: selectedJob.id, 
                candidate_id: currentUser.id, 
                cv_id: parseInt(selectedCvId)
            });
        } else {
            // NẾU TẢI PDF LÊN
            if (!uploadFile) return alert("Vui lòng chọn file PDF để tải lên!");
            const formData = new FormData();
            formData.append('job_id', selectedJob.id);
            formData.append('candidate_id', currentUser.id);
            formData.append('file', uploadFile);

            // Gọi API mới dành riêng cho PDF
            await axios.post('http://127.0.0.1:8000/api/jobs/apply-pdf', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
        }
        
        alert("Ứng tuyển thành công! Nhà tuyển dụng sẽ sớm liên hệ với bạn.");
        setIsApplyModalOpen(false);
        setSelectedJob(null);
        setUploadFile(null); // Reset lại file sau khi gửi thành công
    } catch (error) {
        alert(error.response?.data?.detail || "Có lỗi xảy ra khi ứng tuyển.");
    } finally {
        setIsApplying(false);
    }
  };

    const clearFilters = () => {
        setSearchTerm('');
        setLocationFilter('Tất cả');
        setSalaryFilter('Tất cả mức lương');
        setExperienceFilter('Tất cả kinh nghiệm');
        setDateFilter('Tất cả thời gian');
        setCategoryFilter('Tất cả ngành nghề');
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const d = new Date(dateString);
        return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    };

    // ==========================================
    // 5. PHÂN TRANG (PAGINATION)
    // ==========================================
    const indexOfLastJob = currentPage * jobsPerPage;
    const indexOfFirstJob = indexOfLastJob - jobsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
    const totalPages = Math.max(1, Math.ceil(filteredJobs.length / jobsPerPage));

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const renderPageNumbers = () => {
        const pages = [];
        let start = Math.max(1, currentPage - 2);
        let end = Math.min(totalPages, start + 4);
        if (end - start < 4) {
            start = Math.max(1, end - 4);
        }

        for (let i = start; i <= end; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => paginate(i)}
                    style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        border: currentPage === i ? 'none' : '1px solid #e2e8f0',
                        background: currentPage === i ? '#2563eb' : 'white',
                        color: currentPage === i ? 'white' : '#475569',
                        fontWeight: 600,
                        fontSize: '14px',
                        cursor: 'pointer',
                        boxShadow: currentPage === i ? '0 4px 6px rgba(37,99,235,0.2)' : 'none',
                        transition: 'all 0.2s'
                    }}
                >
                    {i}
                </button>
            );
        }
        return pages;
    };

    // ==========================================
    // 6. RENDER GIAO DIỆN CHÍNH
    // ==========================================
    return (
        <div style={{
            background: '#f1f5f9',
            minHeight: '100vh',
            padding: '32px 0 80px 0',
            position: 'relative'
        }}>
            <div className="fade-in-up" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

                {/* --- HEADER --- */}
                <div style={{ marginBottom: '24px' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                        Tìm việc làm nhanh 24h, việc làm mới nhất trên toàn quốc
                    </h1>
                    <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                        Tiếp cận hàng nghìn cơ hội việc làm từ các công ty uy tín hàng đầu
                    </p>
                </div>

                {/* --- THANH TÌM KIẾM CỐ ĐỊNH (STICKY) ĐÃ ĐƯỢC CUSTOM --- */}
                <div style={{
                    position: 'sticky', top: '72px', zIndex: 90, background: 'white',
                    padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px',
                    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', marginBottom: '32px', border: '1px solid #e2e8f0'
                }}>
                    {/* Ô Nhập từ khóa */}
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: '#f8fafc', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <Search size={20} color="#64748b" style={{ marginRight: '12px' }} />
                        <input type="text" placeholder="Tên công việc, kỹ năng, công ty..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ border: 'none', outline: 'none', width: '100%', background: 'transparent', fontSize: '15px' }} />
                    </div>
                    
                    {/* 🌟 CUSTOM DROPDOWN: NGÀNH NGHỀ (CÓ NHÓM CHA CON) */}
                    <div ref={categoryRef} style={{ position: 'relative', width: '260px' }}>
                        <div 
                            onClick={() => { setIsCategoryOpen(!isCategoryOpen); setIsLocationOpen(false); }}
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f8fafc', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', cursor: 'pointer' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
                                <Briefcase size={20} color="#64748b" style={{ marginRight: '12px', flexShrink: 0 }} />
                                <span style={{ fontSize: '15px', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: categoryFilter !== 'Tất cả ngành nghề' ? 600 : 400 }}>
                                    {categoryFilter}
                                </span>
                            </div>
                            <ChevronDown size={18} color="#64748b" style={{ flexShrink: 0, transform: isCategoryOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                        </div>

                        {isCategoryOpen && (
                            <div className="custom-dropdown-menu" style={{ width: '320px', padding: '12px' }}>
                                <div 
                                    className={`dropdown-item ${categoryFilter === 'Tất cả ngành nghề' ? 'active' : ''}`} 
                                    onClick={() => { setCategoryFilter('Tất cả ngành nghề'); setIsCategoryOpen(false); }}
                                    style={{ marginBottom: '8px', fontWeight: 700, textAlign: 'center', background: categoryFilter === 'Tất cả ngành nghề' ? '#eff6ff' : '#f1f5f9' }}
                                >
                                    Tất cả ngành nghề
                                </div>
                                
                                {/* Duyệt qua từng Nhóm Cha */}
                                {Object.entries(CATEGORY_TREE).map(([parentGroup, childCategories]) => (
                                    <div key={parentGroup} style={{ marginBottom: '12px' }}>
                                        {/* Tên Nhóm Cha (Không click được, chỉ để phân loại) */}
                                        <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase', padding: '8px 16px 4px 16px', letterSpacing: '0.5px' }}>
                                            {parentGroup}
                                        </div>
                                        
                                        {/* Các Ngành Con (Click để lọc) */}
                                        {childCategories.map(cat => (
                                            <div 
                                                key={cat} 
                                                className={`dropdown-item ${categoryFilter === cat ? 'active' : ''}`} 
                                                onClick={() => { setCategoryFilter(cat); setIsCategoryOpen(false); }}
                                                style={{ paddingLeft: '24px' }}
                                            >
                                                {cat}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* 🌟 CUSTOM DROPDOWN: ĐỊA ĐIỂM */}
                    <div ref={locationRef} style={{ position: 'relative', width: '220px' }}>
                        <div 
                            onClick={() => { setIsLocationOpen(!isLocationOpen); setIsCategoryOpen(false); }}
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f8fafc', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', cursor: 'pointer' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
                                <MapPin size={20} color="#64748b" style={{ marginRight: '12px', flexShrink: 0 }} />
                                <span style={{ fontSize: '15px', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{locationFilter === 'Tất cả' ? 'Tất cả địa điểm' : locationFilter}</span>
                            </div>
                            <ChevronDown size={18} color="#64748b" style={{ flexShrink: 0, transform: isLocationOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                        </div>

                        {isLocationOpen && (
                            <div className="custom-dropdown-menu">
                                <div className={`dropdown-item ${locationFilter === 'Tất cả' ? 'active' : ''}`} onClick={() => { setLocationFilter('Tất cả'); setIsLocationOpen(false); }}>
                                    Tất cả địa điểm
                                </div>
                                {VIETNAM_PROVINCES.map(province => (
                                    <div key={province} className={`dropdown-item ${locationFilter === province ? 'active' : ''}`} onClick={() => { setLocationFilter(province); setIsLocationOpen(false); }}>
                                        {province}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <button style={{ background: '#2563eb', color: 'white', border: 'none', padding: '14px 28px', borderRadius: '8px', fontWeight: 600, fontSize: '15px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                        Tìm kiếm
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>

                    {/* --- CỘT TRÁI: SIDEBAR LỌC NÂNG CAO --- */}
                    <div style={{
                        width: '280px',
                        flexShrink: 0,
                        position: 'sticky',
                        top: '170px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px'
                    }}>

                        <div style={{
                            background: 'white',
                            borderRadius: '12px',
                            padding: '20px',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                            border: '1px solid #e2e8f0'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                marginBottom: '20px',
                                borderBottom: '1px solid #e2e8f0',
                                paddingBottom: '12px'
                            }}>
                                <Filter size={18} color="#0f172a" />
                                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                                    Lọc nâng cao
                                </h3>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#334155', marginBottom: '12px' }}>
                                    Mức lương
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {['Tất cả mức lương', 'Dưới 10 Triệu', '10 - 20 Triệu', '20 - 30 Triệu', 'Trên 30 Triệu', 'Thỏa thuận'].map(item => (
                                        <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#475569', cursor: 'pointer' }}>
                                            <input
                                                type="radio"
                                                name="salary"
                                                checked={salaryFilter === item}
                                                onChange={() => setSalaryFilter(item)}
                                                style={{ accentColor: '#2563eb', width: '16px', height: '16px' }}
                                            />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#334155', marginBottom: '12px' }}>
                                    Kinh nghiệm
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {['Tất cả kinh nghiệm', 'Không yêu cầu', 'Dưới 1 năm', '1-3 năm', '3-5 năm', 'Trên 5 năm'].map(item => (
                                        <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#475569', cursor: 'pointer' }}>
                                            <input
                                                type="radio"
                                                name="exp"
                                                checked={experienceFilter === item}
                                                onChange={() => setExperienceFilter(item)}
                                                style={{ accentColor: '#2563eb', width: '16px', height: '16px' }}
                                            />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#334155', marginBottom: '12px' }}>
                                    Ngày đăng
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {['Tất cả thời gian', '24 giờ qua', '1 tuần qua', '1 tháng qua', '1 năm qua'].map(item => (
                                        <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#475569', cursor: 'pointer' }}>
                                            <input
                                                type="radio"
                                                name="datePosted"
                                                checked={dateFilter === item}
                                                onChange={() => setDateFilter(item)}
                                                style={{ accentColor: '#2563eb', width: '16px', height: '16px' }}
                                            />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Nút xóa bộ lọc */}
                            <button
                                onClick={clearFilters}
                                style={{
                                    width: '100%',
                                    marginTop: '24px',
                                    padding: '10px',
                                    borderRadius: '8px',
                                    border: '1px solid #e2e8f0',
                                    background: '#f8fafc',
                                    color: '#64748b',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: '0.2s'
                                }}
                                onMouseOver={(e) => { e.currentTarget.style.background = '#f1f5f9' }}
                                onMouseOut={(e) => { e.currentTarget.style.background = '#f8fafc' }}
                            >
                                Xóa bộ lọc
                            </button>
                        </div>

                        {/* Banner quảng cáo tạo CV */}
                        <div style={{
                            background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
                            borderRadius: '12px',
                            padding: '20px',
                            color: 'white',
                            textAlign: 'center'
                        }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '0 0 8px 0' }}>
                                Tạo CV Chuẩn AI
                            </h3>
                            <p style={{ fontSize: '13px', color: '#bfdbfe', margin: '0 0 16px 0', lineHeight: 1.5 }}>
                                Gây ấn tượng với nhà tuyển dụng ngay từ cái nhìn đầu tiên.
                            </p>
                            <button style={{
                                background: 'white',
                                color: '#1e3a8a',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '20px',
                                fontSize: '13px',
                                fontWeight: 700,
                                cursor: 'pointer',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                            }}>
                                Tạo CV Ngay
                            </button>
                        </div>
                    </div>

                    {/* --- CỘT PHẢI: DANH SÁCH VIỆC LÀM --- */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#334155', margin: 0 }}>
                                {isLoading ? (
                                    'Đang tìm kiếm dữ liệu...'
                                ) : (
                                    <>Tìm thấy <span style={{ color: '#2563eb', fontWeight: 800 }}>{filteredJobs.length}</span> việc làm phù hợp</>
                                )}
                            </h2>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minHeight: '600px' }}>
                            {isLoading ? (
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '100px 0',
                                    background: 'white',
                                    borderRadius: '12px',
                                    border: '1px solid #e2e8f0'
                                }}>
                                    <Loader2 size={48} color="#2563eb" style={{ animation: 'spin 1.5s linear infinite', marginBottom: '16px' }} />
                                    <h3 style={{ fontSize: '18px', color: '#334155', margin: '0 0 8px 0' }}>Đang kết nối hệ thống...</h3>
                                    <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>Vui lòng đợi trong giây lát</p>
                                    <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                                </div>
                            ) : currentJobs.length === 0 ? (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '80px 20px',
                                    background: 'white',
                                    borderRadius: '12px',
                                    border: '1px dashed #cbd5e1'
                                }}>
                                    <Briefcase size={48} color="#94a3b8" style={{ margin: '0 auto 16px' }} />
                                    <h3 style={{ fontSize: '18px', color: '#334155', margin: '0 0 8px 0' }}>Không tìm thấy công việc nào</h3>
                                    <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>Vui lòng thử thay đổi tiêu chí lọc hoặc từ khóa tìm kiếm của bạn.</p>
                                </div>
                            ) : (
                                currentJobs.map(job => {
                                    const companyName = job.company || job.company_name || 'Công ty đối tác';
                                    const firstChar = companyName.charAt(0).toUpperCase();

                                    return (
                                        <div
                                            key={job.id}
                                            className="job-card-hover"
                                            onClick={() => setSelectedJob(job)}
                                            style={{
                                                background: 'white',
                                                borderRadius: '12px',
                                                padding: '20px',
                                                border: '1px solid #e2e8f0',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                                                display: 'flex',
                                                gap: '20px',
                                                cursor: 'pointer',
                                                position: 'relative',
                                                overflow: 'hidden',
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            <div
                                                className="card-highlight"
                                                style={{
                                                    position: 'absolute',
                                                    left: 0,
                                                    top: 0,
                                                    bottom: 0,
                                                    width: '4px',
                                                    background: '#2563eb',
                                                    opacity: 0,
                                                    transition: '0.2s'
                                                }}>
                                            </div>

                                            <div style={{ flexShrink: 0 }}>
                                                {job.avatar_url ? (
                                                    <img
                                                        src={job.avatar_url}
                                                        alt="Logo"
                                                        style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #f1f5f9' }}
                                                    />
                                                ) : (
                                                    <div style={{
                                                        width: '80px',
                                                        height: '80px',
                                                        borderRadius: '8px',
                                                        background: '#f8fafc',
                                                        color: '#1e3a8a',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '32px',
                                                        fontWeight: 'bold',
                                                        border: '1px solid #e2e8f0'
                                                    }}>
                                                        {firstChar}
                                                    </div>
                                                )}
                                            </div>

                                            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                                <h3 style={{
                                                    margin: '0 0 8px 0',
                                                    fontSize: '18px',
                                                    fontWeight: 700,
                                                    color: '#0f172a',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis'
                                                }}>
                                                    {job.title || 'Chưa cập nhật'}
                                                </h3>
                                                <div style={{
                                                    fontSize: '14px',
                                                    color: '#475569',
                                                    marginBottom: '12px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis'
                                                }}>
                                                    <Building2 size={14} color="#94a3b8" /> {companyName}
                                                </div>

                                                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                                                    <span style={{
                                                        background: '#f1f5f9', padding: '4px 8px', borderRadius: '4px',
                                                        fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: '#475569'
                                                    }}>
                                                        <MapPin size={12} /> {job.location || 'Chưa cập nhật'}
                                                    </span>
                                                    <span style={{
                                                        background: '#ecfdf5', padding: '4px 8px', borderRadius: '4px',
                                                        fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: '#059669', fontWeight: 700
                                                    }}>
                                                        <DollarSign size={12} /> {job.salary_range || 'Thỏa thuận'}
                                                    </span>
                                                    <span style={{
                                                        background: '#f8fafc', border: '1px solid #e2e8f0', padding: '2px 8px',
                                                        borderRadius: '4px', fontSize: '12px', color: '#64748b'
                                                    }}>
                                                        {job.job_type || 'Full-time'}
                                                    </span>
                                                </div>

                                                {/* BỘ TAGS KỸ NĂNG XỊN XÒ */}
                                                {job.industry_tags && (
                                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginTop: '12px' }}>
                                                        {job.industry_tags.split(',').slice(0, 3).map((tag, idx) => (
                                                            <span key={idx} style={{
                                                                background: '#f8fafc',
                                                                border: '1px solid #e2e8f0',
                                                                padding: '4px 10px',
                                                                borderRadius: '6px',
                                                                fontSize: '12px',
                                                                color: '#475569',
                                                                fontWeight: 600
                                                            }}>
                                                                {tag.trim()}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end', width: '140px' }}>
                                                <div style={{ fontSize: '12px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    <Clock size={12} /> {formatDate(job.created_at)}
                                                </div>

                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <button
                                                        className="btn-bookmark"
                                                        onClick={(e) => { e.stopPropagation(); }}
                                                        style={{
                                                            background: 'transparent',
                                                            border: '1px solid #e2e8f0',
                                                            width: '36px',
                                                            height: '36px',
                                                            borderRadius: '8px',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: '#94a3b8',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.2s'
                                                        }}
                                                    >
                                                        <Bookmark size={18} />
                                                    </button>
                                                    <button
                                                        style={{
                                                            background: '#2563eb',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '0 16px',
                                                            height: '36px',
                                                            borderRadius: '8px',
                                                            fontSize: '13px',
                                                            fontWeight: 600,
                                                            cursor: 'pointer',
                                                            transition: 'background 0.2s'
                                                        }}
                                                        onMouseOver={(e) => e.currentTarget.style.background = '#1d4ed8'}
                                                        onMouseOut={(e) => e.currentTarget.style.background = '#2563eb'}
                                                    >
                                                        Ứng tuyển
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </div>

                        {/* --- PHÂN TRANG --- */}
                        {!isLoading && totalPages > 0 && (
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '32px' }}>
                                <button
                                    onClick={() => paginate(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    style={{
                                        width: '36px', height: '36px', borderRadius: '8px', border: '1px solid #e2e8f0',
                                        background: 'white', color: '#475569', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                                        opacity: currentPage === 1 ? 0.5 : 1
                                    }}
                                >
                                    <ChevronLeft size={16} />
                                </button>

                                {renderPageNumbers()}

                                <button
                                    onClick={() => paginate(currentPage + 1)}
                                    disabled={currentPage === totalPages || totalPages === 0}
                                    style={{
                                        width: '36px', height: '36px', borderRadius: '8px', border: '1px solid #e2e8f0',
                                        background: 'white', color: '#475569', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', cursor: (currentPage === totalPages || totalPages === 0) ? 'not-allowed' : 'pointer',
                                        opacity: (currentPage === totalPages || totalPages === 0) ? 0.5 : 1
                                    }}
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ==========================================
                7. CÁC MODALS SAAS CAO CẤP NẰM NGOÀI LUỒNG CHÍNH
                ========================================== */}

            {/* MODAL CHI TIẾT CÔNG VIỆC CHUẨN SAAS (2 Cột, Giao diện tĩnh & Động) */}
            {selectedJob && !isApplyModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                    <div className="fade-in-up" style={{ width: '1100px', height: '90vh', background: '#f8fafc', borderRadius: '24px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', position: 'relative' }}>

                        {/* NÚT ĐÓNG MODAL TUYỆT ĐỐI */}
                        <button onClick={() => setSelectedJob(null)} style={{ position: 'absolute', top: '24px', right: '32px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transition: 'all 0.2s' }}>
                            <X size={20} color="#64748b" />
                        </button>

                        <div style={{ flex: 1, overflowY: 'auto' }}>
                            {/* COVER BANNER KHÔNG GIAN */}
                            <div style={{ height: '160px', background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', position: 'relative' }}>
                                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 20px 20px, white 2px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                            </div>

                            {/* BODY CONTENT (Chia 2 cột) */}
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', padding: '0 40px 40px 40px', marginTop: '-50px' }}>

                                {/* CỘT TRÁI: THÔNG TIN CHI TIẾT */}
                                <div>
                                    {/* Logo & Tiêu đề */}
                                    <div style={{ background: 'white', padding: '32px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', marginBottom: '24px', border: '1px solid #e2e8f0', position: 'relative' }}>
                                        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                                            {selectedJob.avatar_url ? (
                                                <img src={selectedJob.avatar_url} alt="Logo" style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover', border: '4px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginTop: '-10px', background: 'white' }} />
                                            ) : (
                                                <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: '#e0e7ff', color: '#3730a3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', border: '4px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginTop: '-10px' }}>
                                                    {(selectedJob.company || selectedJob.company_name || 'C').charAt(0).toUpperCase()}
                                                </div>
                                            )}
                                            <div style={{ flex: 1 }}>
                                                <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0', lineHeight: 1.3 }}>{selectedJob.title}</h1>
                                                <p style={{ fontSize: '15px', color: '#475569', margin: '0 0 16px 0', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <Building2 size={16} /> {selectedJob.company || selectedJob.company_name || 'Công ty đối tác'}
                                                </p>

                                                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                                    <span style={{ background: '#f1f5f9', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: '#475569' }}><MapPin size={16} color="#64748b" /> {selectedJob.location}</span>
                                                    <span style={{ background: '#ecfdf5', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', color: '#059669' }}><DollarSign size={16} color="#10b981" /> {selectedJob.salary_range || 'Thỏa thuận'}</span>
                                                    <span style={{ background: '#eff6ff', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: '#1d4ed8' }}><Briefcase size={16} color="#3b82f6" /> {selectedJob.job_type || 'Full-time'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Nội dung JD */}
                                    <div style={{ background: 'white', padding: '32px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                                        <div style={{ marginBottom: '32px' }}>
                                            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div style={{ background: '#eff6ff', padding: '6px', borderRadius: '8px' }}><Target size={20} color="#2563eb" /></div>
                                                Mô tả công việc
                                            </h3>
                                            <div style={{ fontSize: '15px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{selectedJob.description || 'Chưa có thông tin'}</div>
                                        </div>

                                        <div style={{ marginBottom: '32px' }}>
                                            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div style={{ background: '#fef3c7', padding: '6px', borderRadius: '8px' }}><ShieldCheck size={20} color="#d97706" /></div>
                                                Yêu cầu ứng viên
                                            </h3>
                                            <div style={{ fontSize: '15px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{selectedJob.requirements || 'Chưa có thông tin'}</div>
                                        </div>

                                        <div>
                                            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div style={{ background: '#ecfdf5', padding: '6px', borderRadius: '8px' }}><Sparkles size={20} color="#059669" /></div>
                                                Quyền lợi được hưởng
                                            </h3>
                                            <div style={{ fontSize: '15px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{selectedJob.benefits || 'Chưa có thông tin'}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* CỘT PHẢI: AI MATCHING & STICKY ACTION */}
                                <div>
                                    <div style={{ position: 'sticky', top: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

                                        {/* Box 1: AI Match Radar */}
                                        <div style={{ background: 'white', padding: '28px 24px', borderRadius: '20px', border: '1px solid #bfdbfe', boxShadow: '0 10px 25px -5px rgba(59,130,246,0.1)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}></div>

                                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                                                <div style={{ background: '#eff6ff', padding: '10px', borderRadius: '12px' }}>
                                                    <BrainCircuit size={28} color="#2563eb" />
                                                </div>
                                            </div>

                                            <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Đánh giá Độ Phù Hợp</h3>
                                            <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 20px 0' }}>Bởi CareCV AI Engine</p>

                                            {/* Logic xử lý: Nếu có điểm AI thì hiện, không thì báo nộp CV */}
                                            {selectedJob.matchScore ? (
                                                <>
                                                    <div style={{ width: '120px', height: '120px', borderRadius: '50%', border: '8px solid #eff6ff', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', position: 'relative', boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.05)' }}>
                                                        <span style={{ fontSize: '32px', fontWeight: 800, color: '#2563eb' }}>{selectedJob.matchScore}%</span>
                                                        <svg style={{ position: 'absolute', top: '-8px', left: '-8px', width: '120px', height: '120px', transform: 'rotate(-90deg)' }}>
                                                            <circle cx="60" cy="60" r="56" fill="transparent" stroke="#3b82f6" strokeWidth="8" strokeDasharray="351" strokeDashoffset={351 - (351 * selectedJob.matchScore) / 100} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease-out' }} />
                                                        </svg>
                                                    </div>
                                                    <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '12px', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                                                        <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> Kỹ năng chuyên môn khớp tốt.<br />
                                                        <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> Kinh nghiệm phù hợp yêu cầu.
                                                    </div>
                                                </>
                                            ) : (
                                                <div style={{ background: '#f8fafc', padding: '20px 12px', borderRadius: '12px', fontSize: '13px', color: '#475569', lineHeight: 1.5, border: '1px dashed #cbd5e1' }}>
                                                    <span style={{ display: 'block', fontSize: '24px', marginBottom: '8px' }}>🤖</span>
                                                    Ứng tuyển bằng CV của bạn trên hệ thống để AI tự động chấm điểm phù hợp nhé!
                                                </div>
                                            )}
                                        </div>

                                        {/* Box 2: Thông tin tổng quan */}
                                        <div style={{ background: 'white', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                                            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>Tiêu chí tổng quan</h3>

                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                                <div>
                                                    <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, marginBottom: '4px' }}>CẤP BẬC YÊU CẦU</div>
                                                    <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: 500 }}>{selectedJob.experience_level || 'Chưa cập nhật'}</div>
                                                </div>
                                                <div>
                                                    <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, marginBottom: '4px' }}>NGÀNH NGHỀ</div>
                                                    <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: 500 }}>{selectedJob.job_category || 'Chưa cập nhật'}</div>
                                                </div>
                                                <div>
                                                    <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, marginBottom: '4px' }}>NGÀY ĐĂNG TUYỂN</div>
                                                    <div style={{ fontSize: '14px', color: '#d97706', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <Clock size={14} /> {formatDate(selectedJob.created_at)}
                                                    </div>
                                                </div>

                                                {/* Render Tags tự động */}
                                                {selectedJob.industry_tags && (
                                                    <div style={{ marginTop: '8px' }}>
                                                        <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, marginBottom: '8px' }}>KỸ NĂNG (TAGS)</div>
                                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                                            {selectedJob.industry_tags.split(',').map((tag, idx) => (
                                                                <span key={idx} style={{ background: '#f1f5f9', color: '#475569', fontSize: '12px', padding: '4px 10px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                                                    {tag.trim()}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Nút Ứng tuyển Stickied */}
                                        <button
                                            onClick={() => setIsApplyModalOpen(true)}
                                            style={{ width: '100%', background: '#1e3a8a', color: 'white', padding: '16px', borderRadius: '16px', border: 'none', fontSize: '16px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 10px 15px -3px rgba(30, 58, 138, 0.3)', transition: 'transform 0.2s' }}
                                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                        >
                                            ỨNG TUYỂN NGAY <Send size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL NỘP CV (Dùng chung cho cả 2 Tab) */}
            {isApplyModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                    <div className="fade-in-up" style={{ width: '100%', maxWidth: '550px', background: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 800, color: '#0f172a' }}>Nộp hồ sơ ứng tuyển</h2>
                            <button onClick={() => setIsApplyModalOpen(false)} style={{ background: '#f1f5f9', border: 'none', cursor: 'pointer', color: '#64748b', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <X size={20} />
                            </button>
                        </div>
                        
                        <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
                            <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', fontWeight: 600 }}>Công việc đang chọn</div>
                            <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '16px', marginBottom: '4px' }}>{selectedJob?.title || 'Chưa cập nhật'}</div>
                            <div style={{ fontSize: '14px', color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Building2 size={14} /> {selectedJob?.company || selectedJob?.company_name || 'Công ty đối tác'}
                            </div>
                        </div>

                        {/* --- KHỐI CHỌN PHƯƠNG THỨC ỨNG TUYỂN --- */}
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                            <button 
                                onClick={() => setApplyMethod('system')}
                                style={{ flex: 1, padding: '12px', borderRadius: '10px', border: applyMethod === 'system' ? '2px solid #2563eb' : '1px solid #cbd5e1', background: applyMethod === 'system' ? '#eff6ff' : 'white', color: applyMethod === 'system' ? '#1e3a8a' : '#475569', fontWeight: 600, cursor: 'pointer', transition: '0.2s' }}
                            >
                                Dùng CV trên hệ thống
                            </button>
                            <button 
                                onClick={() => setApplyMethod('upload')}
                                style={{ flex: 1, padding: '12px', borderRadius: '10px', border: applyMethod === 'upload' ? '2px solid #2563eb' : '1px solid #cbd5e1', background: applyMethod === 'upload' ? '#eff6ff' : 'white', color: applyMethod === 'upload' ? '#1e3a8a' : '#475569', fontWeight: 600, cursor: 'pointer', transition: '0.2s' }}
                            >
                                Tải lên PDF từ máy
                            </button>
                        </div>

                        {applyMethod === 'system' ? (
                            <>
                                <label style={{ display: 'block', fontSize: '15px', fontWeight: 700, marginBottom: '12px', color: '#334155' }}>
                                    Chọn CV từ hệ thống CareCV của bạn:
                                </label>
                                <select 
                                    value={selectedCvId} 
                                    onChange={(e) => setSelectedCvId(e.target.value)}
                                    style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', outline: 'none', fontSize: '15px', marginBottom: '24px', cursor: 'pointer', background: 'white', color: '#0f172a', fontWeight: 500 }}
                                >
                                    <option value="" disabled>-- Vui lòng chọn 1 bản CV --</option>
                                    {myCVs.map(cv => (
                                        // HIỂN THỊ THÊM NGÀY CẬP NHẬT Ở ĐÂY
                                        <option key={cv.id} value={cv.id}>
                                            {cv.cv_name} {cv.updated_at ? `(Cập nhật: ${formatDate(cv.updated_at)})` : ''}
                                        </option>
                                    ))}
                                </select>
                                
                                {/* NÚT BẤM CHUYỂN HƯỚNG NẾU CHƯA CÓ CV */}
                                {myCVs.length === 0 && (
                                    <div style={{ background: '#fef2f2', padding: '20px', borderRadius: '12px', border: '1px solid #fecaca', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                        <p style={{ fontSize: '14px', color: '#dc2626', margin: 0, fontWeight: 600, textAlign: 'center' }}>
                                            Bạn chưa có bản CV nào trên hệ thống!
                                        </p>
                                        <button 
                                            onClick={() => {
                                                setIsApplyModalOpen(false); // Đóng modal nộp hồ sơ lại
                                                if (goToCVBuilder) goToCVBuilder(); // Chuyển hướng sang Tab CV Builder
                                            }}
                                            style={{ background: '#ef4444', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s', boxShadow: '0 4px 6px -1px rgba(239, 68, 68, 0.2)' }}
                                            onMouseOver={(e) => e.currentTarget.style.background = '#dc2626'}
                                            onMouseOut={(e) => e.currentTarget.style.background = '#ef4444'}
                                        >
                                            <Briefcase size={18} /> Tạo CV ngay
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '15px', fontWeight: 700, marginBottom: '12px', color: '#334155' }}>
                                    Tải lên file CV của bạn (Chỉ chấp nhận PDF):
                                </label>
                                <div style={{ border: '2px dashed #cbd5e1', borderRadius: '12px', padding: '32px 20px', textAlign: 'center', background: '#f8fafc', position: 'relative', overflow: 'hidden' }}>
                                    <input 
                                        type="file" 
                                        accept=".pdf" 
                                        onChange={(e) => setUploadFile(e.target.files[0])}
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer', zIndex: 10 }}
                                    />
                                    <div style={{ color: '#2563eb', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                    </div>
                                    {uploadFile ? (
                                        <div>
                                            <div style={{ fontWeight: 700, color: '#059669', fontSize: '15px' }}>Đã tải lên thành công:</div>
                                            <div style={{ color: '#0f172a', marginTop: '4px' }}>{uploadFile.name}</div>
                                        </div>
                                    ) : (
                                        <div style={{ color: '#64748b', fontWeight: 500, fontSize: '14px' }}>Kéo thả file PDF vào đây hoặc nhấn để chọn file từ máy tính</div>
                                    )}
                                </div>
                            </div>
                        )}

                        <button 
                            onClick={handleApply} 
                            disabled={isApplying || (applyMethod === 'system' && !selectedCvId) || (applyMethod === 'upload' && !uploadFile)}
                            style={{ 
                                width: '100%', background: '#10b981', color: 'white', border: 'none', 
                                padding: '16px', borderRadius: '12px', 
                                cursor: (isApplying || (applyMethod === 'system' && !selectedCvId) || (applyMethod === 'upload' && !uploadFile)) ? 'not-allowed' : 'pointer', 
                                fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', 
                                fontSize: '16px', opacity: (isApplying || (applyMethod === 'system' && !selectedCvId) || (applyMethod === 'upload' && !uploadFile)) ? 0.6 : 1,
                                boxShadow: '0 4px 10px rgba(16, 185, 129, 0.2)', transition: '0.2s'
                            }}
                        >
                            <Send size={20} /> {isApplying ? 'Đang xử lý...' : 'Xác nhận Nộp CV'}
                        </button>
                    </div>
                </div>
            )}

            {/* STYLE CHO HOVER CARD */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .job-card-hover { border-color: #e2e8f0; }
                .job-card-hover:hover { border-color: #2563eb !important; box-shadow: 0 10px 20px -5px rgba(37,99,235,0.15) !important; transform: translateY(-2px); }
                .job-card-hover .card-highlight { opacity: 0; }
                .job-card-hover:hover .card-highlight { opacity: 1 !important; }
                .btn-bookmark:hover { color: #2563eb !important; border-color: #2563eb !important; background: #eff6ff !important; }
                
                /* CSS CHO CUSTOM DROPDOWN */
                .custom-dropdown-menu {
                    position: absolute;
                    top: calc(100% + 8px);
                    left: 0;
                    width: 100%;
                    background: white;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    box-shadow: 0 10px 25px -5px rgba(0,0,0,0.15);
                    max-height: 320px;
                    overflow-y: auto;
                    z-index: 100;
                    padding: 8px;
                    animation: fadeIn 0.2s ease-out;
                }
                .dropdown-item {
                    padding: 10px 16px;
                    border-radius: 8px;
                    font-size: 14px;
                    color: #475569;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .dropdown-item:hover {
                    background: #f1f5f9;
                    color: #2563eb;
                    font-weight: 500;
                }
                .dropdown-item.active {
                    background: #eff6ff;
                    color: #2563eb;
                    font-weight: 600;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                `}} />
        </div>
    );
};

export default FindJobTab;