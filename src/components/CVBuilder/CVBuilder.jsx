// src/components/CVBuilder/CVBuilder.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { 
    Sparkles, Download, LayoutTemplate, Palette, ChevronDown, ChevronUp, 
    Plus, Trash2, Edit2, Laptop, FileText, Paintbrush, 
    HardHat, Leaf, Briefcase, Save, FolderOpen, Bot, Send, X 
} from 'lucide-react';
import './CVBuilder.css';
import { ModernITTemplate, StandardTemplate, CreativeTemplate, SolidTemplate, MinimalTemplate, ElegantTemplate } from './templates/CVTemplates';

const TEMPLATE_LIST = [
    { id: 'modern', name: 'Modern Tech', desc: 'Thiết kế hiện đại, làm nổi bật công nghệ và dự án.', tag: 'CNTT, Phần mềm', icon: Laptop },
    { id: 'standard', name: 'Standard ATS', desc: 'Chuẩn mực, dễ đọc, tương thích 100% với hệ thống ATS.', tag: 'Kế toán, Ngân hàng', icon: FileText },
    { id: 'creative', name: 'Creative Studio', desc: 'Phá cách, màu sắc nổi bật, bố cục bất đối xứng.', tag: 'Marketing, Design', icon: Paintbrush },
    { id: 'solid', name: 'Solid Structure', desc: 'Bố cục khối hộp mạnh mẽ, thể hiện sự chắc chắn.', tag: 'Xây dựng, Kỹ thuật', icon: HardHat },
    { id: 'elegant', name: 'Elegant Serif', desc: 'Thanh lịch, sử dụng font có chân tạo sự trang trọng.', tag: 'Sư phạm, Luật', icon: Briefcase },
    { id: 'minimal', name: 'Compact Minimal', desc: 'Tối giản, gọn gàng, phù hợp nhiều ngành nghề chung.', tag: 'Thủy sản, Nông nghiệp', icon: Leaf }
];

const DEFAULT_CV_DATA = (user) => ({
    personal: { fullName: user?.full_name || 'Nguyễn Văn A', jobTitle: 'Senior React Developer', email: user?.email || 'nguyenvana@email.com', phone: '0901234567', address: 'TP. Hồ Chí Minh', links: 'linkedin.com/in/nguyenvana' },
    summary: 'Lập trình viên Frontend với 3+ năm kinh nghiệm xây dựng các ứng dụng web hiệu suất cao. Đam mê tối ưu hóa UI/UX và có kỹ năng giải quyết vấn đề tốt.',
    experience: [ { id: 1, company: 'TechCorp Vietnam', role: 'Frontend Developer', startDate: '01/2023', endDate: 'Hiện tại', description: '- Xây dựng hệ thống bằng ReactJS.\n- Giảm 30% thời gian tải trang.\n- Làm việc chặt chẽ với team Design.' } ],
    education: [ { id: 1, school: 'Đại học Duy Tân', degree: 'Cử nhân Kỹ Thuật Phần Mềm', startDate: '2019', endDate: '2023', gpa: '3.68/4.0' } ],
    skills: 'ReactJS, TypeScript, Tailwind CSS, NodeJS, Git'
});

