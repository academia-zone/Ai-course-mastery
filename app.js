// ==========================================
// AI Web Design Mastery - Logic & Interactivity
// ==========================================

const translations = {
    "en": {
        "page_title": "AI Web Design Mastery - Special for Women",
        "page_about_title": "About AI Web Design Mastery",
        "page_admission_title": "Admission Board | AI Web Design Mastery",
        "logo_text": "AI Web Mastery",
        "nav_home": "Home",
        "nav_about": "About",
        "nav_apply": "Admission Board",
        "hero_badge": "✨ Exclusively Designed for Women",
        "hero_title": "AI Web Design Mastery",
        "hero_subtitle": "Empowering Women in Tech",
        "hero_tagline": "Learn to build beautiful, functional AI-powered websites. Complete journey from beginner to live deployment.",
        "hero_btn": "Go to Admission Board",
        
        "badge_specially": "ESPECIALLY FOR FEMALES",
        "about_tagline": "Perfect for women who want to learn, grow, and earn from home",
        "header_learn": "📚 What You Will Learn",
        "learn_pt1": "Web design basics",
        "learn_pt2": "UI & layout understanding",
        "learn_pt3": "Beginner-friendly tools",
        "learn_pt4": "Creating simple websites",
        "learn_pt5": "Step-by-step guidance",
        "header_why": "✨ Why Join This Course",
        "join_pt1": "Learn from home",
        "join_pt2": "Build a valuable skill",
        "join_pt3": "Beginner-friendly training",
        "join_pt4": "Learn AI tools",
        "join_pt5": "Supportive female environment",
        "float_fee": "Fee: Rs.3000",
        "float_zoom": "Zoom Live Classes",
        "class_info": "🎥 Live Classes via Zoom",
        "extra_note": "📢 Advanced Course available after completion",
        "btn_go_admission": "Take me to the Admission Board",

        "admission_board_title": "Admission Board",
        "admission_board_desc": "Secure your spot in the AI Web Design Mastery course. Please complete all fields and select your payment method.",
        "fs_personal": "Personal Information",
        "fs_course": "Course Details",
        "fs_payment": "Payment Details",
        "lbl_name": "Full Name *",
        "lbl_father_name": "Father's Name *",
        "lbl_gender": "Gender *",
        "opt_gender_select": "Select Gender",
        "opt_female": "Female",
        "opt_male": "Male",
        "lbl_phone": "Phone Number (WhatsApp) *",
        "lbl_email": "Email (Optional)",
        "lbl_course": "Selected Course *",
        "opt_course_1": "AI Web Design Mastery",
        "lbl_fee_amount": "Course Fee *",
        "lbl_payment_method": "Transfer Made To *",
        "opt_select_bank": "Select Account",
        "lbl_trx_id": "Transaction ID (TID) *",
        "lbl_receipt": "Upload Payment Receipt (Screenshot/Picture) *",
        "lbl_receipt_help": "Max file size: 5MB. Acceptable formats: JPG, PNG.",
        "btn_submit_admission": "Submit Admission Details",
        
        "msg_wa_title": "Ready to Send!",
        "msg_wa_desc": "Click the button below to send your details directly to our WhatsApp. Don't forget to attach your payment receipt photo there!",
        "btn_send_wa": "Send to WhatsApp",
        "btn_download_cert": "Download Admission Certificate",

        "float_whatsapp": "Contact Us",
        "ai_title": "AI Assistant",
        "ai_greeting": "Hello! I am your AI assistant. How can I help you regarding the course?",
        "footer_contact": "0333-8926512",
        "footer_note": "Course Starting Soon – Limited Seats Available"
    },
    "ur": {
        "page_title": "اے آئی ویب ڈیزائن ماسٹری - خواتین کے لیے خاص",
        "page_about_title": "کورس کے بارے میں",
        "page_admission_title": "ایڈمشن بورڈ",
        "logo_text": "AI Web Mastery",
        "nav_home": "ہوم",
        "nav_about": "ہمارے بارے میں",
        "nav_apply": "ایڈمشن بورڈ",
        "hero_badge": "✨ خواتین کے لیے خصوصی",
        "hero_title": "AI Web Design Mastery",
        "hero_subtitle": "خواتین کو ٹیک کے میدان میں بااختیار بنانا",
        "hero_tagline": "خوبصورت اور جدید اے آئی ویب سائٹس بنانا سیکھیں۔ بیگنر سے لے کر لائیو ڈپلائمنٹ کا مکمل سفر۔",
        "hero_btn": "ایڈمشن بورڈ پر جائیں",
        
        "badge_specially": "خواتین کے لیے خصوصی",
        "about_tagline": "ان خواتین کے لیے بہترین جو سیکھنا، آگے بڑھنا اور گھر بیٹھے کمانا چاہتی ہیں",
        "header_learn": "📚 آپ کیا سیکھیں گے",
        "learn_pt1": "ویب ڈیزائن کی بنیادی باتیں",
        "learn_pt2": "یو آئی اور لے آؤٹ کی سمجھ",
        "learn_pt3": "آسان ٹولز کا استعمال",
        "learn_pt4": "سادہ ویب سائٹس بنانا",
        "learn_pt5": "قدم بہ قدم رہنمائی",
        "header_why": "✨ یہ کورس کیوں کریں؟",
        "join_pt1": "گھر بیٹھے سیکھیں",
        "join_pt2": "ایک قیمتی ہنر سیکھیں",
        "join_pt3": "نئے سیکھنے والوں کے لیے آسان ٹریننگ",
        "join_pt4": "اے آئی ٹولز سیکھیں",
        "join_pt5": "خواتین کے لیے معاون ماحول",
        "float_fee": "فیس: 3000 روپے",
        "float_zoom": "لائیو زوم کلاسز",
        "class_info": "🎥 زوم پر لائیو کلاسز",
        "extra_note": "📢 کورس مکمل کرنے کے بعد ایڈوانسڈ کورس بھی دستیاب ہے",
        "btn_go_admission": "مجھے ایڈمشن بورڈ پر لے چلیں",

        "admission_board_title": "ایڈمشن بورڈ",
        "admission_board_desc": "کورس میں اپنی نشست محفوظ کریں۔ داخلہ مکمل کرنے کے لیے براہ کرم تمام خانے پُر کریں۔",
        "fs_personal": "ذاتی معلومات",
        "fs_course": "کورس کی تفصیلات",
        "fs_payment": "ادائیگی کی تفصیلات",
        "lbl_name": "پورا نام *",
        "lbl_father_name": "والد کا نام *",
        "lbl_gender": "صنف *",
        "opt_gender_select": "صنف منتخب کریں",
        "opt_female": "خاتون",
        "opt_male": "مرد",
        "lbl_phone": "فون نمبر (واٹس ایپ) *",
        "lbl_email": "ای میل (اختیاری)",
        "lbl_course": "منتخب کورس *",
        "opt_course_1": "AI Web Design Mastery",
        "lbl_fee_amount": "کورس کی فیس *",
        "lbl_payment_method": "جس اکاؤنٹ میں رقم بھیجی *",
        "opt_select_bank": "اکاؤنٹ منتخب کریں",
        "lbl_trx_id": "ٹرانزیکشن آئی ڈی (TID) *",
        "lbl_receipt": "ادائیگی کی رسید اپلوڈ کریں (تصویر) *",
        "lbl_receipt_help": "زیادہ سے زیادہ 5MB۔ صرف JPG, PNG",
        "btn_submit_admission": "تفصیلات جمع کرائیں",
        
        "msg_wa_title": "بھیجنے کے لیے تیار!",
        "msg_wa_desc": "اپنی تفصیلات براہ راست واٹس ایپ پر بھیجنے کے لیے نیچے دیے گئے بٹن پر کلک کریں۔ اپنی ادائیگی کی رسید کی تصویر منسلک کرنا نہ بھولیں!",
        "btn_send_wa": "واٹس ایپ پر بھیجیں",
        "btn_download_cert": "ایڈمشن سرٹیفکیٹ ڈاؤنلوڈ کریں",

        "float_whatsapp": "رابطہ کریں",
        "ai_title": "اے آئی اسسٹنٹ",
        "ai_greeting": "ہیلو! میں آپ کا اے آئی اسسٹنٹ ہوں۔ میں آپ کی کیا مدد کر سکتا ہوں؟",
        "footer_contact": "0333-8926512",
        "footer_note": "کورس جلد شروع ہو رہا ہے – محدود نشستیں"
    }
};

