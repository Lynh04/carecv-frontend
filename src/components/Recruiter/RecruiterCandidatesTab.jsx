import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Filter, Search, BrainCircuit, Mail, FileText, X, Printer, Sparkles,
    SlidersHorizontal, EyeOff, User, Send, CheckCircle2, Clock, ChevronDown,
    XCircle, MapPin, Briefcase, GraduationCap, Award, Target, Phone
} from 'lucide-react';
import { ModernITTemplate, StandardTemplate, CreativeTemplate, SolidTemplate, MinimalTemplate, ElegantTemplate } from '../CVBuilder/templates/CVTemplates';
const EMAIL_TEMPLATES = {
    standard: {
        name: "✅ Vượt qua sơ loại (Mặc định)",
        targetStatus: "approved",
        btnText: "Duyệt & Gửi Email",
        btnColor: "#2563eb",
        getSubject: (job, company) => `[Thông báo kết quả] Ứng tuyển vị trí ${job} tại ${company}`,
        getMessage: (name, job, company, phone) => `Chào ${name},\n\nCảm ơn bạn đã quan tâm và ứng tuyển vị trí ${job} tại ${company}.\n\nChúng tôi rất vui mừng thông báo hồ sơ của bạn đã VƯỢT QUA vòng sơ loại. Chúng tôi sẽ sớm liên hệ với bạn qua email hoặc ${phone} để trao đổi chi tiết về lịch trình tiếp theo.\n\nTrân trọng,\nBộ phận Tuyển dụng - ${company}.`
    },
    interview_online: {
        name: "💻 Mời phỏng vấn Online (Google Meet)",
        targetStatus: "approved",
        btnText: "Duyệt & Mời Phỏng Vấn",
        btnColor: "#059669",
        getSubject: (job, company) => `[Thư mời phỏng vấn Online] Vị trí ${job} tại ${company}`,
        getMessage: (name, job, company, phone) => `Chào ${name},\n\nChúc mừng bạn đã vượt qua vòng đánh giá hồ sơ vị trí ${job}.\n\nChúng tôi trân trọng kính mời bạn tham gia buổi phỏng vấn Online để trao đổi thêm về kinh nghiệm của bạn.\n- Thời gian dự kiến: [Điền thời gian, vd: 14:00 - Thứ 6, 20/10]\n- Nền tảng: Google Meet\n- Link tham gia: [Điền link Meet vào đây]\n\nVui lòng phản hồi email này để xác nhận sự tham gia của bạn.\n\nTrân trọng,\nBộ phận Tuyển dụng - ${company}.`
    },
    interview_offline: {
        name: "🏢 Mời phỏng vấn Trực tiếp",
        targetStatus: "approved",
        btnText: "Duyệt & Mời Phỏng Vấn",
        btnColor: "#059669",
        getSubject: (job, company) => `[Thư mời phỏng vấn] Vị trí ${job} tại ${company}`,
        getMessage: (name, job, company, phone) => `Chào ${name},\n\nChúc mừng bạn đã vượt qua vòng đánh giá hồ sơ vị trí ${job}.\n\nChúng tôi kính mời bạn đến tham gia buổi phỏng vấn trực tiếp tại văn phòng công ty.\n- Thời gian: [Điền thời gian]\n- Địa điểm: [Điền địa chỉ văn phòng]\n- Hình thức: Phỏng vấn chuyên môn.\n\nVui lòng xác nhận sự tham gia của bạn qua email. Nếu cần hỗ trợ tìm đường, hãy liên hệ qua ${phone}.\n\nTrân trọng,\nBộ phận Tuyển dụng - ${company}.`
    },
    document_request: {
        name: "📄 Yêu cầu bổ sung hồ sơ / Portfolio",
        targetStatus: "pending",
        btnText: "Yêu cầu bổ sung",
        btnColor: "#d97706",
        getSubject: (job, company) => `[Yêu cầu bổ sung] Hồ sơ ứng tuyển vị trí ${job}`,
        getMessage: (name, job, company, phone) => `Chào ${name},\n\nChúng tôi đã nhận được hồ sơ ứng tuyển vị trí ${job} của bạn tại ${company}.\n\nĐể chúng tôi có thể đánh giá toàn diện năng lực của bạn, vui lòng gửi bổ sung cho chúng tôi các tài liệu sau:\n1. Bảng điểm học tập (Bản scan hoặc PDF)\n2. Portfolio / Link các dự án cá nhân đã làm\n\nVui lòng gửi phản hồi tài liệu qua email này trong vòng 3 ngày làm việc.\n\nTrân trọng,\nBộ phận Tuyển dụng - ${company}.`
    },
    keep_in_touch: {
        name: "🤝 Lưu hồ sơ tiềm năng (Talent Pool)",
        targetStatus: "rejected",
        btnText: "Lưu & Báo Rớt",
        btnColor: "#64748b",
        getSubject: (job, company) => `[Thông báo] Kết quả ứng tuyển vị trí ${job} tại ${company}`,
        getMessage: (name, job, company, phone) => `Chào ${name},\n\nCảm ơn bạn đã dành thời gian ứng tuyển vị trí ${job} tại ${company}.\n\nHồ sơ và kỹ năng của bạn rất ấn tượng. Tuy nhiên, ở thời điểm hiện tại, chúng tôi chưa có vị trí thực sự phù hợp. Chúng tôi xin phép được lưu lại hồ sơ của bạn vào hệ thống Ứng viên tiềm năng (Talent Pool) và sẽ chủ động liên hệ ngay khi có vị trí thích hợp mở ra.\n\nChúc bạn nhiều sức khỏe và thành công.\n\nTrân trọng,\nBộ phận Tuyển dụng - ${company}.`
    },
    rejected_standard: {
        name: "❌ Từ chối thẳng (Không phù hợp)",
        targetStatus: "rejected",
        btnText: "Từ chối & Gửi Email",
        btnColor: "#dc2626",
        getSubject: (job, company) => `[Thông báo] Kết quả ứng tuyển vị trí ${job} tại ${company}`,
        getMessage: (name, job, company, phone) => `Chào ${name},\n\nCảm ơn bạn đã quan tâm và dành thời gian ứng tuyển vị trí ${job} tại ${company}.\n\nSau khi xem xét kỹ lưỡng, chúng tôi rất tiếc phải thông báo rằng hồ sơ của bạn chưa phù hợp với tiêu chí của vị trí này ở thời điểm hiện tại.\n\nChúng tôi đánh giá cao sự quan tâm của bạn và chúc bạn sớm tìm được công việc phù hợp với định hướng của mình.\n\nTrân trọng,\nBộ phận Tuyển dụng - ${company}.`
    }
};

