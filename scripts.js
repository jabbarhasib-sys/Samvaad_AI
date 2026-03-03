/* ═══════════════════════════════════════════════
   SAMVAAD AI — SCRIPT.JS
   Language Switching · Scheme Finder · UI Logic
═══════════════════════════════════════════════ */

'use strict';

/* ─── TRANSLATIONS ─────────────────────────────────────── */
const TRANSLATIONS = {
  en: {
    brandName: 'SamvaadAI', brandTagline: 'Citizen · AI · Empowerment',
    helpCentre: 'Help Centre', contactUs: 'Contact Us',
    emailLabel: 'Email Support', phoneLabel: 'Toll Free',
    hoursLabel: 'Working Hours', hoursVal: 'Mon–Sat, 9AM–6PM',
    heroBadge: '🏛️ National Digital Initiative · Government of India',
    heroTitle1: 'Bridging Citizens', heroTitle2: 'with Government Policies',
    heroDesc: "SamvaadAI is India's first multilingual AI assistant that connects every citizen — students, women, farmers, senior citizens — with the government schemes they deserve.",
    stat1: 'Government Schemes', stat2: 'Indian Languages', stat3: 'Citizens Helped', stat4: 'States Covered',
    findSchemes: 'Find My Schemes', howItWorks: 'How It Works',
    waStatus: 'Online · Typing…',
    waMsg1: 'Namaste! I am SamvaadAI. What scheme are you looking for?',
    waMsg2: 'I am a student looking for scholarships',
    waMsg3: 'I found 12 scholarship schemes for you! Click to explore.',
    qrTitle: '📲 Connect on WhatsApp', qrScan: 'Scan QR Code to chat instantly', clickWhatsApp: 'Click Here for WhatsApp',
    aboutBadge: 'About SamvaadAI', aboutTitle: 'What is SamvaadAI?',
    aboutP1: '<strong>SamvaadAI</strong> is India\'s most inclusive AI-powered public service assistant. Built to solve the last-mile gap between citizens and government benefits.',
    aboutP2: 'Whether you\'re a student, farmer, woman or senior citizen — SamvaadAI understands your needs in your own language and guides you step by step.',
    aboutP3: 'Powered by voice and text on WhatsApp, it requires no new app and works even in low-bandwidth rural environments.',
    feat1: 'Voice + Text', feat2: '12 Languages', feat3: 'WhatsApp Native', feat4: 'AI Powered', feat5: 'Verified Data', feat6: 'Low Bandwidth',
    card1Title: 'Students', card1Desc: 'Scholarships, career guidance & skill programs',
    card2Title: 'Farmers', card2Desc: 'Subsidies, crop insurance & rural development',
    card3Title: 'Women', card3Desc: 'Empowerment, maternity & welfare schemes',
    card4Title: 'Senior Citizens', card4Desc: 'Pensions, health schemes & support programs',
    finderBadge: '🔍 Smart Scheme Discovery', finderTitle: 'Find Schemes Made For You',
    finderSub: 'Tell us a little about yourself and we\'ll instantly show you the government schemes you\'re eligible for.',
    labelName: 'Full Name', labelAge: 'Age', labelGender: 'Gender', labelEdu: 'Education Level',
    labelState: 'State', labelCat: 'Social Category', labelOcc: 'Occupation', labelIncome: 'Annual Family Income',
    placeholderName: 'Enter your full name', placeholderAge: 'Enter your age',
    selectGender: '-- Select Gender --', male: 'Male', female: 'Female', other: 'Other / Prefer not to say',
    selectEdu: '-- Select Education --',
    edu0: 'No Formal Education', edu1: 'Primary (Class 1–5)', edu2: 'Middle School (Class 6–8)',
    edu3: 'Secondary (Class 9–10)', edu4: 'Higher Secondary (Class 11–12)', edu5: 'Diploma / ITI',
    edu6: 'Graduate (B.A./B.Sc./B.Com etc.)', edu7: 'Post Graduate / Above',
    selectState: '-- Select State --',
    selectCat: '-- Select Category --', catGen: 'General', catOBC: 'OBC', catSC: 'SC (Scheduled Caste)',
    catST: 'ST (Scheduled Tribe)', catMin: 'Minority', catPWD: 'Person with Disability', catEWS: 'EWS (Economically Weaker Section)',
    selectOcc: '-- Select Occupation --',
    occStudent: 'Student', occFarmer: 'Farmer / Agricultural Worker', occSelf: 'Self-Employed / Business',
    occEmp: 'Salaried / Government Employee', occHome: 'Homemaker', occUnemp: 'Unemployed / Job Seeker',
    occArt: 'Artisan / Craftsman', occLab: 'Daily Wage Worker / Labourer',
    selectIncome: '-- Select Income Range --',
    inc1: 'Below ₹1 Lakh', inc2: '₹1 – ₹2.5 Lakh', inc3: '₹2.5 – ₹5 Lakh', inc4: '₹5 – ₹8 Lakh', inc5: 'Above ₹8 Lakh',
    labelScheme: 'Scheme Categories Interested In',
    schEdu: 'Education & Scholarships', schFarm: 'Farmer & Agriculture', schWomen: 'Women & Child Development',
    schRural: 'Rural Development & Housing', schHealth: 'Health & Insurance', schSkill: 'Skill Development & Jobs',
    schPension: 'Pension & Senior Citizen', schStartup: 'Startup & Entrepreneurship',
    schMin: 'Minority Welfare', schPWD: 'Disability Support',
    btnFind: 'Discover My Schemes', resultsTitle: '🎉 Schemes Found For You!',
    shareWA: 'Share on WhatsApp for Step-by-Step Guidance',
    flowBadge: '⚙️ Process Flow', flowTitle: 'How SamvaadAI Works', flowSub: 'A simple 10-step journey from your question to your benefit',
    step1Title: 'Citizen Visits SamvaadAI', step1Desc: 'User opens the website or scans the WhatsApp QR code',
    step2Title: 'Selects Preferred Language', step2Desc: 'Choose from 12 Indian languages — the entire interface switches instantly',
    step3Title: 'Provides Basic Details', step3Desc: 'Name, Age, Gender, Education, State, Category & Occupation entered',
    step4Title: 'Selects Scheme Categories', step4Desc: 'Education, Farming, Women, Health, Skill, Pension and more',
    step5Title: 'AI Processes & Understands', step5Desc: 'Amazon Comprehend analyses intent; NLP engine identifies user profile',
    step6Title: 'Eligibility Matching Engine', step6Desc: '500+ verified government schemes matched against user profile & state',
    step7Title: 'Personalized Ranking', step7Desc: 'Schemes ranked by relevance, income criteria & urgency of benefit',
    step8Title: 'Results in Chosen Language', step8Desc: 'Full scheme details shown in user\'s selected Indian language with audio option',
    step9Title: 'Step-by-Step Application Guide', step9Desc: 'Documents required, portal links, application steps & deadlines provided',
    step10Title: 'WhatsApp Follow-Up Support', step10Desc: 'Citizen continues on WhatsApp for voice queries, updates & live agent support',
    galleryBadge: '📸 Government Initiatives', galleryTitle: 'Schemes We Cover', gallerySub: 'SamvaadAI helps you access these and hundreds more government programs',
    g1Title: 'National Scholarship Portal', g1Desc: 'Post-Matric, Pre-Matric & Merit scholarships for students across India', g1Tag: 'Education',
    g2Title: 'PM Kisan Samman Nidhi', g2Desc: '₹6,000/year direct income support to small and marginal farmers', g2Tag: 'Agriculture',
    g3Title: 'Beti Bachao Beti Padhao', g3Desc: 'Empowering girl children through education, health and welfare', g3Tag: 'Women',
    g4Title: 'PM Awas Yojana', g4Desc: 'Affordable housing for urban & rural poor families across India', g4Tag: 'Housing',
    g5Title: 'Ayushman Bharat', g5Desc: '₹5 Lakh free health cover per family for hospitalisation', g5Tag: 'Health',
    g6Title: 'PM Kaushal Vikas Yojana', g6Desc: 'Free skill training & certification to make Indian youth job-ready', g6Tag: 'Skill',
    g7Title: 'Atal Pension Yojana', g7Desc: 'Guaranteed pension scheme for workers in unorganised sectors', g7Tag: 'Pension',
    g8Title: 'Startup India & MUDRA', g8Desc: 'Loans & support for entrepreneurs and small business owners', g8Tag: 'Startup',
    techBadge: '☁️ Powered By', techTitle: 'Technology Backbone',
    footerDesc: 'Empowering every Indian citizen with AI-driven access to government benefits.',
    footerQuick: 'Quick Links', footerAbout: 'About', footerFinder: 'Find Schemes', footerHow: 'How It Works', footerGallery: 'Schemes',
    footerContact: 'Contact', footerDisc: 'Disclaimer',
    footerDiscText: 'SamvaadAI is an informational AI assistant. Always verify from official government portals before applying.',
    fabLabel: 'Help Centre — Chat with Agent',
    hcTitle: 'SamvaadAI Support', hcMsg1: 'Hello! I am your SamvaadAI assistant. How can I help you today?',
    hcOpt1: 'Find Government Schemes', hcOpt2: 'Application Help', hcOpt3: 'Technical Support', hcOpt4: 'Talk to Human Agent',
    hcInputPh: 'Type your message…'
  },

  hi: {
    brandName: 'संवादAI', brandTagline: 'नागरिक · AI · सशक्तिकरण',
    helpCentre: 'सहायता केंद्र', contactUs: 'हमसे संपर्क करें',
    emailLabel: 'ईमेल सहायता', phoneLabel: 'टोल फ्री', hoursLabel: 'कार्य समय', hoursVal: 'सोम–शनि, सुबह 9–शाम 6',
    heroBadge: '🏛️ राष्ट्रीय डिजिटल पहल · भारत सरकार',
    heroTitle1: 'नागरिकों को जोड़ें', heroTitle2: 'सरकारी योजनाओं से',
    heroDesc: 'संवादAI भारत का पहला बहुभाषी AI सहायक है जो हर नागरिक — छात्र, महिलाएं, किसान, वरिष्ठ नागरिक — को उनकी योग्य सरकारी योजनाओं से जोड़ता है।',
    stat1: 'सरकारी योजनाएं', stat2: 'भारतीय भाषाएं', stat3: 'नागरिक लाभान्वित', stat4: 'राज्य शामिल',
    findSchemes: 'मेरी योजनाएं खोजें', howItWorks: 'यह कैसे काम करता है',
    waStatus: 'ऑनलाइन · टाइप हो रहा है…',
    waMsg1: 'नमस्ते! मैं संवादAI हूं। आप कौन सी योजना ढूंढ रहे हैं?',
    waMsg2: 'मैं छात्रवृत्ति ढूंढ रहा एक छात्र हूं',
    waMsg3: 'आपके लिए 12 छात्रवृत्ति योजनाएं मिलीं! एक्सप्लोर करने के लिए क्लिक करें।',
    qrTitle: '📲 WhatsApp पर जुड़ें', qrScan: 'तुरंत चैट करने के लिए QR स्कैन करें', clickWhatsApp: 'WhatsApp के लिए यहाँ क्लिक करें',
    aboutBadge: 'संवादAI के बारे में', aboutTitle: 'संवादAI क्या है?',
    aboutP1: '<strong>संवादAI</strong> भारत का सबसे समावेशी AI-संचालित सार्वजनिक सेवा सहायक है।',
    aboutP2: 'चाहे आप छात्र हों, किसान हों, महिला हों या वरिष्ठ नागरिक — संवादAI आपकी भाषा में आपकी जरूरतें समझता है।',
    aboutP3: 'WhatsApp पर आवाज और टेक्स्ट द्वारा संचालित, कोई नई ऐप नहीं चाहिए।',
    feat1: 'आवाज + टेक्स्ट', feat2: '12 भाषाएं', feat3: 'WhatsApp नेटिव', feat4: 'AI संचालित', feat5: 'सत्यापित डेटा', feat6: 'कम बैंडविड्थ',
    card1Title: 'छात्र', card1Desc: 'छात्रवृत्ति, करियर मार्गदर्शन और कौशल कार्यक्रम',
    card2Title: 'किसान', card2Desc: 'सब्सिडी, फसल बीमा और ग्रामीण विकास',
    card3Title: 'महिलाएं', card3Desc: 'सशक्तिकरण, मातृत्व और कल्याण योजनाएं',
    card4Title: 'वरिष्ठ नागरिक', card4Desc: 'पेंशन, स्वास्थ्य योजनाएं और सहायता कार्यक्रम',
    finderBadge: '🔍 स्मार्ट योजना खोज', finderTitle: 'आपके लिए योजनाएं खोजें',
    finderSub: 'अपने बारे में बताएं और हम तुरंत आपकी योग्य सरकारी योजनाएं दिखाएंगे।',
    labelName: 'पूरा नाम', labelAge: 'आयु', labelGender: 'लिंग', labelEdu: 'शिक्षा स्तर',
    labelState: 'राज्य', labelCat: 'सामाजिक वर्ग', labelOcc: 'व्यवसाय', labelIncome: 'वार्षिक पारिवारिक आय',
    placeholderName: 'अपना पूरा नाम दर्ज करें', placeholderAge: 'अपनी आयु दर्ज करें',
    selectGender: '-- लिंग चुनें --', male: 'पुरुष', female: 'महिला', other: 'अन्य',
    selectEdu: '-- शिक्षा चुनें --',
    edu0: 'कोई औपचारिक शिक्षा नहीं', edu1: 'प्राथमिक (कक्षा 1–5)', edu2: 'मध्य विद्यालय (कक्षा 6–8)',
    edu3: 'माध्यमिक (कक्षा 9–10)', edu4: 'उच्चतर माध्यमिक (कक्षा 11–12)', edu5: 'डिप्लोमा / ITI',
    edu6: 'स्नातक', edu7: 'स्नातकोत्तर / उससे ऊपर',
    selectState: '-- राज्य चुनें --',
    selectCat: '-- वर्ग चुनें --', catGen: 'सामान्य', catOBC: 'अन्य पिछड़ा वर्ग',
    catSC: 'अनुसूचित जाति', catST: 'अनुसूचित जनजाति', catMin: 'अल्पसंख्यक', catPWD: 'दिव्यांग', catEWS: 'EWS',
    selectOcc: '-- व्यवसाय चुनें --',
    occStudent: 'छात्र', occFarmer: 'किसान / कृषि मजदूर', occSelf: 'स्व-रोजगार',
    occEmp: 'वेतनभोगी / सरकारी कर्मचारी', occHome: 'गृहिणी', occUnemp: 'बेरोजगार', occArt: 'कारीगर', occLab: 'दैनिक मजदूर',
    selectIncome: '-- आय सीमा चुनें --',
    inc1: '₹1 लाख से कम', inc2: '₹1 – ₹2.5 लाख', inc3: '₹2.5 – ₹5 लाख', inc4: '₹5 – ₹8 लाख', inc5: '₹8 लाख से अधिक',
    labelScheme: 'रुचि की योजना श्रेणियां',
    schEdu: 'शिक्षा और छात्रवृत्ति', schFarm: 'किसान और कृषि', schWomen: 'महिला और बाल विकास',
    schRural: 'ग्रामीण विकास और आवास', schHealth: 'स्वास्थ्य और बीमा', schSkill: 'कौशल विकास और रोजगार',
    schPension: 'पेंशन और वरिष्ठ नागरिक', schStartup: 'स्टार्टअप और उद्यमिता',
    schMin: 'अल्पसंख्यक कल्याण', schPWD: 'दिव्यांग सहायता',
    btnFind: 'मेरी योजनाएं खोजें', resultsTitle: '🎉 आपके लिए योजनाएं मिली!',
    shareWA: 'WhatsApp पर साझा करें और मार्गदर्शन पाएं',
    flowBadge: '⚙️ प्रक्रिया प्रवाह', flowTitle: 'संवादAI कैसे काम करता है', flowSub: 'आपके प्रश्न से लाभ तक 10 सरल चरण',
    step1Title: 'नागरिक संवादAI पर आते हैं', step1Desc: 'उपयोगकर्ता वेबसाइट खोलते हैं या WhatsApp QR स्कैन करते हैं',
    step2Title: 'पसंदीदा भाषा चुनें', step2Desc: '12 भारतीय भाषाओं में से चुनें — पूरा इंटरफेस तुरंत बदल जाता है',
    step3Title: 'बुनियादी विवरण दें', step3Desc: 'नाम, आयु, लिंग, शिक्षा, राज्य, वर्ग और व्यवसाय',
    step4Title: 'योजना श्रेणियां चुनें', step4Desc: 'शिक्षा, कृषि, महिला, स्वास्थ्य, कौशल, पेंशन और अधिक',
    step5Title: 'AI प्रसंस्करण', step5Desc: 'Amazon Comprehend इरादे का विश्लेषण करता है',
    step6Title: 'पात्रता मिलान इंजन', step6Desc: '500+ सत्यापित सरकारी योजनाओं से मिलान',
    step7Title: 'व्यक्तिगत रैंकिंग', step7Desc: 'प्रासंगिकता और आय मानदंड के आधार पर',
    step8Title: 'चुनी हुई भाषा में परिणाम', step8Desc: 'ऑडियो विकल्प के साथ आपकी भाषा में',
    step9Title: 'चरण-दर-चरण आवेदन मार्गदर्शिका', step9Desc: 'दस्तावेज, पोर्टल लिंक और समय-सीमा',
    step10Title: 'WhatsApp फॉलो-अप सहायता', step10Desc: 'आवाज प्रश्न, अपडेट और एजेंट सहायता',
    galleryBadge: '📸 सरकारी पहल', galleryTitle: 'हम जो योजनाएं कवर करते हैं', gallerySub: 'संवादAI इन और सैकड़ों अन्य सरकारी कार्यक्रमों तक पहुंचने में मदद करता है',
    g1Title: 'राष्ट्रीय छात्रवृत्ति पोर्टल', g1Desc: 'पोस्ट-मैट्रिक, प्री-मैट्रिक छात्रवृत्ति', g1Tag: 'शिक्षा',
    g2Title: 'पीएम किसान सम्मान निधि', g2Desc: '₹6,000/वर्ष किसानों को प्रत्यक्ष आय सहायता', g2Tag: 'कृषि',
    g3Title: 'बेटी बचाओ बेटी पढ़ाओ', g3Desc: 'बालिकाओं को शिक्षा व स्वास्थ्य के जरिये सशक्त बनाना', g3Tag: 'महिला',
    g4Title: 'पीएम आवास योजना', g4Desc: 'शहरी और ग्रामीण गरीब परिवारों के लिए आवास', g4Tag: 'आवास',
    g5Title: 'आयुष्मान भारत', g5Desc: 'प्रति परिवार ₹5 लाख मुफ्त स्वास्थ्य बीमा', g5Tag: 'स्वास्थ्य',
    g6Title: 'पीएम कौशल विकास योजना', g6Desc: 'नि:शुल्क कौशल प्रशिक्षण', g6Tag: 'कौशल',
    g7Title: 'अटल पेंशन योजना', g7Desc: 'असंगठित क्षेत्र के श्रमिकों के लिए पेंशन', g7Tag: 'पेंशन',
    g8Title: 'स्टार्टअप इंडिया और मुद्रा', g8Desc: 'उद्यमियों के लिए ऋण और सहायता', g8Tag: 'स्टार्टअप',
    techBadge: '☁️ द्वारा संचालित', techTitle: 'प्रौद्योगिकी आधार',
    footerDesc: 'AI द्वारा हर भारतीय नागरिक को सरकारी लाभों तक पहुंच प्रदान करना।',
    footerQuick: 'त्वरित लिंक', footerAbout: 'के बारे में', footerFinder: 'योजनाएं खोजें', footerHow: 'कैसे काम करता है', footerGallery: 'योजनाएं',
    footerContact: 'संपर्क', footerDisc: 'अस्वीकरण',
    footerDiscText: 'संवादAI एक सूचनात्मक AI सहायक है। आवेदन से पहले सरकारी पोर्टल से सत्यापित करें।',
    fabLabel: 'सहायता केंद्र — एजेंट से चैट करें',
    hcTitle: 'संवादAI सहायता', hcMsg1: 'नमस्ते! मैं आपका संवादAI सहायक हूं। आज मैं आपकी कैसे सहायता कर सकता हूं?',
    hcOpt1: 'सरकारी योजनाएं खोजें', hcOpt2: 'आवेदन सहायता', hcOpt3: 'तकनीकी सहायता', hcOpt4: 'मानव एजेंट से बात करें',
    hcInputPh: 'अपना संदेश टाइप करें…'
  },

  kn: {
    brandName: 'ಸಂವಾದAI', brandTagline: 'ನಾಗರಿಕ · AI · ಸಬಲೀಕರಣ',
    helpCentre: 'ಸಹಾಯ ಕೇಂದ್ರ', contactUs: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
    emailLabel: 'ಇಮೇಲ್ ಬೆಂಬಲ', phoneLabel: 'ಟೋಲ್ ಫ್ರೀ', hoursLabel: 'ಕೆಲಸದ ಸಮಯ', hoursVal: 'ಸೋಮ–ಶನಿ, ಬೆಳಿಗ್ಗೆ 9–ಸಂಜೆ 6',
    heroBadge: '🏛️ ರಾಷ್ಟ್ರೀಯ ಡಿಜಿಟಲ್ ಉಪಕ್ರಮ · ಭಾರತ ಸರ್ಕಾರ',
    heroTitle1: 'ನಾಗರಿಕರನ್ನು ಸೇರಿಸುತ್ತದೆ', heroTitle2: 'ಸರ್ಕಾರದ ಯೋಜನೆಗಳೊಂದಿಗೆ',
    heroDesc: 'ಸಂವಾದAI ಭಾರತದ ಮೊದಲ ಬಹುಭಾಷಾ AI ಸಹಾಯಕ — ವಿದ್ಯಾರ್ಥಿಗಳು, ಮಹಿಳೆಯರು, ರೈತರು, ಹಿರಿಯ ನಾಗರಿಕರನ್ನು ಅರ್ಹ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
    stat1: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', stat2: 'ಭಾರತೀಯ ಭಾಷೆಗಳು', stat3: 'ನಾಗರಿಕರಿಗೆ ಸಹಾಯ', stat4: 'ರಾಜ್ಯಗಳು',
    findSchemes: 'ನನ್ನ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ', howItWorks: 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    waStatus: 'ಆನ್‌ಲೈನ್ · ಟೈಪ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
    waMsg1: 'ನಮಸ್ಕಾರ! ನಾನು ಸಂವಾದAI. ನೀವು ಯಾವ ಯೋಜನೆ ಹುಡುಕುತ್ತಿದ್ದೀರಿ?',
    waMsg2: 'ನಾನು ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಹುಡುಕುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿ',
    waMsg3: '12 ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿವೆ!',
    qrTitle: '📲 WhatsApp ನಲ್ಲಿ ಸೇರಿಕೊಳ್ಳಿ', qrScan: 'ತಕ್ಷಣ ಚಾಟ್ ಮಾಡಲು QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ', clickWhatsApp: 'WhatsApp ಗಾಗಿ ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ',
    aboutBadge: 'ಸಂವಾದAI ಬಗ್ಗೆ', aboutTitle: 'ಸಂವಾದAI ಎಂದರೇನು?',
    aboutP1: '<strong>ಸಂವಾದAI</strong> ಭಾರತದ ಅತ್ಯಂತ ಸಮಾವೇಶಕ AI-ಚಾಲಿತ ಸಾರ್ವಜನಿಕ ಸೇವಾ ಸಹಾಯಕ.',
    aboutP2: 'ವಿದ್ಯಾರ್ಥಿ, ರೈತ, ಮಹಿಳೆ ಅಥವಾ ಹಿರಿಯ ನಾಗರಿಕ — ಸಂವಾದAI ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    aboutP3: 'WhatsApp ನಲ್ಲಿ ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯ ಮೂಲಕ ಕಾರ್ಯ ನಿರ್ವಹಿಸುತ್ತದೆ, ಹೊಸ ಅ್ಯಾಪ್ ಅಗತ್ಯವಿಲ್ಲ.',
    feat1: 'ಧ್ವನಿ + ಪಠ್ಯ', feat2: '12 ಭಾಷೆಗಳು', feat3: 'WhatsApp', feat4: 'AI ಚಾಲಿತ', feat5: 'ಪರಿಶೀಲಿತ ಡೇಟಾ', feat6: 'ಕಡಿಮೆ ಡೇಟಾ',
    card1Title: 'ವಿದ್ಯಾರ್ಥಿಗಳು', card1Desc: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ, ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ',
    card2Title: 'ರೈತರು', card2Desc: 'ಸಬ್ಸಿಡಿ, ಬೆಳೆ ವಿಮೆ ಮತ್ತು ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿ',
    card3Title: 'ಮಹಿಳೆಯರು', card3Desc: 'ಸಬಲೀಕರಣ, ಮಾತೃತ್ವ ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು',
    card4Title: 'ಹಿರಿಯ ನಾಗರಿಕರು', card4Desc: 'ಪಿಂಚಣಿ, ಆರೋಗ್ಯ ಯೋಜನೆಗಳು',
    finderBadge: '🔍 ಸ್ಮಾರ್ಟ್ ಯೋಜನೆ ಹುಡುಕಾಟ', finderTitle: 'ನಿಮಗಾಗಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ',
    finderSub: 'ನಿಮ್ಮ ಬಗ್ಗೆ ಸ್ವಲ್ಪ ತಿಳಿಸಿ, ನಾವು ನಿಮ್ಮ ಅರ್ಹ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ತಕ್ಷಣ ತೋರಿಸುತ್ತೇವೆ.',
    labelName: 'ಪೂರ್ಣ ಹೆಸರು', labelAge: 'ವಯಸ್ಸು', labelGender: 'ಲಿಂಗ', labelEdu: 'ಶಿಕ್ಷಣ ಮಟ್ಟ',
    labelState: 'ರಾಜ್ಯ', labelCat: 'ಸಾಮಾಜಿಕ ವರ್ಗ', labelOcc: 'ವೃತ್ತಿ', labelIncome: 'ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ',
    placeholderName: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ', placeholderAge: 'ನಿಮ್ಮ ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ',
    selectGender: '-- ಲಿಂಗ ಆಯ್ಕೆ ಮಾಡಿ --', male: 'ಪುರುಷ', female: 'ಮಹಿಳೆ', other: 'ಇತರ',
    selectEdu: '-- ಶಿಕ್ಷಣ ಆಯ್ಕೆ ಮಾಡಿ --',
    edu0: 'ಯಾವುದೇ ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲ್ಲ', edu1: 'ಪ್ರಾಥಮಿಕ (1–5ನೇ ತರಗತಿ)', edu2: 'ಮಾಧ್ಯಮಿಕ (6–8)',
    edu3: 'ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ (9–10)', edu4: 'ಪಿಯುಸಿ (11–12)', edu5: 'ಡಿಪ್ಲೊಮಾ / ಐಟಿಐ',
    edu6: 'ಪದವಿ', edu7: 'ಸ್ನಾತಕೋತ್ತರ / ಮೇಲ್ಮಟ್ಟ',
    selectState: '-- ರಾಜ್ಯ ಆಯ್ಕೆ ಮಾಡಿ --',
    selectCat: '-- ವರ್ಗ ಆಯ್ಕೆ ಮಾಡಿ --', catGen: 'ಸಾಮಾನ್ಯ', catOBC: 'ಒಬಿಸಿ', catSC: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ',
    catST: 'ಪರಿಶಿಷ್ಟ ಪಂಗಡ', catMin: 'ಅಲ್ಪಸಂಖ್ಯಾತ', catPWD: 'ವಿಕಲಚೇತನ', catEWS: 'ಇಡಬ್ಲ್ಯೂಎಸ್',
    selectOcc: '-- ವೃತ್ತಿ ಆಯ್ಕೆ ಮಾಡಿ --',
    occStudent: 'ವಿದ್ಯಾರ್ಥಿ', occFarmer: 'ರೈತ / ಕೃಷಿ ಕಾರ್ಮಿಕ', occSelf: 'ಸ್ವ-ಉದ್ಯೋಗ',
    occEmp: 'ವೇತನ / ಸರ್ಕಾರಿ ಉದ್ಯೋಗಿ', occHome: 'ಗೃಹಿಣಿ', occUnemp: 'ನಿರುದ್ಯೋಗಿ', occArt: 'ಕುಶಲಕರ್ಮಿ', occLab: 'ದಿನಗೂಲಿ ಕಾರ್ಮಿಕ',
    selectIncome: '-- ಆದಾಯ ಸೀಮೆ ಆಯ್ಕೆ ಮಾಡಿ --',
    inc1: '₹1 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ', inc2: '₹1 – ₹2.5 ಲಕ್ಷ', inc3: '₹2.5 – ₹5 ಲಕ್ಷ', inc4: '₹5 – ₹8 ಲಕ್ಷ', inc5: '₹8 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು',
    labelScheme: 'ಯೋಜನೆ ವರ್ಗಗಳ ಆಸಕ್ತಿ',
    schEdu: 'ಶಿಕ್ಷಣ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿ ವೇತನ', schFarm: 'ರೈತ ಮತ್ತು ಕೃಷಿ', schWomen: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ',
    schRural: 'ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ವಸತಿ', schHealth: 'ಆರೋಗ್ಯ ಮತ್ತು ವಿಮೆ', schSkill: 'ಕೌಶಲ ಅಭಿವೃದ್ಧಿ',
    schPension: 'ಪಿಂಚಣಿ ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕ', schStartup: 'ಸ್ಟಾರ್ಟಪ್ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ',
    schMin: 'ಅಲ್ಪಸಂಖ್ಯಾತ ಕಲ್ಯಾಣ', schPWD: 'ವಿಕಲಚೇತನ ಬೆಂಬಲ',
    btnFind: 'ನನ್ನ ಯೋಜನೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ', resultsTitle: '🎉 ನಿಮಗಾಗಿ ಯೋಜನೆಗಳು ಕಂಡುಬಂದವು!',
    shareWA: 'WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ',
    flowBadge: '⚙️ ಪ್ರಕ್ರಿಯೆ ಹರಿವು', flowTitle: 'ಸಂವಾದAI ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ', flowSub: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯಿಂದ ಪ್ರಯೋಜನಕ್ಕೆ 10 ಸರಳ ಹಂತಗಳು',
    step1Title: 'ನಾಗರಿಕ ಸಂವಾದAI ಗೆ ಭೇಟಿ ನೀಡುತ್ತಾರೆ', step1Desc: 'ವೆಬ್‌ಸೈಟ್ ತೆರೆಯುತ್ತಾರೆ ಅಥವಾ WhatsApp QR ಸ್ಕ್ಯಾನ್ ಮಾಡುತ್ತಾರೆ',
    step2Title: 'ಆದ್ಯತೆಯ ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ', step2Desc: '12 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ',
    step3Title: 'ಮೂಲ ವಿವರಗಳನ್ನು ನೀಡಿ', step3Desc: 'ಹೆಸರು, ವಯಸ್ಸು, ಲಿಂಗ, ಶಿಕ್ಷಣ, ರಾಜ್ಯ',
    step4Title: 'ಯೋಜನೆ ವರ್ಗಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ', step4Desc: 'ಶಿಕ್ಷಣ, ಕೃಷಿ, ಮಹಿಳೆ, ಆರೋಗ್ಯ, ಕೌಶಲ',
    step5Title: 'AI ಸಂಸ್ಕರಿಸುತ್ತದೆ', step5Desc: 'ಬಳಕೆದಾರರ ಉದ್ದೇಶ ವಿಶ್ಲೇಷಿಸುತ್ತದೆ',
    step6Title: 'ಅರ್ಹತೆ ಹೊಂದಾಣಿಕೆ ಎಂಜಿನ್', step6Desc: '500+ ಪರಿಶೀಲಿತ ಯೋಜನೆಗಳೊಂದಿಗೆ ಹೊಂದಾಣಿಕೆ',
    step7Title: 'ವೈಯಕ್ತಿಕ ಶ್ರೇಣಿಕರಣ', step7Desc: 'ಪ್ರಸ್ತುತತೆ ಮತ್ತು ಆದಾಯ ಆಧಾರದಲ್ಲಿ',
    step8Title: 'ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ಫಲಿತಾಂಶ', step8Desc: 'ಧ್ವನಿ ಆಯ್ಕೆಯೊಂದಿಗೆ',
    step9Title: 'ಹಂತ-ಹಂತ ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿ', step9Desc: 'ದಾಖಲೆಗಳು, ಪೋರ್ಟಲ್ ಲಿಂಕ್‌ಗಳು, ಗಡುವು',
    step10Title: 'WhatsApp ಫಾಲೋ-ಅಪ್ ಬೆಂಬಲ', step10Desc: 'ಧ್ವನಿ ಪ್ರಶ್ನೆಗಳು, ಅಪ್‌ಡೇಟ್‌ಗಳು ಮತ್ತು ಏಜೆಂಟ್ ಬೆಂಬಲ',
    galleryBadge: '📸 ಸರ್ಕಾರಿ ಉಪಕ್ರಮಗಳು', galleryTitle: 'ನಾವು ಕವರ್ ಮಾಡುವ ಯೋಜನೆಗಳು', gallerySub: 'ಸಂವಾದAI ಈ ಮತ್ತು ನೂರಾರು ಸರ್ಕಾರಿ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ',
    g1Title: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಪೋರ್ಟಲ್', g1Desc: 'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿ ವೇತನ', g1Tag: 'ಶಿಕ್ಷಣ',
    g2Title: 'ಪಿಎಂ ಕಿಸಾನ್ ಸಮ್ಮಾನ ನಿಧಿ', g2Desc: '₹6,000/ವರ್ಷ ರೈತರಿಗೆ ನೇರ ಆದಾಯ ಬೆಂಬಲ', g2Tag: 'ಕೃಷಿ',
    g3Title: 'ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಡಾವೋ', g3Desc: 'ಹೆಣ್ಣು ಮಕ್ಕಳ ಸಬಲೀಕರಣ', g3Tag: 'ಮಹಿಳೆ',
    g4Title: 'ಪಿಎಂ ಆವಾಸ ಯೋಜನೆ', g4Desc: 'ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಬಡವರಿಗೆ ವಸತಿ', g4Tag: 'ವಸತಿ',
    g5Title: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ', g5Desc: 'ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ₹5 ಲಕ್ಷ ಉಚಿತ ಆರೋಗ್ಯ ಬೀಮೆ', g5Tag: 'ಆರೋಗ್ಯ',
    g6Title: 'ಪಿಎಂ ಕೌಶಲ ವಿಕಾಸ ಯೋಜನೆ', g6Desc: 'ಉಚಿತ ಕೌಶಲ ತರಬೇತಿ', g6Tag: 'ಕೌಶಲ',
    g7Title: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ', g7Desc: 'ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರಿಗೆ ಪಿಂಚಣಿ', g7Tag: 'ಪಿಂಚಣಿ',
    g8Title: 'ಸ್ಟಾರ್ಟಪ್ ಇಂಡಿಯಾ ಮತ್ತು ಮುದ್ರಾ', g8Desc: 'ಉದ್ಯಮಿಗಳಿಗೆ ಸಾಲ ಮತ್ತು ಬೆಂಬಲ', g8Tag: 'ಸ್ಟಾರ್ಟಪ್',
    techBadge: '☁️ ಚಾಲಿತ', techTitle: 'ತಂತ್ರಜ್ಞಾನ ತಳಹದಿ',
    footerDesc: 'AI ಮೂಲಕ ಪ್ರತಿ ಭಾರತೀಯ ನಾಗರಿಕರಿಗೆ ಸರ್ಕಾರಿ ಲಾಭಗಳ ಪ್ರವೇಶ.',
    footerQuick: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು', footerAbout: 'ಬಗ್ಗೆ', footerFinder: 'ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ', footerHow: 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ', footerGallery: 'ಯೋಜನೆಗಳು',
    footerContact: 'ಸಂಪರ್ಕ', footerDisc: 'ಹಕ್ಕುತ್ಯಾಗ',
    footerDiscText: 'ಸಂವಾದAI ಮಾಹಿತಿ AI ಸಹಾಯಕ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಿಂದ ಪರಿಶೀಲಿಸಿ.',
    fabLabel: 'ಸಹಾಯ ಕೇಂದ್ರ — ಏಜೆಂಟ್‌ನೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ',
    hcTitle: 'ಸಂವಾದAI ಬೆಂಬಲ', hcMsg1: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸಂವಾದAI ಸಹಾಯಕ. ಇಂದು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    hcOpt1: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ', hcOpt2: 'ಅರ್ಜಿ ಸಹಾಯ', hcOpt3: 'ತಾಂತ್ರಿಕ ಬೆಂಬಲ', hcOpt4: 'ಮಾನವ ಏಜೆಂಟ್‌ನೊಂದಿಗೆ ಮಾತನಾಡಿ',
    hcInputPh: 'ನಿಮ್ಮ ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ…'
  },

  te: {
    brandName: 'సంవాదAI', brandTagline: 'పౌరుడు · AI · సాధికారత',
    helpCentre: 'సహాయ కేంద్రం', contactUs: 'మమ్మల్ని సంప్రదించండి',
    emailLabel: 'ఇమెయిల్ మద్దతు', phoneLabel: 'టోల్ ఫ్రీ', hoursLabel: 'పని గంటలు', hoursVal: 'సోమ–శని, ఉ.9–సా.6',
    heroBadge: '🏛️ జాతీయ డిజిటల్ చొరవ · భారత ప్రభుత్వం',
    heroTitle1: 'పౌరులను కలుపుతుంది', heroTitle2: 'ప్రభుత్వ పథకాలతో',
    heroDesc: 'సంవాదAI భారతదేశంలోని మొట్టమొదటి బహుభాషా AI సహాయకుడు — విద్యార్థులు, మహిళలు, రైతులు, వయోవృద్ధులను అర్హమైన ప్రభుత్వ పథకాలకు అనుసంధానిస్తుంది.',
    stat1: 'ప్రభుత్వ పథకాలు', stat2: 'భారతీయ భాషలు', stat3: 'పౌరులకు సహాయం', stat4: 'రాష్ట్రాలు',
    findSchemes: 'నా పథకాలు కనుగొనండి', howItWorks: 'ఎలా పని చేస్తుంది',
    waStatus: 'ఆన్‌లైన్ · టైప్ అవుతుంది…',
    waMsg1: 'నమస్కారం! నేను సంవాదAI. మీరు ఏ పథకాన్ని వెతుకుతున్నారు?',
    waMsg2: 'నేను స్కాలర్‌షిప్ కోసం వెతుకుతున్న విద్యార్థిని',
    waMsg3: 'మీకు 12 స్కాలర్‌షిప్ పథకాలు కనుగొనబడ్డాయి!',
    qrTitle: '📲 WhatsApp లో చేరండి', qrScan: 'వెంటనే చాట్ చేయడానికి QR స్కాన్ చేయండి', clickWhatsApp: 'WhatsApp కోసం ఇక్కడ క్లిక్ చేయండి',
    aboutBadge: 'సంవాదAI గురించి', aboutTitle: 'సంవాదAI అంటే ఏమిటి?',
    aboutP1: '<strong>సంవాదAI</strong> భారతదేశంలో అత్యంత సమ్మిళిత AI-ఆధారిత ప్రజా సేవా సహాయకుడు.',
    aboutP2: 'విద్యార్థి, రైతు, మహిళ లేదా వయోవృద్ధుడు — సంవాదAI మీ భాషలో సహాయం చేస్తుంది.',
    aboutP3: 'WhatsApp లో వాయిస్ మరియు టెక్స్ట్ ద్వారా పని చేస్తుంది, కొత్త యాప్ అవసరం లేదు.',
    feat1: 'వాయిస్ + టెక్స్ట్', feat2: '12 భాషలు', feat3: 'WhatsApp', feat4: 'AI ఆధారిత', feat5: 'ధృవీకరించిన డేటా', feat6: 'తక్కువ డేటా',
    card1Title: 'విద్యార్థులు', card1Desc: 'స్కాలర్‌షిప్‌లు, కెరీర్ మార్గదర్శకత్వం',
    card2Title: 'రైతులు', card2Desc: 'సబ్సిడీలు, పంట బీమా మరియు గ్రామీణాభివృద్ధి',
    card3Title: 'మహిళలు', card3Desc: 'సాధికారత, మాతృత్వం మరియు సంక్షేమ పథకాలు',
    card4Title: 'వయోవృద్ధులు', card4Desc: 'పెన్షన్లు, ఆరోగ్య పథకాలు',
    finderBadge: '🔍 స్మార్ట్ పథకం అన్వేషణ', finderTitle: 'మీకోసం పథకాలు కనుగొనండి',
    finderSub: 'మీ గురించి కొంచెం చెప్పండి, మేము వెంటనే మీరు అర్హులైన ప్రభుత్వ పథకాలను చూపిస్తాము.',
    labelName: 'పూర్తి పేరు', labelAge: 'వయసు', labelGender: 'లింగం', labelEdu: 'విద్యా స్థాయి',
    labelState: 'రాష్ట్రం', labelCat: 'సామాజిక వర్గం', labelOcc: 'వృత్తి', labelIncome: 'వార్షిక కుటుంబ ఆదాయం',
    placeholderName: 'మీ పూర్తి పేరు నమోదు చేయండి', placeholderAge: 'మీ వయసు నమోదు చేయండి',
    selectGender: '-- లింగం ఎంచుకోండి --', male: 'పురుషుడు', female: 'స్త్రీ', other: 'ఇతర',
    selectEdu: '-- విద్య ఎంచుకోండి --',
    edu0: 'ఏ అధికారిక విద్య లేదు', edu1: 'ప్రాథమిక (1–5 తరగతి)', edu2: 'మాధ్యమిక (6–8)',
    edu3: 'సెకండరీ (9–10)', edu4: 'హయ్యర్ సెకండరీ (11–12)', edu5: 'డిప్లొమా / ITI',
    edu6: 'డిగ్రీ', edu7: 'పోస్ట్‌గ్రాడ్యుయేట్ / పైన',
    selectState: '-- రాష్ట్రం ఎంచుకోండి --',
    selectCat: '-- వర్గం ఎంచుకోండి --', catGen: 'జనరల్', catOBC: 'OBC', catSC: 'SC',
    catST: 'ST', catMin: 'మైనారిటీ', catPWD: 'వికలాంగులు', catEWS: 'EWS',
    selectOcc: '-- వృత్తి ఎంచుకోండి --',
    occStudent: 'విద్యార్థి', occFarmer: 'రైతు / వ్యవసాయ కార్మికుడు', occSelf: 'స్వయం ఉపాధి',
    occEmp: 'జీతగాడు / ప్రభుత్వ ఉద్యోగి', occHome: 'గృహిణి', occUnemp: 'నిరుద్యోగి', occArt: 'చేతివృత్తి', occLab: 'రోజువారీ కూలి',
    selectIncome: '-- ఆదాయ పరిధి ఎంచుకోండి --',
    inc1: '₹1 లక్ష కంటే తక్కువ', inc2: '₹1 – ₹2.5 లక్ష', inc3: '₹2.5 – ₹5 లక్ష', inc4: '₹5 – ₹8 లక్ష', inc5: '₹8 లక్ష పైన',
    labelScheme: 'ఆసక్తి గల పథకాల వర్గాలు',
    schEdu: 'విద్య & స్కాలర్‌షిప్‌లు', schFarm: 'రైతు & వ్యవసాయం', schWomen: 'మహిళా & శిశు అభివృద్ధి',
    schRural: 'గ్రామీణాభివృద్ధి & నివాసం', schHealth: 'ఆరోగ్యం & బీమా', schSkill: 'నైపుణ్య అభివృద్ధి',
    schPension: 'పెన్షన్ & వయోవృద్ధులు', schStartup: 'స్టార్టప్ & వ్యవస్థాపకత',
    schMin: 'మైనారిటీ సంక్షేమం', schPWD: 'వికలాంగ మద్దతు',
    btnFind: 'నా పథకాలు కనుగొనండి', resultsTitle: '🎉 మీకోసం పథకాలు కనుగొనబడ్డాయి!',
    shareWA: 'WhatsApp లో షేర్ చేసి దశల వారీగా మార్గదర్శకత్వం పొందండి',
    flowBadge: '⚙️ ప్రక్రియ ప్రవాహం', flowTitle: 'సంవాదAI ఎలా పని చేస్తుంది', flowSub: 'మీ ప్రశ్న నుండి ప్రయోజనానికి 10 సులభ దశలు',
    step1Title: 'పౌరుడు సంవాదAI సందర్శిస్తారు', step1Desc: 'వెబ్‌సైట్ తెరవండి లేదా WhatsApp QR స్కాన్ చేయండి',
    step2Title: 'ఇష్టమైన భాష ఎంచుకోండి', step2Desc: '12 భారతీయ భాషల్లో ఒకటి ఎంచుకోండి',
    step3Title: 'ప్రాథమిక వివరాలు అందించండి', step3Desc: 'పేరు, వయసు, లింగం, విద్య, రాష్ట్రం',
    step4Title: 'పథకాల వర్గాలు ఎంచుకోండి', step4Desc: 'విద్య, వ్యవసాయం, మహిళ, ఆరోగ్యం',
    step5Title: 'AI ప్రాసెస్ చేస్తుంది', step5Desc: 'వినియోగదారు ఉద్దేశాన్ని విశ్లేషిస్తుంది',
    step6Title: 'అర్హత మ్యాచింగ్ ఇంజిన్', step6Desc: '500+ ధృవీకరించిన పథకాలతో మ్యాచ్',
    step7Title: 'వ్యక్తిగతీకరించిన ర్యాంకింగ్', step7Desc: 'ప్రాసంగికత మరియు ఆదాయ ఆధారంగా',
    step8Title: 'ఎంచుకున్న భాషలో ఫలితాలు', step8Desc: 'ఆడియో ఎంపికతో',
    step9Title: 'దశలవారీ దరఖాస్తు గైడ్', step9Desc: 'పత్రాలు, పోర్టల్ లింక్‌లు, గడువులు',
    step10Title: 'WhatsApp ఫాలో-అప్ మద్దతు', step10Desc: 'వాయిస్ ప్రశ్నలు, అప్‌డేట్‌లు మరియు ఏజెంట్ మద్దతు',
    galleryBadge: '📸 ప్రభుత్వ చొరవలు', galleryTitle: 'మేము కవర్ చేసే పథకాలు', gallerySub: 'సంవాదAI వీటితో పాటు వందలాది ప్రభుత్వ కార్యక్రమాలకు యాక్సెస్ సహాయపడుతుంది',
    g1Title: 'జాతీయ స్కాలర్‌షిప్ పోర్టల్', g1Desc: 'విద్యార్థులకు స్కాలర్‌షిప్‌లు', g1Tag: 'విద్య',
    g2Title: 'PM కిసాన్ సమ్మాన్ నిధి', g2Desc: '₹6,000/సంవత్సరం రైతులకు ఆదాయ మద్దతు', g2Tag: 'వ్యవసాయం',
    g3Title: 'బేటీ బచావో బేటీ పఢావో', g3Desc: 'బాలికల సాధికారత', g3Tag: 'మహిళ',
    g4Title: 'PM ఆవాస్ యోజన', g4Desc: 'గ్రామీణ పేదలకు నివాసం', g4Tag: 'నివాసం',
    g5Title: 'ఆయుష్మాన్ భారత్', g5Desc: 'ప్రతి కుటుంబానికి ₹5 లక్ష ఉచిత ఆరోగ్య బీమా', g5Tag: 'ఆరోగ్యం',
    g6Title: 'PM కౌశల్ వికాస్ యోజన', g6Desc: 'ఉచిత నైపుణ్య శిక్షణ', g6Tag: 'నైపుణ్యం',
    g7Title: 'అటల్ పెన్షన్ యోజన', g7Desc: 'అసంఘటిత కార్మికులకు పెన్షన్', g7Tag: 'పెన్షన్',
    g8Title: 'స్టార్టప్ ఇండియా & ముద్రా', g8Desc: 'వ్యవస్థాపకులకు రుణాలు మరియు మద్దతు', g8Tag: 'స్టార్టప్',
    techBadge: '☁️ నడిపించబడింది', techTitle: 'సాంకేతిక పునాది',
    footerDesc: 'AI ద్వారా ప్రతి భారతీయ పౌరుడికి ప్రభుత్వ ప్రయోజనాలకు యాక్సెస్.',
    footerQuick: 'త్వరిత లింక్‌లు', footerAbout: 'గురించి', footerFinder: 'పథకాలు కనుగొనండి', footerHow: 'ఎలా పని చేస్తుంది', footerGallery: 'పథకాలు',
    footerContact: 'సంప్రదింపు', footerDisc: 'నిరాకరణ',
    footerDiscText: 'సంవాదAI సమాచార AI సహాయకుడు. దరఖాస్తు ముందు అధికారిక పోర్టల్ నుండి ధృవీకరించండి.',
    fabLabel: 'సహాయ కేంద్రం — ఏజెంట్‌తో చాట్ చేయండి',
    hcTitle: 'సంవాదAI మద్దతు', hcMsg1: 'నమస్కారం! నేను మీ సంవాదAI సహాయకుడు. ఈరోజు నేను ఎలా సహాయపడగలను?',
    hcOpt1: 'ప్రభుత్వ పథకాలు కనుగొనండి', hcOpt2: 'దరఖాస్తు సహాయం', hcOpt3: 'సాంకేతిక మద్దతు', hcOpt4: 'మానవ ఏజెంట్‌తో మాట్లాడండి',
    hcInputPh: 'మీ సందేశం టైప్ చేయండి…'
  }
};