// Language Toggle Logic (Persists with LocalStorage)
const langSwitch = document.getElementById('langSwitch');
let currentLang = localStorage.getItem('website_lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('website_lang', lang);
    
    // 1. Change root body class for fonts & direction
    document.body.className = `lang-${lang}`;
    
    if (langSwitch) {
        langSwitch.value = lang;
    }

    // 2. Update texts based on data-key
    const elementsToTranslate = document.querySelectorAll('[data-key]');
    elementsToTranslate.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // 3. Update Input Placeholders if needed
    const fullNameInput = document.getElementById('fullName');
    const fatherNameInput = document.getElementById('fatherName');
    const phoneInput = document.getElementById('phoneNum');
    const aiInput = document.getElementById('aiChatInput');
    
    if (fullNameInput && fatherNameInput && phoneInput) {
        if (lang === 'ur') {
            fullNameInput.placeholder = "مثلاً: عائشہ خان";
            fatherNameInput.placeholder = "مثلاً: علی خان";
            phoneInput.placeholder = "03XXXXXXXXX";
        } else {
            fullNameInput.placeholder = "E.g. Ayesha Khan";
            fatherNameInput.placeholder = "E.g. Ali Khan";
            phoneInput.placeholder = "03XXXXXXXXX";
        }
    }

    if (aiInput) {
        aiInput.placeholder = lang === 'ur' ? "اپنا سوال لکھیں..." : "Type your question...";
    }
}

