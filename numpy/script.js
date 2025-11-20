// =========================================================
// وظائف التحكم في واجهة المستخدم (UI Functions)
// =========================================================

/**
 * وظيفة عرض قسم معين وإخفاء الأقسام الأخرى
 * @param {string} sectionId - معرف (ID) القسم المراد إظهاره
 */
function showSection(sectionId) {
    // تحديد جميع الأقسام الرئيسية
    const allSections = ['home', 'services', 'testimonials', 'contact'];
    
    // 1. إخفاء الكل أولاً
    allSections.forEach(id => {
        const sectionElement = document.getElementById(id);
        if (sectionElement) {
            sectionElement.style.display = 'none';
        }
    });

    // 2. إظهار القسم المطلوب
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        // قسم 'home' يحتاج flex للتوسيط، والبقية block
        targetSection.style.display = (sectionId === 'home') ? 'flex' : 'block';
    }

    // 3. تحديث شريط التنقل (Navbar) لتمييز الرابط النشط
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        link.classList.remove('active');
        // نبحث عن الرابط الذي يحتوي على استدعاء الدالة الصحيح
        if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(`showSection('${sectionId}')`)) {
            link.classList.add('active');
        }
    });
}

/**
 * وظيفة فتح أو إغلاق نافذة الشات بوت العائمة
 */
function toggleChat() {
    const chatbox = document.getElementById('chatbot');
    // تبديل فئة 'open' التي تتحكم في العرض عبر CSS
    chatbox.classList.toggle('open');
}


// =========================================================
// وظائف الشات بوت (Chatbot Logic)
// =========================================================

/**
 * وظيفة إرسال رسالة المستخدم ومحاكاة رد المستشار الذكي
 */
function sendMessage() {
    const userInputField = document.getElementById('userInput');
    const categoryDropdown = document.getElementById('legalCategory');
    const chatBody = document.getElementById('chatBody');

    const selectedCategory = categoryDropdown.value;
    const userMessage = userInputField.value.trim();

    // 1. التحقق من صحة الإدخال
    if (selectedCategory === "عام") {
        alert("تنبيه: يجب اختيار نوع الاستشارة القانونية أولاً.");
        return;
    }
    if (userMessage === "") return;

    // 2. عرض رسالة المستخدم
    const userMsgBubble = document.createElement('div');
    userMsgBubble.classList.add('message', 'user-message');
    userMsgBubble.textContent = userMessage; 
    chatBody.appendChild(userMsgBubble);
    
    // تصفير الحقول وإعادة القائمة المنسدلة إلى الافتراضي
    userInputField.value = '';
    categoryDropdown.value = 'عام'; 
    chatBody.scrollTop = chatBody.scrollHeight; // التمرير لأسفل

    // 3. عرض رسالة الانتظار من البوت
    const botMsgBubble = document.createElement('div');
    botMsgBubble.classList.add('message', 'bot-message');
    botMsgBubble.textContent = `... جاري تحليل استشارتك ضمن فئة: ${selectedCategory} ...`;
    chatBody.appendChild(botMsgBubble);
    chatBody.scrollTop = chatBody.scrollHeight; // التمرير لأسفل

    // 4. محاكاة الرد الفعلي بعد 2 ثانية
    setTimeout(() => {
        botMsgBubble.textContent = `رد المستشار الذكي (فئة ${selectedCategory}): بناءً على سؤالك (${userMessage})، تشير المادة القانونية المختصة في هذا النوع من القضايا إلى ... (هنا يتم توجيه الإجابة حسب الفئة المختارة).`;
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 2000);
}

/**
 * إرسال الرسالة عند الضغط على زر Enter
 * @param {Event} event - حدث ضغط المفتاح
 */
function handleEnter(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// =========================================================
// التهيئة الأولية (Initialization)
// =========================================================

/**
 * عند تحميل الصفحة، يتم تفعيل قسم "الرئيسية"
 */
window.onload = function() {
    showSection('home'); 
};