const CVBuilder = ({ currentUser }) => {
    const [themeColor, setThemeColor] = useState('#2563eb'); 
    const [activeSection, setActiveSection] = useState('personal'); 
    const [isSaving, setIsSaving] = useState(false);
    const [showTemplateModal, setShowTemplateModal] = useState(false);
    const [currentTemplate, setCurrentTemplate] = useState('modern');

    const [cvData, setCvData] = useState(DEFAULT_CV_DATA(currentUser));
    const [savedCVs, setSavedCVs] = useState([]);
    const [currentCvId, setCurrentCvId] = useState(""); 

    // --- STATE CHO TRỢ LÝ AI ---
    const [isAiChatOpen, setIsAiChatOpen] = useState(false);
    const [chatMessages, setChatMessages] = useState([
        { sender: 'ai', text: `Chào ${currentUser?.full_name || 'bạn'}! Mình là trợ lý AI của CareCV. Hãy cho mình biết bạn muốn cải thiện phần nào trong CV nhé!` }
    ]);
    const [chatInput, setChatInput] = useState('');
    const [isAiThinking, setIsAiThinking] = useState(false);
    
    // ĐÃ SỬA: Thay vì dùng chatEndRef, ta trỏ thẳng vào cái khung scroll
    const chatContainerRef = useRef(null);

    useEffect(() => {
        if (currentUser?.id) {
            fetchSavedCVs();
        }
    }, [currentUser]);

    const fetchSavedCVs = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/cv/list/${currentUser.id}`);
            setSavedCVs(res.data);
        } catch (error) {
            console.error("Lỗi lấy danh sách CV:", error);
        }
    };

    useEffect(() => {
        const editId = localStorage.getItem('edit_cv_id');
        if (editId && savedCVs.length > 0) {
            handleLoadCV(editId);
            localStorage.removeItem('edit_cv_id'); 
        }
    }, [savedCVs]);

    // ĐÃ SỬA: Chỉ cuộn cục bộ trong hộp thoại, tuyệt đối không làm giật màn hình ngoài
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [chatMessages, isAiChatOpen]);

    const handleLoadCV = (cvId) => {
        if (!cvId) {
            setCurrentCvId("");
            setCvData(DEFAULT_CV_DATA(currentUser));
            return;
        }
        const cv = savedCVs.find(c => c.id === Number(cvId));
        if (cv) {
            setCurrentCvId(cv.id);
            setCvData(cv.cv_data);
            setThemeColor(cv.theme_color);
            setCurrentTemplate(cv.template_id);
        }
    };

    const handleSaveCVToDB = async () => {
        if (!currentUser) return alert("Không tìm thấy thông tin user!");
        setIsSaving(true);
        try {
            const templateName = TEMPLATE_LIST.find(t => t.id === currentTemplate)?.name || 'Modern Tech';
            const payload = {
                cv_id: currentCvId || null,
                user_id: currentUser.id,
                cv_name: `CV ${templateName} - ${cvData.personal.jobTitle}`,
                template_id: currentTemplate,
                theme_color: themeColor,
                cv_data: cvData
            };
            const res = await axios.post('http://127.0.0.1:8000/api/cv/save', payload);
            if (!currentCvId) setCurrentCvId(res.data.cv_id); 
            fetchSavedCVs(); 
            alert(res.data.message);
        } catch (error) {
            console.error("Lỗi lưu CV:", error);
            alert("Lưu CV thất bại. Vui lòng thử lại!");
        } finally {
            setIsSaving(false);
        }
    };

    const handleSendAiMessage = async () => {
        if (!chatInput.trim()) return;

        const userMsg = chatInput;
        setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
        setChatInput('');
        setIsAiThinking(true);

        try {
            const payload = {
                user_message: userMsg,
                current_cv_data: cvData,
                user_profile: currentUser || {}
            };

            const res = await axios.post('http://127.0.0.1:8000/api/ai/chat-cv', payload);
            const { ai_reply, updated_cv_data } = res.data.data;

            setChatMessages(prev => [...prev, { sender: 'ai', text: ai_reply }]);

            if (updated_cv_data && Object.keys(updated_cv_data).length > 0) {
                setCvData(prevData => ({
                    ...prevData,
                    ...updated_cv_data,
                    personal: updated_cv_data.personal ? { ...prevData.personal, ...updated_cv_data.personal } : prevData.personal
                }));
            }
        } catch (error) {
            console.error("Lỗi gọi AI:", error);
            setChatMessages(prev => [...prev, { sender: 'ai', text: "Xin lỗi, trợ lý AI đang bận một chút. Bạn thử lại nhé!" }]);
        } finally {
            setIsAiThinking(false);
        }
    };

    const handlePersonalChange = (e) => setCvData(prev => ({ ...prev, personal: { ...prev.personal, [e.target.name]: e.target.value } }));
    const addExperience = () => setCvData(prev => ({ ...prev, experience: [...prev.experience, { id: Date.now(), company: '', role: '', startDate: '', endDate: '', description: '' }] }));
    const updateExperience = (id, field, value) => setCvData(prev => ({ ...prev, experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp) }));
    const removeExperience = (id) => setCvData(prev => ({ ...prev, experience: prev.experience.filter(exp => exp.id !== id) }));
    const addEducation = () => setCvData(prev => ({ ...prev, education: [...prev.education, { id: Date.now(), school: '', degree: '', startDate: '', endDate: '', gpa: '' }] }));
    const updateEducation = (id, field, value) => setCvData(prev => ({ ...prev, education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu) }));
    const removeEducation = (id) => setCvData(prev => ({ ...prev, education: prev.education.filter(edu => edu.id !== id) }));

    const handleDownloadPDF = () => {
        alert("Lưu ý: Bật tùy chọn 'Background graphics' (Đồ họa nền) khi in PDF nhé!");
        window.print();
    };

    const renderActiveTemplate = () => {
        const props = { data: cvData, themeColor: themeColor, currentUser: currentUser };
        switch (currentTemplate) {
            case 'modern': return <ModernITTemplate {...props} />;
            case 'standard': return <StandardTemplate {...props} />;
            case 'creative': return <CreativeTemplate {...props} />;
            case 'solid': return <SolidTemplate {...props} />;
            case 'elegant': return <ElegantTemplate {...props} />;
            case 'minimal': return <MinimalTemplate {...props} />;
            default: return <ModernITTemplate {...props} />;
        }
    };

    return (
        <div className="cv-builder-container fade-in-up" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            {/* Modal Chọn Mẫu */}
            {showTemplateModal && (
                <div className="template-modal-overlay">
                    <div className="template-modal-card fade-in-up">
                        <div className="template-modal-header">
                            <h2 className="template-modal-title"><LayoutTemplate size={28} color="#2563eb" /> Thư viện Mẫu CV</h2>
                            <button className="btn-close-modal" onClick={() => setShowTemplateModal(false)}>X</button>
                        </div>
                        <div className="template-grid">
                            {TEMPLATE_LIST.map(temp => {
                                const IconComp = temp.icon;
                                return (
                                    <div key={temp.id} className={`template-card ${currentTemplate === temp.id ? 'selected' : ''}`} onClick={() => { setCurrentTemplate(temp.id); setShowTemplateModal(false); }}>
                                        <div className="template-icon-box"><IconComp size={32} /></div>
                                        <h3 className="template-name">{temp.name}</h3><p className="template-desc">{temp.desc}</p><span className="template-tag">{temp.tag}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Thanh Toolbar */}
            <div className="cv-toolbar" style={{ flexShrink: 0 }}>
                <div className="toolbar-left" style={{ display: 'flex', alignItems: 'center' }}>
                    <h2 className="toolbar-title"><Edit2 size={20} /> Chỉnh sửa CV</h2>
                    <div style={{ display: 'flex', alignItems: 'center', marginLeft: '24px', background: '#f1f5f9', padding: '4px 12px', borderRadius: '8px' }}>
                        <FolderOpen size={16} color="#64748b" style={{ marginRight: '8px' }}/>
                        <select 
                            style={{ background: 'transparent', border: 'none', outline: 'none', color: '#0f172a', fontWeight: '600', cursor: 'pointer' }}
                            value={currentCvId}
                            onChange={(e) => handleLoadCV(e.target.value)}
                        >
                            <option value="">+ Tạo CV Mới Tinh</option>
                            {savedCVs.map(cv => (
                                <option key={cv.id} value={cv.id}>{cv.cv_name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="toolbar-right">
                    <div className="color-picker-group">
                        <Palette size={18} color="#64748b" />
                        {['#2563eb', '#0d9488', '#8b5cf6', '#ea4335', '#1e293b', '#d97706'].map(color => (
                            <button key={color} className={`color-dot ${themeColor === color ? 'active' : ''}`} style={{ backgroundColor: color }} onClick={() => setThemeColor(color)} />
                        ))}
                    </div>
                    <button className="btn-tool" onClick={() => setShowTemplateModal(true)}><LayoutTemplate size={18} /> Đổi mẫu CV</button>
                    <button className="btn-tool" style={{ background: '#dcfce7', color: '#16a34a', border: '1px solid #bbf7d0' }} onClick={handleSaveCVToDB} disabled={isSaving}>
                        {isSaving ? "Đang lưu..." : <><Save size={18} /> Lưu CV</>}
                    </button>
                    <button className="btn-primary-auth" style={{ width: 'auto', padding: '8px 20px', borderRadius: '8px' }} onClick={handleDownloadPDF}>
                        <Download size={16} /> Tải PDF
                    </button>
                </div>
            </div>

            {/* VÙNG LÀM VIỆC CHÍNH */}
            <div className="cv-workspace" style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                
                {/* CỘT TRÁI: DỮ LIỆU & AI CHAT */}
                <div className="cv-editor-panel hide-on-print" style={{ width: '420px', overflowY: 'auto', display: 'flex', flexDirection: 'column', flexShrink: 0, paddingRight: '12px' }}>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', padding: '0 4px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#0f172a', margin: 0, textTransform: 'uppercase' }}>Dữ liệu CV</h3>
                        <button 
                            onClick={() => setIsAiChatOpen(!isAiChatOpen)}
                            style={{ backgroundColor: isAiChatOpen ? '#ef4444' : '#8b5cf6', color: 'white', border: 'none', borderRadius: '6px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)', fontSize: '13px', fontWeight: 'bold', transition: 'all 0.2s' }}
                        >
                            {isAiChatOpen ? <><X size={16} /> Đóng AI</> : <><Sparkles size={16} /> AI Generative</>}
                        </button>
                    </div>

                    {/* KHỐI AI CHAT NẰM ĐÈ NGAY TRÊN FORM */}
                    {isAiChatOpen && (
                        <div style={{ marginBottom: '20px', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '450px', flexShrink: 0, boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                            <div style={{ backgroundColor: '#8b5cf6', padding: '12px 16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Bot size={20} />
                                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>Trợ lý AI CareCV</span>
                            </div>

                            {/* ĐÃ SỬA: Đưa ref vào vùng cuộn này để chỉ cuộn cục bộ */}
                            <div ref={chatContainerRef} style={{ flex: 1, padding: '16px', overflowY: 'auto', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '12px', scrollBehavior: 'smooth' }}>
                                {chatMessages.map((msg, idx) => (
                                    <div key={idx} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                                        <div style={{ backgroundColor: msg.sender === 'user' ? '#2563eb' : 'white', color: msg.sender === 'user' ? 'white' : '#334155', padding: '10px 14px', borderRadius: msg.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', fontSize: '13px', lineHeight: 1.5, boxShadow: '0 2px 5px rgba(0,0,0,0.05)', border: msg.sender === 'ai' ? '1px solid #e2e8f0' : 'none', whiteSpace: 'pre-wrap' }}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                                {isAiThinking && (
                                    <div style={{ alignSelf: 'flex-start', backgroundColor: 'white', padding: '10px 14px', borderRadius: '16px 16px 16px 4px', fontSize: '13px', border: '1px solid #e2e8f0' }}>Đang phân tích & sửa CV...</div>
                                )}
                            </div>

                            <div style={{ padding: '12px', backgroundColor: 'white', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '8px' }}>
                                <input 
                                    type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendAiMessage()}
                                    placeholder="Yêu cầu AI sửa CV..."
                                    style={{ flex: 1, padding: '10px', border: '1px solid #cbd5e1', borderRadius: '6px', outline: 'none', fontSize: '13px' }}
                                />
                                <button 
                                    onClick={handleSendAiMessage} disabled={isAiThinking || !chatInput.trim()}
                                    style={{ backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '6px', padding: '0 12px', cursor: 'pointer', opacity: isAiThinking ? 0.6 : 1 }}
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* CÁC FORM NHẬP LIỆU */}
                    <div className={`accordion-section ${activeSection === 'personal' ? 'active' : ''}`}>
                        <div className="accordion-header" onClick={() => setActiveSection(activeSection === 'personal' ? '' : 'personal')}><h3 className="accordion-title">Thông tin cá nhân</h3>{activeSection === 'personal' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</div>
                        {activeSection === 'personal' && (
                            <div className="accordion-body">
                                <div className="form-row"><div className="form-group"><label>Họ và tên</label><input type="text" name="fullName" value={cvData.personal.fullName} onChange={handlePersonalChange} /></div><div className="form-group"><label>Vị trí</label><input type="text" name="jobTitle" value={cvData.personal.jobTitle} onChange={handlePersonalChange} /></div></div>
                                <div className="form-row"><div className="form-group"><label>Email</label><input type="email" name="email" value={cvData.personal.email} onChange={handlePersonalChange} /></div><div className="form-group"><label>Số điện thoại</label><input type="text" name="phone" value={cvData.personal.phone} onChange={handlePersonalChange} /></div></div>
                                <div className="form-group"><label>Địa chỉ</label><input type="text" name="address" value={cvData.personal.address} onChange={handlePersonalChange} /></div>
                                <div className="form-group"><label>Liên kết</label><input type="text" name="links" value={cvData.personal.links} onChange={handlePersonalChange} /></div>
                            </div>
                        )}
                    </div>
                    <div className={`accordion-section ${activeSection === 'summary' ? 'active' : ''}`}>
                        <div className="accordion-header" onClick={() => setActiveSection(activeSection === 'summary' ? '' : 'summary')}><h3 className="accordion-title">Tóm tắt mục tiêu</h3>{activeSection === 'summary' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</div>
                        {activeSection === 'summary' && (
                            <div className="accordion-body">
                                <textarea rows="5" className="textarea-full" value={cvData.summary} onChange={(e) => setCvData({...cvData, summary: e.target.value})} placeholder="Giới thiệu ngắn gọn..." />
                            </div>
                        )}
                    </div>
                    <div className={`accordion-section ${activeSection === 'experience' ? 'active' : ''}`}>
                        <div className="accordion-header" onClick={() => setActiveSection(activeSection === 'experience' ? '' : 'experience')}><h3 className="accordion-title">Kinh nghiệm làm việc</h3>{activeSection === 'experience' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</div>
                        {activeSection === 'experience' && (
                            <div className="accordion-body">
                                {cvData.experience.map((exp, index) => (
                                    <div key={exp.id} className="item-block">
                                        <div className="item-block-header"><h4>Kinh nghiệm {index + 1}</h4><button className="btn-delete" onClick={() => removeExperience(exp.id)}><Trash2 size={16}/></button></div>
                                        <div className="form-row"><div className="form-group"><label>Công ty</label><input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} /></div><div className="form-group"><label>Vị trí</label><input type="text" value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} /></div></div>
                                        <div className="form-row"><div className="form-group"><label>Bắt đầu</label><input type="text" value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} /></div><div className="form-group"><label>Kết thúc</label><input type="text" value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} /></div></div>
                                        <div className="form-group"><label>Mô tả</label><textarea rows="4" value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} /></div>
                                    </div>
                                ))}
                                <button className="btn-add-item" onClick={addExperience}><Plus size={16}/> Thêm kinh nghiệm</button>
                            </div>
                        )}
                    </div>
                    <div className={`accordion-section ${activeSection === 'education' ? 'active' : ''}`}>
                        <div className="accordion-header" onClick={() => setActiveSection(activeSection === 'education' ? '' : 'education')}><h3 className="accordion-title">Học vấn</h3>{activeSection === 'education' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</div>
                        {activeSection === 'education' && (
                            <div className="accordion-body">
                                {cvData.education.map((edu, index) => (
                                    <div key={edu.id} className="item-block">
                                        <div className="item-block-header"><h4>Học vấn {index + 1}</h4><button className="btn-delete" onClick={() => removeEducation(edu.id)}><Trash2 size={16}/></button></div>
                                        <div className="form-group"><label>Trường</label><input type="text" value={edu.school} onChange={(e) => updateEducation(edu.id, 'school', e.target.value)} /></div>
                                        <div className="form-group"><label>Bằng cấp</label><input type="text" value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} /></div>
                                        <div className="form-row"><div className="form-group"><label>Bắt đầu</label><input type="text" value={edu.startDate} onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)} /></div><div className="form-group"><label>Kết thúc</label><input type="text" value={edu.endDate} onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)} /></div></div>
                                    </div>
                                ))}
                                <button className="btn-add-item" onClick={addEducation}><Plus size={16}/> Thêm học vấn</button>
                            </div>
                        )}
                    </div>
                    <div className={`accordion-section ${activeSection === 'skills' ? 'active' : ''}`}>
                        <div className="accordion-header" onClick={() => setActiveSection(activeSection === 'skills' ? '' : 'skills')}><h3 className="accordion-title">Kỹ năng</h3>{activeSection === 'skills' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</div>
                        {activeSection === 'skills' && (
                            <div className="accordion-body"><textarea rows="3" className="textarea-full" value={cvData.skills} onChange={(e) => setCvData({...cvData, skills: e.target.value})} placeholder="ReactJS, Python..." /></div>
                        )}
                    </div>
                </div>

                {/* CỘT PHẢI: BẢN XEM TRƯỚC CV */}
                <div className="cv-preview-panel" style={{ flex: 1, backgroundColor: '#cbd5e1', overflow: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '32px 16px' }}>
                    <div id="cv-print-area" style={{ width: '794px', minWidth: '794px', minHeight: '1123px', backgroundColor: 'white', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', flexShrink: 0 }}>
                        {renderActiveTemplate()}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CVBuilder;