// For other languages, use English as fallback (ta, bn, mr, gu, pa, ml, or, as)
['ta','bn','mr','gu','pa','ml','or','as'].forEach(lang => {
  TRANSLATIONS[lang] = Object.assign({}, TRANSLATIONS.en, {
    heroBadge: { ta:'🏛️ தேசிய டிஜிட்டல் முன்னெடுப்பு · இந்திய அரசு', bn:'🏛️ জাতীয় ডিজিটাল উদ্যোগ · ভারত সরকার', mr:'🏛️ राष्ट्रीय डिजिटल उपक्रम · भारत सरकार', gu:'🏛️ રાષ્ટ્રીય ડિજિટલ પ્રયાસ · ભારત સરકાર', pa:'🏛️ ਰਾਸ਼ਟਰੀ ਡਿਜੀਟਲ ਪਹਿਲ · ਭਾਰਤ ਸਰਕਾਰ', ml:'🏛️ ദേശീയ ഡിജിറ്റൽ സംരംഭം · ഭാരത സർക്കാർ', or:'🏛️ ଜାତୀୟ ଡିଜିଟାଲ ପଦକ୍ଷେପ · ଭାରତ ସରକାର', as:'🏛️ জাতীয় ডিজিটেল আঁচনি · ভাৰত চৰকাৰ' }[lang]
  });
});

