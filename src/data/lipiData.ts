export type DeepLangCode = 'hi' | 'ml' | 'ta' | 'te' | 'kn' | 'bn' | 'mr';

export interface LocalVariant {
  seed: number;
  personName: string;
  initials: string;
  phone: string;
  upi: string;
  address: {
    line: string;
    area: string;
    city: string;
    state: string;
    pin: string;
  };
  sentence: string;
}

export interface DeepLanguage {
  code: DeepLangCode;
  codeUpper: string;
  name: string;
  nativeName: string;
  glyph: string;
  color: string;
  /** Accessible foreground color verified >= 4.5:1 against `color` */
  textOnColor: string;
  scriptClass: string;
  states: string;
  sampleWord: string;
  signInLine: string;
  signInWas: string;
  labels: {
    continue: string;
    payNow: string;
    deliveryAddress: string;
    orderPlaced: string;
    freeDelivery: string;
    enterOtp: string;
    trackOrder: string;
    addToCart: string;
    checkout: string;
  };
  reviewSample: {
    en: string;
    text: string;
  };
  price: string;
  localitiesSample: string[];
  /** Real multi-seed entries from lipi-data.json (#42, #17, #89) */
  variants: LocalVariant[];
  /** Real longStrings[0] from lipi-data.json for Stress Test mode */
  stressText: string;
}