const RecruiterCandidatesTab = ({ currentUser }) => {
    const [applications, setApplications] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [selectedJobTitle, setSelectedJobTitle] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('pending');

    const [viewingProfileApp, setViewingProfileApp] = useState(null);
    const [viewType, setViewType] = useState('cv'); // 'cv' hoặc 'profile'

    const [explainingApp, setExplainingApp] = useState(null);
    const [explanation, setExplanation] = useState('');
    const [isExplaining, setIsExplaining] = useState(false);

    const [emailingApp, setEmailingApp] = useState(null);
    const [selectedTemplate, setSelectedTemplate] = useState('standard');
    const [emailData, setEmailData] = useState({ subject: '', message: '' });
    const [isSendingEmail, setIsSendingEmail] = useState(false);

    const [passingThreshold, setPassingThreshold] = useState(70);
    const [hideFailed, setHideFailed] = useState(true);

    useEffect(() => {
        if (currentUser?.id) {
            fetchApplications();
            fetchJobs();
        }
    }, [currentUser]);

    const fetchApplications = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/recruiter/applications/${currentUser.id}`);
            setApplications(res.data);
        } catch (error) { }
    };

    const fetchJobs = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/jobs/list/${currentUser.id}`);
            setJobs(res.data);
        } catch (error) { }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    };

    // Mở modal 2 Tab
    const handleOpenView = (app, type) => {
        setViewingProfileApp(app);
        setViewType(type);
    };

    const handlePrint = () => {
        const content = document.getElementById("printable-cv").innerHTML;
        const themeColor = viewingProfileApp.theme_color || '#1e3a8a';
        const printWindow = window.open('', '', 'width=900,height=900');
        printWindow.document.write(`
        <html>
            <head>
                <title>CV_${viewingProfileApp.candidate_name}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 0; padding: 20px; color: #333; line-height: 1.5; }
                    .cv-header { text-align: center; border-bottom: 2px solid ${themeColor}; padding-bottom: 20px; margin-bottom: 20px; }
                    .cv-header h1 { margin: 0; font-size: 28px; color: ${themeColor}; }
                    .cv-header p { margin: 8px 0 0 0; font-size: 14px; color: #555; }
                    .cv-section { margin-bottom: 24px; }
                    .cv-section-title { font-size: 16px; color: ${themeColor}; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 16px; text-transform: uppercase; font-weight: bold; }
                    .cv-item { margin-bottom: 16px; }
                    .cv-item-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; }
                    .cv-item-title { font-weight: bold; font-size: 15px; margin: 0; }
                    .cv-item-date { font-size: 13px; color: #64748b; }
                    .cv-item-subtitle { font-style: italic; font-size: 14px; color: #475569; margin: 0 0 8px 0; }
                    .cv-item-desc { font-size: 13px; color: #334155; white-space: pre-wrap; margin: 0; }
                    .skills-container { display: flex; flex-wrap: wrap; gap: 8px; }
                    .skill-tag { background: #f1f5f9; padding: 6px 12px; border-radius: 4px; font-size: 13px; color: #334155; border: 1px solid #e2e8f0; }
                </style>
            </head>
            <body>
                ${content}
            </body>
        </html>
    `);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 250);
    };

    const handleExplainScore = async (app) => {
        setExplainingApp(app);
        setExplanation('');
        setIsExplaining(true);

        try {
            const jobDetail = jobs.find(j => j.title === app.job_title);
            const jdText = jobDetail ? `${jobDetail.title} ${jobDetail.description} ${jobDetail.requirements}` : app.job_title;

            const cv = app.cv_data || {};
            const skills = Array.isArray(cv.skills) ? cv.skills.map(s => typeof s === 'string' ? s : s.name).join(', ') : '';
            const exp = Array.isArray(cv.experience) ? cv.experience.map(e => `${e.position} ${e.description}`).join(' ') : '';
            const cvText = `${cv.summary || ''} ${skills} ${exp}`;

            const res = await axios.post('http://127.0.0.1:8000/api/explain-score', {
                jd_text: jdText,
                cv_text: cvText,
                match_score: app.match_score,
                passing_threshold: passingThreshold
            });

            setExplanation(res.data.explanation);
        } catch (error) {
            setExplanation("Không thể lấy giải thích từ AI lúc này. Vui lòng kiểm tra lại kết nối.");
        } finally {
            setIsExplaining(false);
        }
    };

    const openEmailModal = (app) => {
        setEmailingApp(app);
        setSelectedTemplate('standard');

        const phoneText = app.candidate_phone ? `số điện thoại (${app.candidate_phone})` : 'số điện thoại';
        const companyName = app.company_name || 'công ty chúng tôi';

        setEmailData({
            subject: EMAIL_TEMPLATES['standard'].getSubject(app.job_title, companyName),
            message: EMAIL_TEMPLATES['standard'].getMessage(app.candidate_name, app.job_title, companyName, phoneText)
        });
    };

    const handleTemplateChange = (e) => {
        const tplKey = e.target.value;
        setSelectedTemplate(tplKey);

        if (!emailingApp) return;

        const phoneText = emailingApp.candidate_phone ? `số điện thoại (${emailingApp.candidate_phone})` : 'số điện thoại';
        const companyName = emailingApp.company_name || 'công ty chúng tôi';

        setEmailData({
            subject: EMAIL_TEMPLATES[tplKey].getSubject(emailingApp.job_title, companyName),
            message: EMAIL_TEMPLATES[tplKey].getMessage(emailingApp.candidate_name, emailingApp.job_title, companyName, phoneText)
        });
    };

    const handleSendEmail = async () => {
        setIsSendingEmail(true);
        const targetStatus = EMAIL_TEMPLATES[selectedTemplate].targetStatus;

        try {
            await axios.patch(`http://127.0.0.1:8000/api/applications/${emailingApp.id}/status`, {
                status: targetStatus
            });

            try {
                await axios.post('http://127.0.0.1:8000/api/recruiter/send-email', {
                    application_id: emailingApp.id,
                    to_email: emailingApp.candidate_email,
                    subject: emailData.subject,
                    message: emailData.message,
                    recruiter_email: currentUser.email,
                    template_style: selectedTemplate
                });
            } catch (e) {
                console.log("Lỗi SMTP.");
            }

            let msg = "Đã cập nhật trạng thái và gửi email thành công!";
            if (targetStatus === 'rejected') msg = `Đã gửi thông báo từ chối tới ${emailingApp.candidate_name}.`;

            alert(msg);
            setEmailingApp(null);
            fetchApplications();
        } catch (error) {
            alert("Có lỗi xảy ra khi xử lý hồ sơ.");
        } finally {
            setIsSendingEmail(false);
        }
    };

    // ==========================================
    // LỌC DỮ LIỆU (ĐÃ FIX LỖI TỰ ĐỘNG ẨN KHI LOẠI)
    // ==========================================
    let displayedApplications = applications;

    // 1. Lọc theo Tab Trạng thái
    if (selectedStatus !== 'all') {
        displayedApplications = displayedApplications.filter(app => app.status === selectedStatus);
    }

    // 2. Lọc theo Tên công việc
    if (selectedJobTitle !== 'all') {
        displayedApplications = displayedApplications.filter(app => app.job_title === selectedJobTitle);
    }

    // 3. Lọc theo Tìm kiếm
    if (searchTerm.trim() !== '') {
        const q = searchTerm.toLowerCase();
        displayedApplications = displayedApplications.filter(app =>
            app.candidate_name.toLowerCase().includes(q) ||
            app.candidate_email.toLowerCase().includes(q)
        );
    }

    // 4. LỌC TỰ ĐỘNG ẨN (FIXED)
    if (hideFailed && (selectedStatus === 'pending' || selectedStatus === 'all')) {
        displayedApplications = displayedApplications.filter(app => {
            if (app.status === 'rejected') return false;
            if (app.status === 'approved') return true;
            return (app.match_score || 0) >= passingThreshold;
        });
    }

    displayedApplications.sort((a, b) => {
        const scoreA = a.match_score || 0;
        const scoreB = b.match_score || 0;
        return scoreB - scoreA;
    });

    const getScoreColor = (score) => {
        if (score >= passingThreshold + 10) return '#059669';
        if (score >= passingThreshold) return '#0284c7';
        if (score >= passingThreshold - 15) return '#d97706';
        return '#dc2626';
    };

    const getScoreBg = (score) => {
        if (score >= passingThreshold + 10) return '#ecfdf5';
        if (score >= passingThreshold) return '#e0f2fe';
        if (score >= passingThreshold - 15) return '#fffbeb';
        return '#fef2f2';
    };

    const renderCVContent = () => {
        if (!viewingProfileApp) return null;
        const cv = viewingProfileApp.cv_data || {};
        const personal = cv.personal || {};
        const summary = cv.summary || '';
        const tc = viewingProfileApp.theme_color || '#1e3a8a';

        const experience = Array.isArray(cv.experience) ? cv.experience : [];
        const education = Array.isArray(cv.education) ? cv.education : [];

        let skills = [];
        if (Array.isArray(cv.skills)) {
            skills = cv.skills;
        } else if (typeof cv.skills === 'string') {
            skills = cv.skills.split(',').map(s => s.trim()).filter(s => s);
        }

        return (
            <div id="printable-cv" style={{ width: '100%', maxWidth: '210mm', minHeight: '297mm', background: 'white', padding: '40px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', boxSizing: 'border-box', margin: '0 auto' }}>
                <div className="cv-header" style={{ textAlign: 'center', borderBottom: `2px solid ${tc}`, paddingBottom: '20px', marginBottom: '24px' }}>
                    <h1 style={{ fontSize: '28px', fontWeight: 800, margin: 0, color: tc }}>{personal.fullName || viewingProfileApp.candidate_name}</h1>
                    <p style={{ margin: '8px 0 0 0', fontSize: '14px', color: '#475569' }}>
                        {viewingProfileApp.candidate_phone} | {viewingProfileApp.candidate_email}
                        {personal.address ? ` | ${personal.address}` : ''}
                        {personal.linkedin ? ` | ${personal.linkedin}` : ''}
                    </p>
                </div>

                {summary && (
                    <div className="cv-section" style={{ marginBottom: '24px' }}>
                        <h3 className="cv-section-title" style={{ fontSize: '16px', color: tc, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '16px', textTransform: 'uppercase', fontWeight: 'bold' }}>Tóm tắt mục tiêu</h3>
                        <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#334155', margin: 0, whiteSpace: 'pre-wrap' }}>{summary}</p>
                    </div>
                )}

                {experience.length > 0 && (
                    <div className="cv-section" style={{ marginBottom: '24px' }}>
                        <h3 className="cv-section-title" style={{ fontSize: '16px', color: tc, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '16px', textTransform: 'uppercase', fontWeight: 'bold' }}>Kinh nghiệm làm việc</h3>
                        {experience.map((exp, idx) => (
                            <div key={idx} className="cv-item" style={{ marginBottom: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                                    <h4 style={{ fontWeight: 'bold', fontSize: '15px', margin: 0 }}>{exp.position || 'Chưa cập nhật'}</h4>
                                    <span style={{ fontSize: '13px', color: '#64748b' }}>{exp.startDate || ''} {exp.endDate ? `- ${exp.endDate}` : ''}</span>
                                </div>
                                <p style={{ fontStyle: 'italic', fontSize: '14px', color: '#475569', margin: '0 0 8px 0' }}>{exp.company || ''}</p>
                                <p style={{ fontSize: '13px', color: '#334155', whiteSpace: 'pre-wrap', margin: 0, lineHeight: 1.5 }}>{exp.description || ''}</p>
                            </div>
                        ))}
                    </div>
                )}

                {education.length > 0 && (
                    <div className="cv-section" style={{ marginBottom: '24px' }}>
                        <h3 className="cv-section-title" style={{ fontSize: '16px', color: tc, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '16px', textTransform: 'uppercase', fontWeight: 'bold' }}>Học vấn</h3>
                        {education.map((edu, idx) => (
                            <div key={idx} className="cv-item" style={{ marginBottom: '12px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                                    <h4 style={{ fontWeight: 'bold', fontSize: '15px', margin: 0 }}>{edu.school || 'Chưa cập nhật'}</h4>
                                    <span style={{ fontSize: '13px', color: '#64748b' }}>{edu.startDate || ''} {edu.endDate ? `- ${edu.endDate}` : ''}</span>
                                </div>
                                <p style={{ fontStyle: 'italic', fontSize: '14px', color: '#475569', margin: 0 }}>{edu.degree || ''} {edu.major ? `- ${edu.major}` : ''}</p>
                            </div>
                        ))}
                    </div>
                )}

                {skills.length > 0 && (
                    <div className="cv-section" style={{ marginBottom: '24px' }}>
                        <h3 className="cv-section-title" style={{ fontSize: '16px', color: tc, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '16px', textTransform: 'uppercase', fontWeight: 'bold' }}>Kỹ năng</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {skills.map((skill, idx) => (
                                <span key={idx} style={{ background: '#f1f5f9', padding: '6px 12px', borderRadius: '4px', fontSize: '13px', color: '#334155', border: '1px solid #e2e8f0' }}>
                                    {typeof skill === 'string' ? skill : (skill.name || 'Kỹ năng')}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div style={{ minHeight: '80vh', paddingBottom: '60px' }}>

            {/* ============================================================
          MODAL GỘP CHI TIẾT ỨNG VIÊN (TAB CV & PROFILE)
          ============================================================ */}
            {viewingProfileApp && !emailingApp && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                    <div style={{ width: '1000px', height: '90vh', background: '#f8fafc', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>

                        {/* Header */}
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                {viewingProfileApp.avatar_url ? (
                                    <img src={viewingProfileApp.avatar_url} alt="avatar" style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: '2px solid #e2e8f0' }} />
                                ) : (
                                    <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#1e3a8a', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold' }}>
                                        {viewingProfileApp.candidate_name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div>
                                    <h2 style={{ margin: 0, fontSize: '20px', color: '#0f172a', fontWeight: 800 }}>{viewingProfileApp.candidate_name}</h2>
                                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Ứng tuyển: <span style={{ color: '#2563eb', fontWeight: 600 }}>{viewingProfileApp.job_title}</span></div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                {viewType === 'cv' && (
                                    <button onClick={handlePrint} style={{ background: '#1e3a8a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Printer size={18} /> In / Lưu PDF
                                    </button>
                                )}
                                <button onClick={() => openEmailModal(viewingProfileApp)} style={{ background: '#2563eb', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Mail size={18} /> Phản hồi
                                </button>
                                <button onClick={() => setViewingProfileApp(null)} style={{ background: '#f1f5f9', border: 'none', cursor: 'pointer', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center' }}>
                                    <X size={20} color="#64748b" />
                                </button>
                            </div>
                        </div>

                        {/* Tabs Chuyển Đổi */}
                        <div style={{ background: 'white', padding: '0 32px', display: 'flex', gap: '32px', borderBottom: '1px solid #e2e8f0' }}>
                            <button onClick={() => setViewType('cv')} style={{ padding: '16px 0', fontSize: '15px', fontWeight: 700, border: 'none', background: 'none', cursor: 'pointer', color: viewType === 'cv' ? '#2563eb' : '#64748b', borderBottom: viewType === 'cv' ? '3px solid #2563eb' : '3px solid transparent' }}>
                                Bản CV Chi tiết
                            </button>
                            <button onClick={() => setViewType('profile')} style={{ padding: '16px 0', fontSize: '15px', fontWeight: 700, border: 'none', background: 'none', cursor: 'pointer', color: viewType === 'profile' ? '#2563eb' : '#64748b', borderBottom: viewType === 'profile' ? '3px solid #2563eb' : '3px solid transparent' }}>
                                Thông tin cá nhân
                            </button>
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '32px', display: 'flex', justifyContent: 'center' }}>
                            {viewType === 'profile' ? (
                                <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '32px' }}>
                                    <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
                                        <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', marginBottom: '20px' }}>Liên hệ & Cơ bản</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569' }}><Mail size={18} color="#94a3b8" /> {viewingProfileApp.candidate_email}</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569' }}><Phone size={18} color="#94a3b8" /> {viewingProfileApp.candidate_phone || 'Chưa cập nhật'}</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569' }}><MapPin size={18} color="#94a3b8" /> {viewingProfileApp.candidate_location || 'Chưa cập nhật'}</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569' }}><Briefcase size={18} color="#94a3b8" /> {viewingProfileApp.candidate_category || 'Chưa cập nhật'}</div>
                                        </div>
                                    </div>
                                    <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
                                        <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>Giới thiệu bản thân</h3>
                                        <p style={{ color: '#475569', lineHeight: 1.6, whiteSpace: 'pre-wrap', margin: 0 }}>{viewingProfileApp.cv_data?.summary || viewingProfileApp.candidate_description || "Ứng viên chưa cập nhật phần giới thiệu bản thân."}</p>
                                    </div>
                                </div>
                            ) : (
                                <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                                    {viewingProfileApp.cv_data?.extracted_text ? (
                                        <div style={{ width: '100%', maxWidth: '850px', height: '75vh', background: 'white', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                                            {viewingProfileApp.cv_data?.pdf_url ? (
                                                <iframe
                                                    src={viewingProfileApp.cv_data.pdf_url}
                                                    width="100%"
                                                    height="100%"
                                                    style={{ border: 'none' }}
                                                    title="CV PDF"
                                                />
                                            ) : (
                                                <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                                                    Phiên bản CV này chưa có file PDF gốc. (Vui lòng upload CV mới để xem tính năng này).
                                                    <div style={{ marginTop: '20px', textAlign: 'left', whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                                                        <h3 style={{ color: '#2563eb', fontSize: '16px' }}>Nội dung AI đã bóc tách:</h3>
                                                        {viewingProfileApp.cv_data?.extracted_text}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div
                                            id="printable-cv"
                                            style={{
                                                width: '794px',
                                                minHeight: '1123px',
                                                margin: '0 auto',
                                                backgroundColor: 'white',
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                textAlign: 'left'
                                            }}
                                        >
                                            {(() => {
                                                // 1. Lấy ID template chuẩn xác
                                                let templateId = viewingProfileApp.template_id || viewingProfileApp.cv_data?.template_id || 'modern';
                                                if (templateId === 'modern_it') templateId = 'modern'; // Đề phòng sai tên

                                                // 2. TẠO OBJECT ỨNG VIÊN GIẢ LÀM CURRENT_USER
                                                // (Tuyệt đối không truyền thẳng biến currentUser của file này, vì đó là thông tin của Nhà Tuyển Dụng)
                                                const candidateInfo = {
                                                    id: viewingProfileApp.candidate_id,
                                                    full_name: viewingProfileApp.candidate_name,
                                                    email: viewingProfileApp.candidate_email,
                                                    phone: viewingProfileApp.candidate_phone,
                                                    avatar_url: viewingProfileApp.avatar_url,
                                                    address: viewingProfileApp.candidate_location || '',
                                                };

                                                // 3. Gom chung Props như bên ProfileTab
                                                const props = {
                                                    data: viewingProfileApp.cv_data,
                                                    themeColor: viewingProfileApp.theme_color || viewingProfileApp.cv_data?.theme_color || '#2563eb',
                                                    currentUser: candidateInfo // <-- QUAN TRỌNG NHẤT: Bơm thông tin ứng viên vào đây
                                                };

                                                // 4. Render đúng Component
                                                switch (templateId) {
                                                    case 'modern': return <ModernITTemplate {...props} />;
                                                    case 'standard': return <StandardTemplate {...props} />;
                                                    case 'creative': return <CreativeTemplate {...props} />;
                                                    case 'solid': return <SolidTemplate {...props} />;
                                                    case 'minimal': return <MinimalTemplate {...props} />;
                                                    case 'elegant': return <ElegantTemplate {...props} />;
                                                    default: return <ModernITTemplate {...props} />;
                                                }
                                            })()}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL GỬI EMAIL */}
            {emailingApp && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                    <div className="fade-in-up" style={{ width: '1000px', height: '85vh', background: 'white', borderRadius: '24px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
                        <div style={{ padding: '24px 32px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>Xử lý hồ sơ & Gửi Email</h2>
                                    <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '14px' }}>Ứng viên: <strong style={{ color: '#0f172a' }}>{emailingApp.candidate_name}</strong> • {emailingApp.candidate_email}</p>
                                </div>
                            </div>
                            <button onClick={() => setEmailingApp(null)} style={{ background: 'white', border: '1px solid #e2e8f0', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b' }}><X size={20} /></button>
                        </div>

                        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                            <div style={{ width: '350px', background: '#f8fafc', borderRight: '1px solid #e2e8f0', padding: '24px', overflowY: 'auto' }}>
                                <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Chọn Mẫu Quyết Định</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {Object.entries(EMAIL_TEMPLATES).map(([key, template]) => (
                                        <label key={key} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px', background: selectedTemplate === key ? 'white' : 'transparent', border: selectedTemplate === key ? '2px solid #2563eb' : '1px solid #cbd5e1', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', boxShadow: selectedTemplate === key ? '0 4px 6px -1px rgba(37,99,235,0.1)' : 'none' }}>
                                            <input type="radio" name="emailTemplate" value={key} checked={selectedTemplate === key} onChange={handleTemplateChange} style={{ marginTop: '4px', accentColor: '#2563eb', width: '16px', height: '16px' }} />
                                            <div>
                                                <div style={{ fontWeight: 700, color: selectedTemplate === key ? '#1e3a8a' : '#334155', fontSize: '14px', marginBottom: '4px' }}>{template.name}</div>
                                                <div style={{ fontSize: '12px', color: '#64748b' }}>Trạng thái: {template.targetStatus.toUpperCase()}</div>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div style={{ flex: 1, padding: '32px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>Tiêu đề Email (Subject)</label>
                                    <input type="text" value={emailData.subject} onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '15px', fontWeight: 600, color: '#0f172a', background: '#f8fafc' }} />
                                </div>

                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>Nội dung Email (Message)</label>
                                    <textarea value={emailData.message} onChange={(e) => setEmailData({ ...emailData, message: e.target.value })} style={{ flex: 1, width: '100%', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '15px', color: '#334155', lineHeight: 1.6, resize: 'none' }}></textarea>
                                    <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}><Sparkles size={12} style={{ display: 'inline' }} /> Mẹo: Bạn có thể chỉnh sửa lại nội dung cho phù hợp trước khi gửi.</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ padding: '20px 32px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: '16px', background: 'white' }}>
                            <button onClick={() => setEmailingApp(null)} style={{ padding: '12px 24px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '10px', fontWeight: 600, color: '#475569', cursor: 'pointer' }}>Hủy bỏ</button>
                            <button onClick={handleSendEmail} disabled={isSendingEmail} style={{ padding: '12px 32px', background: EMAIL_TEMPLATES[selectedTemplate].btnColor, border: 'none', borderRadius: '10px', fontWeight: 700, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', opacity: isSendingEmail ? 0.7 : 1, boxShadow: `0 4px 10px ${EMAIL_TEMPLATES[selectedTemplate].btnColor}40` }}>
                                <Send size={18} /> {isSendingEmail ? 'Đang gửi...' : EMAIL_TEMPLATES[selectedTemplate].btnText}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL AI GIẢI THÍCH ĐIỂM SỐ */}
            {explainingApp && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.7)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                    <div style={{ width: '550px', background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
                        <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Sparkles size={20} color="#1e3a8a" />
                                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800 }}>AI Đánh giá chi tiết</h3>
                            </div>
                            <button onClick={() => setExplainingApp(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <div style={{ padding: '24px', maxHeight: '70vh', overflowY: 'auto' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', padding: '12px 16px', background: '#f8fafc', borderRadius: '10px', borderLeft: `4px solid ${getScoreColor(explainingApp.match_score)}` }}>
                                <div>
                                    <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '4px' }}>Ứng viên</div>
                                    <div style={{ fontWeight: 700, color: '#0f172a' }}>{explainingApp.candidate_name}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '4px' }}>Ngưỡng xét duyệt: {passingThreshold}%</div>
                                    <div style={{ fontSize: '20px', color: getScoreColor(explainingApp.match_score), fontWeight: 800 }}>
                                        Điểm: {explainingApp.match_score}%
                                    </div>
                                </div>
                            </div>

                            {isExplaining ? (
                                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                                    <div style={{ border: '3px solid #f1f5f9', borderTop: '3px solid #1e3a8a', borderRadius: '50%', width: '36px', height: '36px', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }}></div>
                                    <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>AI đang đối chiếu dữ liệu với ngưỡng {passingThreshold}%...</p>
                                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                                </div>
                            ) : (
                                <div style={{ fontSize: '14.5px', lineHeight: 1.6, color: '#334155', whiteSpace: 'pre-wrap' }}>
                                    {explanation}
                                </div>
                            )}
                        </div>
                        <div style={{ padding: '16px', textAlign: 'right', background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                            <button onClick={() => setExplainingApp(null)} style={{ padding: '8px 24px', background: '#1e3a8a', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Đóng</button>
                        </div>
                    </div>
                </div>
            )}

            {/* HEADER */}
            <header className="page-header">
                <div>
                    <h1 className="page-title">Xếp hạng Ứng viên (AI Ranking)</h1>
                    <p className="page-subtitle">Danh sách ứng viên được chấm điểm tự động dựa trên mức độ phù hợp với Job Description.</p>
                </div>
            </header>

            {/* TABS */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px' }}>
                <button onClick={() => setSelectedStatus('all')} style={{ padding: '10px 20px', borderRadius: '20px', border: 'none', fontWeight: 600, cursor: 'pointer', background: selectedStatus === 'all' ? '#1e3a8a' : '#f1f5f9', color: selectedStatus === 'all' ? 'white' : '#475569', transition: 'all 0.2s' }}>
                    Tất cả hồ sơ
                </button>
                <button onClick={() => setSelectedStatus('pending')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 20px', borderRadius: '20px', border: 'none', fontWeight: 600, cursor: 'pointer', background: selectedStatus === 'pending' ? '#d97706' : '#f1f5f9', color: selectedStatus === 'pending' ? 'white' : '#475569', transition: 'all 0.2s' }}>
                    <Clock size={16} /> Chờ duyệt (Mới)
                </button>
                <button onClick={() => setSelectedStatus('approved')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 20px', borderRadius: '20px', border: 'none', fontWeight: 600, cursor: 'pointer', background: selectedStatus === 'approved' ? '#059669' : '#f1f5f9', color: selectedStatus === 'approved' ? 'white' : '#475569', transition: 'all 0.2s' }}>
                    <CheckCircle2 size={16} /> Đã phê duyệt
                </button>
                <button onClick={() => setSelectedStatus('rejected')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 20px', borderRadius: '20px', border: 'none', fontWeight: 600, cursor: 'pointer', background: selectedStatus === 'rejected' ? '#dc2626' : '#f1f5f9', color: selectedStatus === 'rejected' ? 'white' : '#475569', transition: 'all 0.2s' }}>
                    <XCircle size={16} /> Đã từ chối
                </button>
            </div>

            {/* FILTER & THRESHOLD SLIDER */}
            <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, display: 'flex', gap: '16px', minWidth: '300px' }}>
                    <select className="filter-select" style={{ flex: 1, minWidth: '200px' }} value={selectedJobTitle} onChange={(e) => setSelectedJobTitle(e.target.value)}>
                        <option value="all">Tất cả tin tuyển dụng</option>
                        {jobs.map(job => (<option key={job.id} value={job.title}>{job.title}</option>))}
                    </select>
                    <div className="filter-search" style={{ flex: 2 }}>
                        <Search size={18} color="#94a3b8" />
                        <input type="text" placeholder="Tìm kiếm theo tên, email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent' }} />
                    </div>
                </div>

                <div style={{ minWidth: '300px', paddingLeft: '20px', borderLeft: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: '#475569' }}>
                            <SlidersHorizontal size={14} /> Ngưỡng Đạt (Passing Score)
                        </div>
                        <div style={{ background: '#e0e7ff', color: '#3730a3', padding: '2px 8px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold' }}>
                            {passingThreshold}%
                        </div>
                    </div>
                    <input type="range" min="10" max="100" step="5" value={passingThreshold} onChange={(e) => setPassingThreshold(parseInt(e.target.value))} style={{ width: '100%', cursor: 'pointer', accentColor: '#1e3a8a', marginBottom: '12px' }} />

                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748b', cursor: 'pointer', width: 'fit-content' }}>
                        <input
                            type="checkbox"
                            checked={hideFailed}
                            onChange={(e) => setHideFailed(e.target.checked)}
                            disabled={selectedStatus === 'approved' || selectedStatus === 'rejected'}
                            style={{ accentColor: '#1e3a8a', width: '16px', height: '16px', cursor: (selectedStatus === 'approved' || selectedStatus === 'rejected') ? 'not-allowed' : 'pointer' }}
                        />
                        <span style={{ fontWeight: hideFailed ? 600 : 400, color: hideFailed ? '#0f172a' : '#64748b' }}>
                            <EyeOff size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                            Tự động ẩn ứng viên Loại (Dưới điểm / Đã từ chối)
                        </span>
                    </label>
                </div>
            </div>

            {/* TABLE */}
            <section className="table-section" style={{ marginTop: '24px' }}>
                <div className="table-container">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>Ứng viên</th>
                                <th>Vị trí ứng tuyển</th>
                                <th>Phân tích AI</th>
                                <th>Trạng thái Hồ sơ</th>
                                <th style={{ textAlign: 'right' }}>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayedApplications.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                                        {hideFailed && (selectedStatus === 'all' || selectedStatus === 'pending')
                                            ? `Không có ứng viên nào đạt ngưỡng ${passingThreshold}%. (Tắt "Tự động ẩn" để xem toàn bộ)`
                                            : `Không có ứng viên nào trong mục này.`}
                                    </td>
                                </tr>
                            ) : (
                                displayedApplications.map((app) => {
                                    const isPassed = app.match_score >= passingThreshold;

                                    return (
                                        <tr key={app.id}>
                                            <td>
                                                <div className="td-flex">
                                                    {app.avatar_url ? (
                                                        <img src={app.avatar_url} alt="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                                                    ) : (
                                                        <div className="avatar-circle-light">
                                                            {app.candidate_name.charAt(0).toUpperCase()}
                                                        </div>
                                                    )}
                                                    <div>
                                                        <div className="td-job-title">{app.candidate_name}</div>
                                                        <div className="td-job-location">{app.candidate_email} • {app.candidate_phone}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span style={{ fontWeight: 600, color: '#0f172a' }}>{app.job_title}</span><br />
                                                <span className="td-job-location">Nộp: {formatDate(app.applied_at)}</span>
                                            </td>
                                            <td>
                                                <div className="light-progress-container" style={{ background: getScoreBg(app.match_score), display: 'flex', alignItems: 'center', marginBottom: '6px' }}>
                                                    <div className="light-progress-track" style={{ flex: 1 }}>
                                                        <div className="light-progress-fill" style={{ width: `${app.match_score || 0}%`, background: getScoreColor(app.match_score) }}></div>
                                                    </div>
                                                    <span className="light-progress-text" style={{ color: getScoreColor(app.match_score), fontWeight: 'bold', marginLeft: '8px' }}>{app.match_score || 0}%</span>
                                                    <button
                                                        onClick={() => handleExplainScore(app)}
                                                        style={{ marginLeft: '8px', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0 }}
                                                    >
                                                        <BrainCircuit size={16} color={getScoreColor(app.match_score)} />
                                                    </button>
                                                </div>
                                                <span style={{ fontSize: '12px', fontWeight: 600, color: isPassed ? '#059669' : '#dc2626' }}>
                                                    {isPassed ? 'AI Đề xuất: Phù hợp' : 'AI Đề xuất: Loại'}
                                                </span>
                                            </td>

                                            <td>
                                                {app.status === 'approved' ? (
                                                    <span className="status-badge active" style={{ background: '#ecfdf5', color: '#059669', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                        <CheckCircle2 size={14} /> Đã phê duyệt
                                                    </span>
                                                ) : app.status === 'rejected' ? (
                                                    <span className="status-badge active" style={{ background: '#fef2f2', color: '#dc2626', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                        <XCircle size={14} /> Đã từ chối
                                                    </span>
                                                ) : (
                                                    <span className="status-badge active" style={{ background: '#fffbeb', color: '#d97706', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                        <Clock size={14} /> Chờ duyệt
                                                    </span>
                                                )}
                                            </td>

                                            <td>
                                                <div className="action-btns" style={{ justifyContent: 'flex-end', display: 'flex', gap: '8px' }}>
                                                    {/* 1. Nút Xem chi tiết CV */}
                                                    <button
                                                        className="action-btn view"
                                                        title="Xem chi tiết CV"
                                                        onClick={() => handleOpenView(app, 'cv')}
                                                        style={{ background: '#eff6ff', color: '#2563eb', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                    >
                                                        <FileText size={16} />
                                                    </button>

                                                    {/* 2. Nút Xem Profile Ứng viên */}
                                                    <button
                                                        className="action-btn view"
                                                        title="Thông tin tổng quan"
                                                        onClick={() => handleOpenView(app, 'profile')}
                                                        style={{ background: '#fef3c7', color: '#d97706', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                    >
                                                        <User size={16} />
                                                    </button>

                                                    {/* 3. Nút Gửi Email */}
                                                    <button
                                                        className="action-btn view"
                                                        title="Gửi Email Phản Hồi"
                                                        onClick={() => openEmailModal(app)}
                                                        style={{ background: '#f3e8ff', color: '#9333ea', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                    >
                                                        <Mail size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default RecruiterCandidatesTab;