/* ─── STATE ─────────────────────────────────────── */
let currentLang = 'en';
let isHelpOpen = false;

/* ─── LANGUAGE SWITCHER ─────────────────────────── */
function setLanguage(lang, label) {
  currentLang = lang;
  document.getElementById('currentLang').textContent = label;

  // Mark active language
  document.querySelectorAll('.lang-option').forEach(el => el.classList.remove('active'));
  event.target.classList.add('active');

  // Apply translations
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.innerHTML = t[key];
      }
    }
  });

  // Apply placeholder translations
  document.querySelectorAll('[data-ph]').forEach(el => {
    const key = el.getAttribute('data-ph');
    if (t[key]) el.placeholder = t[key];
  });

  // Update select options
  document.querySelectorAll('select option[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (t[key]) el.textContent = t[key];
  });

  // Update font for Indic scripts
  const indicLangs = { hi:'Noto Sans Devanagari', mr:'Noto Sans Devanagari', kn:'Noto Sans Kannada', te:'Noto Sans Telugu', ta:'Noto Sans Tamil', bn:'Noto Sans Bengali', gu:'Noto Sans Gujarati', pa:'Noto Sans Gurmukhi', ml:'Noto Sans Malayalam', or:'Noto Sans Oriya', as:'Noto Sans Bengali' };
  const body = document.body;
  if (indicLangs[lang]) {
    body.style.fontFamily = `'${indicLangs[lang]}', 'Noto Sans', sans-serif`;
  } else {
    body.style.fontFamily = "'Noto Sans', 'Baloo 2', sans-serif";
  }

  closeAllDropdowns();
  showToast(`Language changed to ${label}`);
}