// All strings, names, addresses, PINs, longStrings, and confidence counts sourced
// directly from pixel-culture/lipi-skill (skills/lipi/references/data/lipi-data.json)
// and the Lipi website kit.
export const DEEP_LANGUAGES: DeepLanguage[] = [
  {
    code: 'hi',
    codeUpper: 'HI',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    glyph: 'हि',
    color: '#E8910C',
    textOnColor: '#17152A',
    scriptClass: 'script-hi',
    states: 'Delhi, UP, Rajasthan, MP, Bihar + 6 more',
    sampleWord: 'स्वागत है',
    signInLine: 'जारी रखने के लिए साइन इन करें',
    signInWas: 'Sign in to continue',
    labels: {
      continue: 'जारी रखें',
      payNow: 'अभी भुगतान करें',
      deliveryAddress: 'डिलीवरी का पता',
      orderPlaced: 'ऑर्डर हो गया',
      freeDelivery: 'मुफ़्त डिलीवरी',
      enterOtp: 'OTP डालें',
      trackOrder: 'ऑर्डर ट्रैक करें',
      addToCart: 'कार्ट में जोड़ें',
      checkout: 'चेकआउट',
    },
    reviewSample: {
      en: 'By continuing, you agree to our terms',
      text: 'जारी रखकर आप हमारी शर्तों से सहमत हैं',
    },
    price: '₹1,29,999',
    localitiesSample: ['रोहिणी', 'साकेत', 'करोल बाग'],
    variants: [
      {
        seed: 42,
        personName: 'आरव शर्मा',
        initials: 'AS',
        phone: '+91 98104 72635',
        upi: 'aaravsharma42@oksbi',
        address: {
          line: 'मकान 42, रोहिणी सेक्टर 7',
          area: 'रोहिणी',
          city: 'दिल्ली',
          state: 'दिल्ली',
          pin: '110085',
        },
        sentence: 'आपका ऑर्डर कल सुबह तक पहुँच जाएगा',
      },
      {
        seed: 17,
        personName: 'प्रिया वर्मा',
        initials: 'PV',
        phone: '+91 94152 38910',
        upi: 'priyaverma17@okicici',
        address: {
          line: 'फ्लैट 5, हज़रतगंज',
          area: 'हज़रतगंज',
          city: 'लखनऊ',
          state: 'उत्तर प्रदेश',
          pin: '226001',
        },
        sentence: 'आज ही के लिए खास ऑफ़र उपलब्ध है',
      },
      {
        seed: 89,
        personName: 'रोहित यादव',
        initials: 'RY',
        phone: '+91 98290 61428',
        upi: 'rohityadav89@paytm',
        address: {
          line: 'मकान 18, मालवीय नगर',
          area: 'मालवीय नगर',
          city: 'जयपुर',
          state: 'राजस्थान',
          pin: '302017',
        },
        sentence: 'कृपया अपना पता एक बार फिर जाँच लें',
      },
    ],
    stressText:
      'आपके द्वारा चुना गया सामान कल शाम तक आपके घर पहुँचा दिया जाएगा, कृपया अपना फ़ोन पास रखें',
  },
  {
    code: 'ml',
    codeUpper: 'ML',
    name: 'Malayalam',
    nativeName: 'മലയാളം',
    glyph: 'മ',
    color: '#2E7D4F',
    textOnColor: '#FFF1D0',
    scriptClass: 'script-ml',
    states: 'Kerala, Lakshadweep, Mahe',
    sampleWord: 'സ്വാഗതം',
    signInLine: 'തുടരാൻ സൈൻ ഇൻ ചെയ്യുക',
    signInWas: 'Sign in to continue',
    labels: {
      continue: 'തുടരുക',
      payNow: 'ഇപ്പോൾ പണമടയ്ക്കുക',
      deliveryAddress: 'ഡെലിവറി വിലാസം',
      orderPlaced: 'ഓർഡർ ചെയ്തു',
      freeDelivery: 'സൗജന്യ ഡെലിവറി',
      enterOtp: 'OTP നൽകുക',
      trackOrder: 'ഓർഡർ ട്രാക്ക് ചെയ്യുക',
      addToCart: 'കാർട്ടിലേക്ക് ചേർക്കുക',
      checkout: 'ചെക്ക്ഔട്ട്',
    },
    reviewSample: {
      en: 'By continuing, you agree to our terms',
      text: 'തുടരുന്നതിലൂടെ നിങ്ങൾ ഞങ്ങളുടെ നിബന്ധനകൾ അംഗീകരിക്കുന്നു',
    },
    price: '₹1,29,999',
    localitiesSample: ['പട്ടം', 'കഴക്കൂട്ടം', 'കവടിയാർ'],
    variants: [
      {
        seed: 42,
        personName: 'അരവിന്ദ് മേനോൻ',
        initials: 'AM',
        phone: '+91 94471 63820',
        upi: 'aravindmenon42@okhdfcbank',
        address: {
          line: 'ഫ്ലാറ്റ് 3B, മറൈൻ ഡ്രൈവ്',
          area: 'എറണാകുളം',
          city: 'കൊച്ചി',
          state: 'കേരളം',
          pin: '682031',
        },
        sentence: 'നിങ്ങളുടെ ഓർഡർ നാളെ രാവിലെ എത്തും',
      },
      {
        seed: 17,
        personName: 'ലക്ഷ്മി നായർ',
        initials: 'LN',
        phone: '+91 98952 47103',
        upi: 'lakshminair17@oksbi',
        address: {
          line: 'വീട്ടുനമ്പർ 14, ഗാന്ധി റോഡ്',
          area: 'പട്ടം',
          city: 'തിരുവനന്തപുരം',
          state: 'കേരളം',
          pin: '695004',
        },
        sentence: 'ഇന്ന് മാത്രം പ്രത്യേക ഓഫർ ലഭ്യമാണ്',
      },
      {
        seed: 89,
        personName: 'മുഹമ്മദ് റാഫി',
        initials: 'MR',
        phone: '+91 94460 85219',
        upi: 'muhammadrafi89@ybl',
        address: {
          line: 'വീട്ടുനമ്പർ 8, ബീച്ച് റോഡ്',
          area: 'കാലിക്കറ്റ്',
          city: 'കോഴിക്കോട്',
          state: 'കേരളം',
          pin: '673032',
        },
        sentence: 'വിലാസം ശരിയാണോ എന്ന് പരിശോധിക്കുക',
      },
    ],
    stressText:
      'നിങ്ങൾ തിരഞ്ഞെടുത്ത സാധനങ്ങൾ നാളെ വൈകുന്നേരത്തോടെ നിങ്ങളുടെ വീട്ടിൽ എത്തിക്കുന്നതാണ്, ദയവായി ഫോൺ അടുത്ത് വയ്ക്കുക',
  },
  {
    code: 'ta',
    codeUpper: 'TA',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    glyph: 'த',
    color: '#C73E2C',
    textOnColor: '#FFF1D0',
    scriptClass: 'script-ta',
    states: 'Tamil Nadu, Puducherry',
    sampleWord: 'வரவேற்கிறோம்',
    signInLine: 'மொபைல் எண்ணுடன் தொடரவும்',
    signInWas: 'Continue with mobile number',
    labels: {
      continue: 'தொடரவும்',
      payNow: 'இப்போது செலுத்தவும்',
      deliveryAddress: 'டெலிவரி முகவரி',
      orderPlaced: 'ஆர்டர் செய்யப்பட்டது',
      freeDelivery: 'இலவச டெலிவரி',
      enterOtp: 'OTP உள்ளிடவும்',
      trackOrder: 'ஆர்டரைக் கண்காணிக்கவும்',
      addToCart: 'கார்டில் சேர்',
      checkout: 'செக்அவுட்',
    },
    reviewSample: {
      en: 'By continuing, you agree to our terms',
      text: 'தொடர்வதன் மூலம் எங்கள் விதிமுறைகளை ஏற்கிறீர்கள்',
    },
    price: '₹1,29,999',
    localitiesSample: ['அண்ணா நகர்', 'வேளச்சேரி', 'தி. நகர்'],
    variants: [
      {
        seed: 42,
        personName: 'அருண் குமார்',
        initials: 'AK',
        phone: '+91 98402 51749',
        upi: 'arunkumar42@okicici',
        address: {
          line: 'வீட்டு எண் 12, அண்ணா சாலை',
          area: 'தேனாம்பேட்டை',
          city: 'சென்னை',
          state: 'தமிழ்நாடு',
          pin: '600018',
        },
        sentence: 'உங்கள் ஆர்டர் நாளை காலை வந்து சேரும்',
      },
      {
        seed: 17,
        personName: 'திவ்யா ராஜன்',
        initials: 'DR',
        phone: '+91 94431 72806',
        upi: 'divyarajan17@okaxis',
        address: {
          line: 'பிளாட் 4, கே.கே. நகர்',
          area: 'கே.கே. நகர்',
          city: 'மதுரை',
          state: 'தமிழ்நாடு',
          pin: '625020',
        },
        sentence: 'இன்று மட்டும் சிறப்பு சலுகை கிடைக்கும்',
      },
      {
        seed: 89,
        personName: 'கார்த்திக் சுப்பிரமணியன்',
        initials: 'KS',
        phone: '+91 98940 31562',
        upi: 'karthiksubra89@oksbi',
        address: {
          line: 'வீட்டு எண் 7, ஆர்.எஸ். புரம்',
          area: 'ஆர்.எஸ். புரம்',
          city: 'கோயம்புத்தூர்',
          state: 'தமிழ்நாடு',
          pin: '641002',
        },
        sentence: 'முகவரி சரியாக உள்ளதா என சரிபார்க்கவும்',
      },
    ],
    stressText:
      'நீங்கள் தேர்ந்தெடுத்த பொருட்கள் நாளை மாலைக்குள் உங்கள் வீட்டிற்கு வந்து சேரும், தயவுசெய்து தொலைபேசியை அருகில் வைத்திருங்கள்',
  },
  {
    code: 'te',
    codeUpper: 'TE',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    glyph: 'తె',
    color: '#0E7C7B',
    textOnColor: '#FFFFFF',
    scriptClass: 'script-te',
    states: 'Andhra Pradesh, Telangana',
    sampleWord: 'స్వాగతం',
    signInLine: 'మొబైల్ నంబర్‌తో కొనసాగించండి',
    signInWas: 'Continue with mobile number',
    labels: {
      continue: 'కొనసాగించండి',
      payNow: 'ఇప్పుడే చెల్లించండి',
      deliveryAddress: 'డెలివరీ చిరునామా',
      orderPlaced: 'ఆర్డర్ పూర్తయింది',
      freeDelivery: 'ఉచిత డెలివరీ',
      enterOtp: 'OTP నమోదు చేయండి',
      trackOrder: 'ఆర్డర్ ట్రాక్ చేయండి',
      addToCart: 'కార్ట్‌కు జోడించండి',
      checkout: 'చెకౌట్',
    },
    reviewSample: {
      en: 'By continuing, you agree to our terms',
      text: 'కొనసాగించడం ద్వారా మా నిబంధనలను అంగీకరిస్తున్నారు',
    },
    price: '₹1,29,999',
    localitiesSample: ['బంజారా హిల్స్', 'మాదాపూర్', 'సికింద్రాబాద్'],
    variants: [
      {
        seed: 42,
        personName: 'శ్రీనివాస్ రావు',
        initials: 'SR',
        phone: '+91 98481 30924',
        upi: 'srinivasrao42@ybl',
        address: {
          line: 'ఇంటి నంబర్ 21, బంజారా హిల్స్',
          area: 'బంజారా హిల్స్',
          city: 'హైదరాబాద్',
          state: 'తెలంగాణ',
          pin: '500034',
        },
        sentence: 'మీ ఆర్డర్ రేపు ఉదయం చేరుతుంది',
      },
      {
        seed: 17,
        personName: 'అనితా రెడ్డి',
        initials: 'AR',
        phone: '+91 99490 61273',
        upi: 'anithareddy17@okhdfcbank',
        address: {
          line: 'ఫ్లాట్ 6, బెంజ్ సర్కిల్',
          area: 'బెంజ్ సర్కిల్',
          city: 'విజయవాడ',
          state: 'ఆంధ్రప్రదేశ్',
          pin: '520010',
        },
        sentence: 'ఈరోజు మాత్రమే ప్రత్యేక ఆఫర్ ఉంది',
      },
      {
        seed: 89,
        personName: 'వెంకట్ కృష్ణ',
        initials: 'VK',
        phone: '+91 94402 85194',
        upi: 'venkatkrishn89@paytm',
        address: {
          line: 'ఇంటి నంబర్ 3, బీచ్ రోడ్',
          area: 'బీచ్ రోడ్',
          city: 'విశాఖపట్నం',
          state: 'ఆంధ్రప్రదేశ్',
          pin: '530003',
        },
        sentence: 'చిరునామా సరిగా ఉందో లేదో చూడండి',
      },
    ],
    stressText:
      'మీరు ఎంచుకున్న వస్తువులు రేపు సాయంత్రంలోగా మీ ఇంటికి చేరుతాయి, దయచేసి ఫోన్ దగ్గర పెట్టుకోండి',
  },
  {
    code: 'kn',
    codeUpper: 'KN',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    glyph: 'ಕ',
    color: '#C9A227',
    textOnColor: '#17152A',
    scriptClass: 'script-kn',
    states: 'Karnataka',
    sampleWord: 'ಸ್ವಾಗತ',
    signInLine: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಮುಂದುವರಿಸಿ',
    signInWas: 'Continue with mobile number',
    labels: {
      continue: 'ಮುಂದುವರಿಸಿ',
      payNow: 'ಈಗ ಪಾವತಿಸಿ',
      deliveryAddress: 'ವಿತರಣಾ ವಿಳಾಸ',
      orderPlaced: 'ಆರ್ಡರ್ ಮಾಡಲಾಗಿದೆ',
      freeDelivery: 'ಉಚಿತ ವಿತರಣೆ',
      enterOtp: 'OTP ನಮೂದಿಸಿ',
      trackOrder: 'ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
      addToCart: 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ',
      checkout: 'ಚೆಕ್‌ಔಟ್',
    },
    reviewSample: {
      en: 'By continuing, you agree to our terms',
      text: 'ಮುಂದುವರಿಸುವ ಮೂಲಕ ನಮ್ಮ ನಿಯಮಗಳನ್ನು ಒಪ್ಪುತ್ತೀರಿ',
    },
    price: '₹1,29,999',
    localitiesSample: ['ಇಂದಿರಾನಗರ', 'ಕೋರಮಂಗಲ', 'ವೈಟ್‌ಫೀಲ್ಡ್'],
    variants: [
      {
        seed: 42,
        personName: 'ಅನಿಲ್ ಕುಮಾರ್',
        initials: 'AK',
        phone: '+91 99002 84163',
        upi: 'anilkumar42@okaxis',
        address: {
          line: 'ಮನೆ ಸಂಖ್ಯೆ 9, ಇಂದಿರಾನಗರ',
          area: 'ಇಂದಿರಾನಗರ',
          city: 'ಬೆಂಗಳೂರು',
          state: 'ಕರ್ನಾಟಕ',
          pin: '560038',
        },
        sentence: 'ನಿಮ್ಮ ಆರ್ಡರ್ ನಾಳೆ ಬೆಳಿಗ್ಗೆ ತಲುಪುತ್ತದೆ',
      },
      {
        seed: 17,
        personName: 'ದೀಪಾ ಶೆಟ್ಟಿ',
        initials: 'DS',
        phone: '+91 94481 53920',
        upi: 'deepashetty17@okicici',
        address: {
          line: 'ಫ್ಲಾಟ್ 2, ಕುವೆಂಪುನಗರ',
          area: 'ಕುವೆಂಪುನಗರ',
          city: 'ಮೈಸೂರು',
          state: 'ಕರ್ನಾಟಕ',
          pin: '570023',
        },
        sentence: 'ಇಂದು ಮಾತ್ರ ವಿಶೇಷ ಕೊಡುಗೆ ಲಭ್ಯವಿದೆ',
      },
      {
        seed: 89,
        personName: 'ರಮೇಶ್ ಗೌಡ',
        initials: 'RG',
        phone: '+91 98452 70318',
        upi: 'rameshgowda89@ybl',
        address: {
          line: 'ಮನೆ ಸಂಖ್ಯೆ 15, ಕದ್ರಿ',
          area: 'ಕದ್ರಿ',
          city: 'ಮಂಗಳೂರು',
          state: 'ಕರ್ನಾಟಕ',
          pin: '575002',
        },
        sentence: 'ವಿಳಾಸ ಸರಿಯಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ',
      },
    ],
    stressText:
      'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ವಸ್ತುಗಳು ನಾಳೆ ಸಂಜೆಯೊಳಗೆ ನಿಮ್ಮ ಮನೆಗೆ ತಲುಪುತ್ತವೆ, ದಯವಿಟ್ಟು ಫೋನ್ ಹತ್ತಿರ ಇಟ್ಟುಕೊಳ್ಳಿ',
  },
  {
    code: 'bn',
    codeUpper: 'BN',
    name: 'Bengali',
    nativeName: 'বাংলা',
    glyph: 'বা',
    color: '#7B5EA7',
    textOnColor: '#FFF1D0',
    scriptClass: 'script-bn',
    states: 'West Bengal, Tripura',
    sampleWord: 'স্বাগতম',
    signInLine: 'মোবাইল নম্বর দিয়ে চালিয়ে যান',
    signInWas: 'Continue with mobile number',
    labels: {
      continue: 'চালিয়ে যান',
      payNow: 'এখনই পেমেন্ট করুন',
      deliveryAddress: 'ডেলিভারির ঠিকানা',
      orderPlaced: 'অর্ডার হয়ে গেছে',
      freeDelivery: 'ফ্রি ডেলিভারি',
      enterOtp: 'OTP দিন',
      trackOrder: 'অর্ডার ট্র্যাক করুন',
      addToCart: 'কার্টে যোগ করুন',
      checkout: 'চেকআউট',
    },
    reviewSample: {
      en: 'By continuing, you agree to our terms',
      text: 'চালিয়ে গেলে আপনি আমাদের শর্তে রাজি হচ্ছেন',
    },
    price: '₹1,29,999',
    localitiesSample: ['সল্টলেক', 'পার্ক স্ট্রিট', 'নিউ টাউন'],
    variants: [
      {
        seed: 42,
        personName: 'অরিন্দম চ্যাটার্জী',
        initials: 'AC',
        phone: '+91 98301 47528',
        upi: 'arindamchatt42@paytm',
        address: {
          line: 'বাড়ি 23, সল্টলেক সেক্টর 5',
          area: 'সল্টলেক',
          city: 'কলকাতা',
          state: 'পশ্চিমবঙ্গ',
          pin: '700091',
        },
        sentence: 'আপনার অর্ডার আগামীকাল সকালে পৌঁছবে',
      },
      {
        seed: 17,
        personName: 'প্রিয়াঙ্কা দাস',
        initials: 'PD',
        phone: '+91 94332 61804',
        upi: 'priyankadas17@oksbi',
        address: {
          line: 'ফ্ল্যাট 4, জি.টি. রোড',
          area: 'শিবপুর',
          city: 'হাওড়া',
          state: 'পশ্চিমবঙ্গ',
          pin: '711102',
        },
        sentence: 'শুধু আজকের জন্য বিশেষ অফার আছে',
      },
      {
        seed: 89,
        personName: 'সৌরভ ব্যানার্জী',
        initials: 'SB',
        phone: '+91 98315 29470',
        upi: 'souravbanerj89@okhdfcbank',
        address: {
          line: 'বাড়ি 11, সেবক রোড',
          area: 'সেবক রোড',
          city: 'শিলিগুড়ি',
          state: 'পশ্চিমবঙ্গ',
          pin: '734001',
        },
        sentence: 'ঠিকানাটি ঠিক আছে কিনা দেখে নিন',
      },
    ],
    stressText:
      'আপনার বেছে নেওয়া জিনিসপত্র আগামীকাল সন্ধ্যার মধ্যে আপনার বাড়িতে পৌঁছে যাবে, অনুগ্রহ করে ফোনটি কাছে রাখুন',
  },
  {
    code: 'mr',
    codeUpper: 'MR',
    name: 'Marathi',
    nativeName: 'मराठी',
    glyph: 'म',
    color: '#E86A17',
    textOnColor: '#17152A',
    scriptClass: 'script-mr',
    states: 'Maharashtra, Goa',
    sampleWord: 'स्वागत आहे',
    signInLine: 'मोबाईल नंबरने सुरू ठेवा',
    signInWas: 'Continue with mobile number',
    labels: {
      continue: 'सुरू ठेवा',
      payNow: 'आत्ताच पैसे भरा',
      deliveryAddress: 'डिलिव्हरीचा पत्ता',
      orderPlaced: 'ऑर्डर झाली',
      freeDelivery: 'मोफत डिलिव्हरी',
      enterOtp: 'OTP टाका',
      trackOrder: 'ऑर्डर ट्रॅक करा',
      addToCart: 'कार्टमध्ये टाका',
      checkout: 'चेकआउट',
    },
    reviewSample: {
      en: 'By continuing, you agree to our terms',
      text: 'सुरू ठेवून तुम्ही आमच्या अटी मान्य करता',
    },
    price: '₹1,29,999',
    localitiesSample: ['कोरेगाव पार्क', 'हिंजवडी', 'बाणेर'],
    variants: [
      {
        seed: 42,
        personName: 'स्नेहा पाटील',
        initials: 'SP',
        phone: '+91 98220 59417',
        upi: 'snehapatil42@okhdfcbank',
        address: {
          line: 'घर क्रमांक 6, कोथरूड',
          area: 'कोथरूड',
          city: 'पुणे',
          state: 'महाराष्ट्र',
          pin: '411038',
        },
        sentence: 'तुमची ऑर्डर उद्या सकाळी पोहोचेल',
      },
      {
        seed: 17,
        personName: 'रोहन देशपांडे',
        initials: 'RD',
        phone: '+91 94221 73058',
        upi: 'rohandeshpan17@okaxis',
        address: {
          line: 'फ्लॅट 12, अंधेरी पश्चिम',
          area: 'अंधेरी',
          city: 'मुंबई',
          state: 'महाराष्ट्र',
          pin: '400053',
        },
        sentence: 'फक्त आजच्यासाठी खास ऑफर आहे',
      },
      {
        seed: 89,
        personName: 'प्राजक्ता जाधव',
        initials: 'PJ',
        phone: '+91 98233 41682',
        upi: 'prajaktajadh89@upi',
        address: {
          line: 'घर क्रमांक 4, धरमपेठ',
          area: 'धरमपेठ',
          city: 'नागपूर',
          state: 'महाराष्ट्र',
          pin: '440010',
        },
        sentence: 'पत्ता बरोबर आहे का ते तपासा',
      },
    ],
    stressText:
      'तुम्ही निवडलेल्या वस्तू उद्या संध्याकाळपर्यंत तुमच्या घरी पोहोचतील, कृपया फोन जवळ ठेवा',
  },
];