// Initialize Language on Page Load
setLanguage(currentLang);

if (langSwitch) {
    langSwitch.addEventListener('change', (e) => {
        setLanguage(e.target.value);
    });
}


// Intersection Observer for Scroll Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('.slide-up').forEach(el => {
    observer.observe(el);
});


// Admission Form Submission -> WhatsApp Logic & Certificate
const form = document.getElementById('enrollmentForm');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');
const paymentReceipt = document.getElementById('paymentReceipt');
const receiptPreview = document.getElementById('receiptPreview');
const waRedirectBtn = document.getElementById('waRedirectBtn');

// Certificate Elements
const certificateContainer = document.getElementById('certificateContainer');
const certName = document.getElementById('certName');
const certFatherName = document.getElementById('certFatherName');
const certRollNo = document.getElementById('certRollNo');
const certDate = document.getElementById('certDate');
const downloadCertBtn = document.getElementById('downloadCertBtn');

// File Upload Preview
if (paymentReceipt && receiptPreview) {
    paymentReceipt.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.addEventListener('load', function() {
                receiptPreview.setAttribute('src', this.result);
                receiptPreview.style.display = 'block';
            });
            reader.readAsDataURL(file);
        } else {
            receiptPreview.style.display = 'none';
            receiptPreview.setAttribute('src', '');
        }
    });
}

// Form Submission handling
if (form && submitBtn && successMessage) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

        // Update UI
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;

        // Gather Data
        const name = document.getElementById('fullName').value.trim();
        const fatherName = document.getElementById('fatherName').value.trim();
        const gender = document.getElementById('genderSelect').value;
        const phone = document.getElementById('phoneNum').value.trim();
        const email = document.getElementById('emailAddr').value.trim() || "Not Provided";
        const course = document.getElementById('courseSelect').value;
        const fee = document.getElementById('feeAmount').value;
        const paymentMethod = document.getElementById('paymentMethod').value;
        const transactionId = document.getElementById('transactionId').value.trim();

        // Specific Validation: Female Only Course
        if (gender !== "Female") {
            // Prevent submission and show alert
            alert(currentLang === 'ur' ? "معذرت، یہ کورس خصوصی طور پر خواتین کے لیے ڈیزائن کیا گیا ہے۔" : "Sorry, this course is exclusively designed for females.");
            
            // Re-enable button
            submitBtn.innerHTML = '<span data-key="btn_submit_admission">Submit Admission Details</span> <i class="fa-solid fa-paper-plane"></i>';
            submitBtn.disabled = false;
            setLanguage(currentLang); // Refresh translations inside button
            return;
        }

        // Construct WhatsApp Message
        const message = `*🌟 New Admission Application 🌟*

*Personal Details:*
👤 Name: ${name}
👨‍👧 Father's Name: ${fatherName}
📞 Phone: ${phone}
📧 Email: ${email}

*Course Details:*
📚 Course: ${course}
💰 Fee: ${fee}

*Payment Details:*
🏦 Bank/Method: ${paymentMethod}
🔢 Trans. ID: ${transactionId}

*(I have attached the payment receipt screenshot in the chat!)*`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        const whatsappNumber = "923338926512";
        const watsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Populate Certificate
        certName.innerText = name;
        certFatherName.innerText = fatherName;
        // Generate a random Roll No e.g. AIW-2026-6453
        const randomID = Math.floor(1000 + Math.random() * 9000);
        certRollNo.innerText = `AIW-2024-${randomID}`;
        const today = new Date();
        certDate.innerText = today.toLocaleDateString();

        // Set Link and Show Success Pane
        setTimeout(() => {
            waRedirectBtn.setAttribute('href', watsappUrl);
            form.classList.add('hidden');
            successMessage.classList.remove('hidden');
            certificateContainer.classList.remove('hidden');
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1000); // 1-second delay for smooth UX
    });
}

// Download Certificate Logic
if (downloadCertBtn) {
    downloadCertBtn.addEventListener('click', () => {
        const certElement = document.getElementById('printableCertificate');
        
        // Indicate loading
        const originalBtnText = downloadCertBtn.innerHTML;
        downloadCertBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Downloading...';
        downloadCertBtn.disabled = true;

        html2canvas(certElement, { scale: 2, useCORS: true }).then(canvas => {
            const link = document.createElement('a');
            link.download = 'Admission_Certificate_' + certName.innerText.replace(/\s+/g, '_') + '.png';
            link.href = canvas.toDataURL('image/png');
            link.click();

            // Restore button
            downloadCertBtn.innerHTML = originalBtnText;
            downloadCertBtn.disabled = false;
        }).catch(err => {
            console.error("Error generating certificate", err);
            downloadCertBtn.innerHTML = originalBtnText;
            downloadCertBtn.disabled = false;
            alert('Failed to download certificate. Please try again.');
        });
    });
}