function t(key) {
  return (TRANSLATIONS[currentLang] || TRANSLATIONS.en)[key] || key;
}

/* ─── DROPDOWN TOGGLING ─────────────────────────── */
function toggleDropdown(id) {
  const menu = document.getElementById(id);
  const isOpen = menu.classList.contains('open');
  closeAllDropdowns();
  if (!isOpen) menu.classList.add('open');
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('open'));
}

document.addEventListener('click', e => {
  if (!e.target.closest('.nav-dropdown')) closeAllDropdowns();
});

/* ─── SCHEME DATABASE ──────────────────────────── */
const SCHEMES = [
  { name:'National Scholarship Portal', nameHi:'राष्ट्रीय छात्रवृत्ति पोर्टल', nameKn:'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಪೋರ್ಟಲ್', nameTe:'జాతీయ స్కాలర్‌షిప్ పోర్టల్',
    desc:'Scholarships for SC/ST/OBC/Minority students from Class 1 to PhD.', descHi:'कक्षा 1 से पीएचडी तक SC/ST/OBC/अल्पसंख्यक छात्रों के लिए छात्रवृत्ति।',
    tag:'Education', cats:['education'], eligibility:{ gender:'all', minAge:5, maxAge:35, education:['primary','middle','secondary','higher_sec','graduate','postgraduate'], income:['below1','1to2.5','2.5to5'] } },
  { name:'PM Kisan Samman Nidhi', nameHi:'पीएम किसान सम्मान निधि', nameKn:'ಪಿಎಂ ಕಿಸಾನ್ ಸಮ್ಮಾನ ನಿಧಿ', nameTe:'PM కిసాన్ సమ్మాన్ నిధి',
    desc:'₹6,000/year in 3 installments directly to farmer families.', descHi:'किसान परिवारों को 3 किस्तों में ₹6,000/वर्ष सीधे।',
    tag:'Agriculture', cats:['farmer'], eligibility:{ gender:'all', minAge:18, maxAge:70, occupation:['farmer'], income:['below1','1to2.5','2.5to5'] } },
  { name:'PM Awas Yojana (Urban)', nameHi:'पीएम आवास योजना (शहरी)', nameKn:'ಪಿಎಂ ಆವಾಸ ಯೋಜನೆ', nameTe:'PM ఆవాస్ యోజన',
    desc:'Home loans at subsidised interest rates for EWS/LIG/MIG families.', descHi:'EWS/LIG/MIG परिवारों के लिए सब्सिडी दर पर होम लोन।',
    tag:'Housing', cats:['rural'], eligibility:{ gender:'all', minAge:18, maxAge:80, income:['below1','1to2.5','2.5to5','5to8'] } },
  { name:'Ayushman Bharat – PMJAY', nameHi:'आयुष्मान भारत – पीएमजेएवाई', nameKn:'ಆಯುಷ್ಮಾನ್ ಭಾರತ', nameTe:'ఆయుష్మాన్ భారత్',
    desc:'₹5 Lakh annual health cover for poor and vulnerable families.', descHi:'गरीब परिवारों के लिए ₹5 लाख वार्षिक स्वास्थ्य बीमा।',
    tag:'Health', cats:['health'], eligibility:{ gender:'all', minAge:1, maxAge:100, income:['below1','1to2.5','2.5to5'] } },
  { name:'Beti Bachao Beti Padhao', nameHi:'बेटी बचाओ बेटी पढ़ाओ', nameKn:'ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಡಾವೋ', nameTe:'బేటీ బచావో బేటీ పఢావో',
    desc:'Schemes for girl child education, health and empowerment.', descHi:'बालिका शिक्षा, स्वास्थ्य और सशक्तिकरण के लिए योजनाएं।',
    tag:'Women', cats:['women'], eligibility:{ gender:'female', minAge:0, maxAge:21 } },
  { name:'PM Kaushal Vikas Yojana', nameHi:'पीएम कौशल विकास योजना', nameKn:'ಪಿಎಂ ಕೌಶಲ ವಿಕಾಸ ಯೋಜನೆ', nameTe:'PM కౌశల్ వికాస్ యోజన',
    desc:'Free skill training in 40+ sectors with certification and job placement.', descHi:'40+ क्षेत्रों में निःशुल्क कौशल प्रशिक्षण और सर्टिफिकेशन।',
    tag:'Skill', cats:['skill'], eligibility:{ gender:'all', minAge:15, maxAge:45, income:['below1','1to2.5','2.5to5','5to8'] } },
  { name:'Atal Pension Yojana', nameHi:'अटल पेंशन योजना', nameKn:'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ', nameTe:'అటల్ పెన్షన్ యోజన',
    desc:'Guaranteed pension of ₹1,000–₹5,000/month for unorganised sector workers.', descHi:'असंगठित क्षेत्र के लिए ₹1,000–₹5,000/माह गारंटीड पेंशन।',
    tag:'Pension', cats:['pension'], eligibility:{ gender:'all', minAge:18, maxAge:40 } },
  { name:'PM Mudra Yojana', nameHi:'पीएम मुद्रा योजना', nameKn:'ಪಿಎಂ ಮುದ್ರಾ ಯೋಜನೆ', nameTe:'PM ముద్రా యోజన',
    desc:'Loans up to ₹10 Lakh for micro-enterprises and small businesses.', descHi:'माइक्रो उद्यमों के लिए ₹10 लाख तक ऋण।',
    tag:'Startup', cats:['startup'], eligibility:{ gender:'all', minAge:18, maxAge:65 } },
  { name:'Sukanya Samriddhi Yojana', nameHi:'सुकन्या समृद्धि योजना', nameKn:'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ', nameTe:'సుకన్యా సమృద్ధి యోజన',
    desc:'High-interest savings scheme for girl children up to age 10.', descHi:'10 वर्ष तक की बालिकाओं के लिए उच्च ब्याज बचत योजना।',
    tag:'Women', cats:['women'], eligibility:{ gender:'female', minAge:0, maxAge:10 } },
  { name:'PM Ujjwala Yojana', nameHi:'पीएम उज्ज्वला योजना', nameKn:'ಪಿಎಂ ಉಜ್ಜ್ವಲ ಯೋಜನೆ', nameTe:'PM ఉజ్జ్వల యోజన',
    desc:'Free LPG connections to BPL households, especially benefiting women.', descHi:'BPL परिवारों को मुफ्त LPG कनेक्शन।',
    tag:'Women', cats:['women','rural'], eligibility:{ gender:'female', minAge:18, maxAge:70, income:['below1'] } },
  { name:'MGNREGS (MNREGA)', nameHi:'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी', nameKn:'ಮಹಾತ್ಮಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಉದ್ಯೋಗ ಖಾತ್ರಿ', nameTe:'మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ',
    desc:'100 days of guaranteed wage employment per year for rural households.', descHi:'ग्रामीण परिवारों को 100 दिन की गारंटीड मजदूरी।',
    tag:'Rural', cats:['rural','farmer'], eligibility:{ gender:'all', minAge:18, maxAge:100 } },
  { name:'Startup India Scheme', nameHi:'स्टार्टअप इंडिया योजना', nameKn:'ಸ್ಟಾರ್ಟಪ್ ಇಂಡಿಯಾ', nameTe:'స్టార్టప్ ఇండియా',
    desc:'Tax benefits, funding and mentorship for recognised startups.', descHi:'मान्यता प्राप्त स्टार्टअप के लिए कर लाभ और फंडिंग।',
    tag:'Startup', cats:['startup'], eligibility:{ gender:'all', minAge:18, maxAge:60 } },
];