export interface ScheduledLanguage {
  name: string;
  nativeName: string;
  script: string;
  scriptClass: string;
  states: string;
  status: 'deep' | 'planned';
  code?: DeepLangCode;
  rtl?: boolean;
}

// All 22 scheduled Indian languages from lipi-skill india-overview.md
export const SCHEDULED_LANGUAGES: ScheduledLanguage[] = [
  { name: 'Hindi', nativeName: 'हिन्दी', script: 'Devanagari', scriptClass: 'script-hi', states: 'Delhi, UP, Rajasthan, MP, Bihar + 6', status: 'deep', code: 'hi' },
  { name: 'Malayalam', nativeName: 'മലയാളം', script: 'Malayalam', scriptClass: 'script-ml', states: 'Kerala, Lakshadweep, Mahe', status: 'deep', code: 'ml' },
  { name: 'Tamil', nativeName: 'தமிழ்', script: 'Tamil', scriptClass: 'script-ta', states: 'Tamil Nadu, Puducherry', status: 'deep', code: 'ta' },
  { name: 'Telugu', nativeName: 'తెలుగు', script: 'Telugu', scriptClass: 'script-te', states: 'Andhra Pradesh, Telangana', status: 'deep', code: 'te' },
  { name: 'Kannada', nativeName: 'ಕನ್ನಡ', script: 'Kannada', scriptClass: 'script-kn', states: 'Karnataka', status: 'deep', code: 'kn' },
  { name: 'Bengali', nativeName: 'বাংলা', script: 'Bengali', scriptClass: 'script-bn', states: 'West Bengal, Tripura', status: 'deep', code: 'bn' },
  { name: 'Marathi', nativeName: 'मराठी', script: 'Devanagari', scriptClass: 'script-mr', states: 'Maharashtra, Goa', status: 'deep', code: 'mr' },
  { name: 'Assamese', nativeName: 'অসমীয়া', script: 'Bengali-Assamese', scriptClass: 'script-bn', states: 'Assam', status: 'planned' },
  { name: 'Bodo', nativeName: 'बड़ो', script: 'Devanagari', scriptClass: 'script-hi', states: 'Assam (Bodoland)', status: 'planned' },
  { name: 'Dogri', nativeName: 'डोगरी', script: 'Devanagari', scriptClass: 'script-hi', states: 'Jammu and Kashmir', status: 'planned' },
  { name: 'Gujarati', nativeName: 'ગુજરાતી', script: 'Gujarati', scriptClass: 'script-gu', states: 'Gujarat, DNH & DD', status: 'planned' },
  { name: 'Kashmiri', nativeName: 'کٲشیر', script: 'Perso-Arabic, Devanagari', scriptClass: 'script-ar', states: 'Jammu and Kashmir', status: 'planned', rtl: true },
  { name: 'Konkani', nativeName: 'कोंकणी', script: 'Devanagari', scriptClass: 'script-hi', states: 'Goa, coastal KA & MH', status: 'planned' },
  { name: 'Maithili', nativeName: 'मैथिली', script: 'Devanagari', scriptClass: 'script-hi', states: 'Bihar (Mithila), Jharkhand', status: 'planned' },
  { name: 'Manipuri', nativeName: 'মৈতৈলোন্', script: 'Meetei Mayek, Bengali', scriptClass: 'script-bn', states: 'Manipur', status: 'planned' },
  { name: 'Nepali', nativeName: 'नेपाली', script: 'Devanagari', scriptClass: 'script-hi', states: 'Sikkim, Darjeeling', status: 'planned' },
  { name: 'Odia', nativeName: 'ଓଡ଼ିଆ', script: 'Odia', scriptClass: 'script-or', states: 'Odisha', status: 'planned' },
  { name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', scriptClass: 'script-pa', states: 'Punjab, Chandigarh, Haryana, Delhi', status: 'planned' },
  { name: 'Sanskrit', nativeName: 'संस्कृतम्', script: 'Devanagari', scriptClass: 'script-hi', states: 'Uttarakhand, pan-India', status: 'planned' },
  { name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', script: 'Ol Chiki', scriptClass: 'script-olck', states: 'Jharkhand, WB, Odisha, Assam', status: 'planned' },
  { name: 'Sindhi', nativeName: 'سنڌي', script: 'Perso-Arabic, Devanagari', scriptClass: 'script-ar', states: 'Gujarat, Maharashtra, Rajasthan', status: 'planned', rtl: true },
  { name: 'Urdu', nativeName: 'اردو', script: 'Perso-Arabic (RTL)', scriptClass: 'script-ar', states: 'J&K, Telangana, UP, Bihar, Delhi', status: 'planned', rtl: true },
];

export const KEPT_LOANWORDS = [
  'OTP',
  'UPI',
  'delivery',
  'cart',
  'recharge',
  'wallet',
  'cashback',
];

// Real phrasebook counts from pixel-culture/lipi-figma (src/lib/phrasebook.ts);
// pixel-culture/lipi-skill (lipi-data.json) currently holds the 614-entry snapshot.
export const PHRASEBOOK_STATS = {
  total: 1028,
  skillSynced: 614,
  categories: 21,
  standard: 702,
  good: 282,
  needsReview: 44,
  deepPacks: 7,
  plannedPacks: 15,
  scheduledTotal: 22,
};

export const LIPI_LINKS = {
  org: 'https://github.com/pixel-culture',
  figmaRepo: 'https://github.com/pixel-culture/lipi-figma',
  figmaContributing: 'https://github.com/pixel-culture/lipi-figma/blob/main/CONTRIBUTING.md',
  skillRepo: 'https://github.com/pixel-culture/lipi-skill',
  skillContributing: 'https://github.com/pixel-culture/lipi-skill/blob/main/CONTRIBUTING.md',
  goodFirstIssues: 'https://github.com/pixel-culture/lipi-skill/labels/good%20first%20issue',
  nativeReviewIssues: 'https://github.com/pixel-culture/lipi-skill/labels/native-review',
  languagePackIssues: 'https://github.com/pixel-culture/lipi-skill/labels/language-pack',
  newIssue: 'https://github.com/pixel-culture/lipi-skill/issues/new/choose',
  figmaCreatives: 'https://www.figma.com/design/xEgicn6oSDdJfw6g1G76Lm',
  supportEmail: 'mailto:to.nandhukrishna@gmail.com',
  supportAddress: 'to.nandhukrishna@gmail.com',
};

export function isDeepLangCode(value: string | null): value is DeepLangCode {
  return (
    value === 'hi' ||
    value === 'ml' ||
    value === 'ta' ||
    value === 'te' ||
    value === 'kn' ||
    value === 'bn' ||
    value === 'mr'
  );
}

export function getLangByCode(code: DeepLangCode): DeepLanguage {
  return DEEP_LANGUAGES.find((l) => l.code === code) ?? DEEP_LANGUAGES[0];
}