// AI Chatbot Logic
const aiChatToggle = document.getElementById('aiChatToggle');
const aiChatBox = document.getElementById('aiChatBox');
const aiChatClose = document.getElementById('aiChatClose');
const aiChatSend = document.getElementById('aiChatSend');
const aiChatInput = document.getElementById('aiChatInput');
const aiChatBody = document.getElementById('aiChatBody');

if (aiChatToggle && aiChatBox) {
    // Toggle Chat
    aiChatToggle.addEventListener('click', () => {
        aiChatBox.classList.toggle('hidden');
        if (!aiChatBox.classList.contains('hidden') && aiChatInput) {
            aiChatInput.focus();
        }
    });

    if (aiChatClose) {
        aiChatClose.addEventListener('click', () => {
            aiChatBox.classList.add('hidden');
        });
    }

    // Send Message Logic
    function handleChatSend() {
        if (!aiChatInput) return;
        const text = aiChatInput.value.trim();
        if (!text) return;

        // Add user message
        appendMessage('user', text);
        aiChatInput.value = '';

        // Simulate typing and AI response
        setTimeout(() => {
            const response = getAIResponse(text);
            appendMessage('bot', response);
        }, 600);
    }

    if (aiChatSend && aiChatInput) {
        aiChatSend.addEventListener('click', handleChatSend);
        aiChatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleChatSend();
        });
    }

    function appendMessage(sender, text) {
        if (!aiChatBody) return;
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message', sender);
        msgDiv.innerHTML = `<p>${text}</p>`;
        aiChatBody.appendChild(msgDiv);
        aiChatBody.scrollTop = aiChatBody.scrollHeight;
    }

    // Very basic dictionary-based simulated AI logic
    function getAIResponse(input) {
        const q = input.toLowerCase();
        const isUrdu = currentLang === 'ur';

        if (q.includes('fee') || q.includes('price') || q.includes('cost') || q.includes('فیس') || q.includes('قیمت')) {
            return isUrdu ? "اس کورس کی فیس 3000 روپے ہے۔" : "The course fee is Rs.3000.";
        }
        if (q.includes('class') || q.includes('zoom') || q.includes('time') || q.includes('کلاس')) {
            return isUrdu ? "تمام کلاسیں زوم (Zoom) پر لائیو ہوں گی۔" : "All classes are conducted live on Zoom.";
        }
        if (q.includes('women') || q.includes('female') || q.includes('girl') || q.includes('خواتین') || q.includes('لڑکی')) {
            return isUrdu ? "جی ہاں، یہ کورس خاص طور پر خواتین کے لیے بنایا گیا ہے۔" : "Yes, this course is designed exclusively for women.";
        }
        if (q.includes('certificate') || q.includes('سرٹیفکیٹ')) {
            return isUrdu ? "داخلہ فارم جمع کراتے ہی آپ کو اپنا داخلہ سرٹیفکیٹ ڈاؤنلوڈ کرنے کے لیے مل جائے گا۔" : "As soon as you submit the admission form, you can download your admission certificate.";
        }
        if (q.includes('apply') || q.includes('admission') || q.includes('داخلہ')) {
            return isUrdu ? "آپ ایڈمشن بورڈ کے پیج پر جا کر داخلہ فارم جمع کرا سکتی ہیں۔" : "You can submit your admission form by visiting the Admission Board page.";
        }
        if (q.includes('problem') || q.includes('error') || q.includes('issue') || q.includes('help') || q.includes('not working') || q.includes('مسئلہ') || q.includes('مدد') || q.includes('خراب')) {
            return isUrdu 
                ? "اگر آپ کو کسی قسم کا مسئلہ پیش آ رہا ہے (جیسے فارم جمع نہ ہونا یا کوئی ایرر)، تو براہ کرم اسکرین شاٹ کے ساتھ ہمارے واٹس ایپ نمبر پر رابطہ کریں تاکہ ہم فوراً مدد کر سکیں۔"
                : "If you are facing any technical problem or issues (like form not submitting), please reach out to our support team on WhatsApp with a screenshot so we can assist you immediately.";
        }

        return isUrdu 
            ? "میں ابھی سیکھ رہا ہوں۔ مزید معلومات کے لیے برائے مہربانی واٹس ایپ پر رابطہ کریں۔" 
            : "I'm still learning! For more details, please contact our team on WhatsApp.";
    }
}