/* ─── SCHEME FINDER ─────────────────────────────── */
function findSchemes(e) {
  e.preventDefault();
  const age    = parseInt(document.getElementById('userAge').value) || 0;
  const gender = document.getElementById('userGender').value;
  const edu    = document.getElementById('userEdu').value;
  const occ    = document.getElementById('userOcc').value;
  const income = document.getElementById('userIncome').value;
  const name   = document.getElementById('userName').value.trim();

  const checkedCats = [...document.querySelectorAll('.cat-check input:checked')].map(i => i.value);

  const matched = SCHEMES.filter(s => {
    const el = s.eligibility;
    if (el.minAge && age < el.minAge) return false;
    if (el.maxAge && age > el.maxAge) return false;
    if (el.gender && el.gender !== 'all' && gender && el.gender !== gender) return false;
    if (el.occupation && occ && !el.occupation.includes(occ)) return false;
    if (el.income && income && !el.income.includes(income)) return false;
    if (checkedCats.length > 0) {
      return s.cats.some(c => checkedCats.includes(c));
    }
    return true;
  });

  const resultsArea = document.getElementById('resultsArea');
  const resultsGrid = document.getElementById('resultsGrid');
  const resultsCount = document.getElementById('resultsCount');

  resultsArea.style.display = 'block';
  const count = matched.length;
  resultsCount.textContent = `Found ${count} schemes matching your profile${name ? ' for ' + name : ''}.`;

  if (matched.length === 0) {
    resultsGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:40px;">
      <i class="fas fa-search" style="font-size:2rem;margin-bottom:16px;display:block;"></i>
      No schemes found for the selected criteria. Try adjusting your selections.
    </div>`;
  } else {
    const nameFn = s => {
      if (currentLang === 'hi' && s.nameHi) return s.nameHi;
      if (currentLang === 'kn' && s.nameKn) return s.nameKn;
      if (currentLang === 'te' && s.nameTe) return s.nameTe;
      return s.name;
    };
    const descFn = s => {
      if (currentLang === 'hi' && s.descHi) return s.descHi;
      return s.desc;
    };
    resultsGrid.innerHTML = matched.map(s => `
      <div class="result-card" onclick="window.open('https://www.india.gov.in','_blank')">
        <h4>${nameFn(s)}</h4>
        <p>${descFn(s)}</p>
        <span class="result-tag">${s.tag}</span>
      </div>
    `).join('');
  }

  const msg = encodeURIComponent(`Hello SamvaadAI! I am ${name||'a citizen'}, age ${age||'NA'}, ${gender||'NA'} gender, ${edu||'NA'} education. I am looking for schemes in categories: ${checkedCats.join(', ')||'all'}. Please guide me.`);
  document.getElementById('waShareBtn').href = `https://wa.me/918123044674?text=${msg}`;

  resultsArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(`✅ Found ${count} schemes for you!`);
}

/* ─── HELP CHAT ─────────────────────────────────── */
function toggleHelpChat() {
  const chat = document.getElementById('helpChat');
  isHelpOpen = !isHelpOpen;
  chat.style.display = isHelpOpen ? 'block' : 'none';
  const badge = document.querySelector('.fab-badge');
  if (isHelpOpen && badge) badge.style.display = 'none';
}

/* ─── TOAST NOTIFICATION ────────────────────────── */
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = 'position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:rgba(0,212,170,0.95);color:#000;padding:12px 24px;border-radius:50px;font-size:0.88rem;font-weight:700;z-index:9999;box-shadow:0 8px 30px rgba(0,0,0,0.3);transition:opacity 0.3s;white-space:nowrap;';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 2800);
}

/* ─── SCROLL TO TOP ─────────────────────────────── */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── NAVBAR SCROLL EFFECT ──────────────────────── */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 60) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

/* ─── ANIMATED TYPING IN WA PREVIEW ────────────── */
let msgIdx = 0;
const waMsgEls = document.querySelectorAll('.wa-msgs .msg');
waMsgEls.forEach(m => m.style.opacity = '0');

function showNextMsg() {
  if (msgIdx < waMsgEls.length) {
    waMsgEls[msgIdx].style.opacity = '1';
    waMsgEls[msgIdx].style.animation = 'popIn 0.5s ease';
    msgIdx++;
    setTimeout(showNextMsg, 1200);
  } else {
    setTimeout(() => {
      waMsgEls.forEach(m => m.style.opacity = '0');
      msgIdx = 0;
      setTimeout(showNextMsg, 800);
    }, 3000);
  }
}
setTimeout(showNextMsg, 1500);

/* ─── SCROLL REVEAL ─────────────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.flow-content, .gallery-card, .about-card, .tech-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
