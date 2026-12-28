/* Help (VROQO assistant) — built-in multilingual helper (no server). Data: window.CARS, window.VSPALL, window.VSG */
(function () {
  var WA = 'https://wa.me/919625775563?text=';
  var MM = { "14": 350, "16": 400, "18": 450, "19": 475, "20": 500, "21": 525, "22": 550, "24": 600, "26": 650 };
  var SIZES = Object.keys(MM);
  var AMZ = function (a) { return 'https://www.amazon.in/dp/' + a; };

  /* ---------- language ---------- */
  var SCRIPTS = [['ta', /[஀-௿]/], ['te', /[ఀ-౿]/], ['kn', /[ಀ-೿]/], ['ml', /[ഀ-ൿ]/],
    ['bn', /[ঀ-৿]/], ['gu', /[઀-૿]/], ['pa', /[਀-੿]/], ['hi', /[ऀ-ॿ]/]];
  var HINGLISH = /\b(kya|hai|hain|kaise|kaisa|kitna|kitne|kitni|mera|meri|mere|mujhe|gaadi|gadi|chahiye|batao|bata|kab|wapas|lagana|lagaye|kaha|kahan|karna|karu|kar|nahi|nhi|haan|bhai|ji|aur|ke|ki|ka|liye|wala|wali|milega|aayega|ayega|paise|daam|kimat|keemat)\b/i;
  function detect(t) {
    for (var i = 0; i < SCRIPTS.length; i++) if (SCRIPTS[i][1].test(t)) return SCRIPTS[i][0];
    return HINGLISH.test(t) ? 'hn' : 'en';
  }
  var navLang = (navigator.language || 'en').slice(0, 2);
  var lang = ['hi', 'ta', 'te', 'kn', 'ml', 'bn', 'gu', 'pa'].indexOf(navLang) >= 0 ? navLang : 'en';
  if (navLang === 'mr') lang = 'hi';

  /* ---------- texts ---------- */
  var T = {
    hello: {
      en: "Hi! I'm VROQO's assistant 👋 Tell me your car (e.g. \"Swift 2019\" or \"Creta\") and I'll give you the exact wiper sizes and price.",
      hn: "Namaste! Main VROQO ka assistant hoon 👋 Apni gaadi ka naam batao (jaise \"Swift 2019\" ya \"Creta\"), main exact wiper size aur price bata dunga.",
      hi: "नमस्ते! मैं VROQO असिस्टेंट हूँ 👋 अपनी गाड़ी का नाम बताइए (जैसे \"Swift 2019\" या \"Creta\"), मैं सही वाइपर साइज़ और कीमत बता दूँगा।",
      ta: "வணக்கம்! நான் VROQO உதவியாளர் 👋 உங்கள் காரின் பெயரைச் சொல்லுங்கள் (எ.கா. \"Swift 2019\"), சரியான வைப்பர் அளவும் விலையும் சொல்கிறேன்.",
      te: "నమస్తే! నేను VROQO అసిస్టెంట్ 👋 మీ కారు పేరు చెప్పండి (ఉదా. \"Swift 2019\"), సరైన వైపర్ సైజు మరియు ధర చెబుతాను.",
      kn: "ನಮಸ್ಕಾರ! ನಾನು VROQO ಸಹಾಯಕ 👋 ನಿಮ್ಮ ಕಾರಿನ ಹೆಸರು ಹೇಳಿ (ಉದಾ. \"Swift 2019\"), ಸರಿಯಾದ ವೈಪರ್ ಅಳತೆ ಮತ್ತು ಬೆಲೆ ತಿಳಿಸುತ್ತೇನೆ.",
      ml: "നമസ്കാരം! ഞാൻ VROQO അസിസ്റ്റന്റ് 👋 നിങ്ങളുടെ കാറിന്റെ പേര് പറയൂ (ഉദാ. \"Swift 2019\"), ശരിയായ വൈപ്പർ അളവും വിലയും പറയാം.",
      bn: "নমস্কার! আমি VROQO সহকারী 👋 আপনার গাড়ির নাম বলুন (যেমন \"Swift 2019\"), সঠিক ওয়াইপার সাইজ আর দাম জানিয়ে দেব।",
      gu: "નમસ્તે! હું VROQO આસિસ્ટન્ટ છું 👋 તમારી કારનું નામ કહો (જેમ કે \"Swift 2019\"), યોગ્ય વાઇપર સાઇઝ અને કિંમત જણાવીશ.",
      pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ VROQO ਸਹਾਇਕ ਹਾਂ 👋 ਆਪਣੀ ਗੱਡੀ ਦਾ ਨਾਮ ਦੱਸੋ (ਜਿਵੇਂ \"Swift 2019\"), ਮੈਂ ਸਹੀ ਵਾਈਪਰ ਸਾਈਜ਼ ਤੇ ਕੀਮਤ ਦੱਸਾਂਗਾ।"
    },
    car: {
      en: "Wipers for {car}:\n• Driver side (right): {d}″ ({dm} mm)\n• Passenger side (left): {p}″ ({pm} mm)\nPair price ₹768 (MRP ₹1,398).",
      hn: "{car} ke liye wipers:\n• Driver side (right): {d}″ ({dm} mm)\n• Passenger side (left): {p}″ ({pm} mm)\nPair ka price ₹768 (MRP ₹1,398).",
      hi: "{car} के लिए वाइपर:\n• ड्राइवर साइड (दायाँ): {d}″ ({dm} mm)\n• पैसेंजर साइड (बायाँ): {p}″ ({pm} mm)\nजोड़ी की कीमत ₹768 (MRP ₹1,398)।",
      ta: "{car} காருக்கான வைப்பர்கள்:\n• டிரைவர் பக்கம்: {d}″ ({dm} mm)\n• பயணி பக்கம்: {p}″ ({pm} mm)\nஜோடி விலை ₹768 (MRP ₹1,398).",
      te: "{car} కోసం వైపర్లు:\n• డ్రైవర్ వైపు: {d}″ ({dm} mm)\n• ప్యాసెంజర్ వైపు: {p}″ ({pm} mm)\nజత ధర ₹768 (MRP ₹1,398).",
      kn: "{car} ಕಾರಿಗೆ ವೈಪರ್‌ಗಳು:\n• ಚಾಲಕನ ಬದಿ: {d}″ ({dm} mm)\n• ಪ್ರಯಾಣಿಕರ ಬದಿ: {p}″ ({pm} mm)\nಜೋಡಿ ಬೆಲೆ ₹768 (MRP ₹1,398).",
      ml: "{car} കാറിനുള്ള വൈപ്പറുകൾ:\n• ഡ്രൈവർ സൈഡ്: {d}″ ({dm} mm)\n• പാസഞ്ചർ സൈഡ്: {p}″ ({pm} mm)\nജോഡി വില ₹768 (MRP ₹1,398).",
      bn: "{car}-এর ওয়াইপার:\n• ড্রাইভার সাইড: {d}″ ({dm} mm)\n• যাত্রী সাইড: {p}″ ({pm} mm)\nজোড়ার দাম ₹768 (MRP ₹1,398)।",
      gu: "{car} માટે વાઇપર:\n• ડ્રાઇવર સાઇડ: {d}″ ({dm} mm)\n• પેસેન્જર સાઇડ: {p}″ ({pm} mm)\nજોડીની કિંમત ₹768 (MRP ₹1,398).",
      pa: "{car} ਲਈ ਵਾਈਪਰ:\n• ਡਰਾਈਵਰ ਸਾਈਡ: {d}″ ({dm} mm)\n• ਯਾਤਰੀ ਸਾਈਡ: {p}″ ({pm} mm)\nਜੋੜੇ ਦੀ ਕੀਮਤ ₹768 (MRP ₹1,398)।"
    },
    carSingle: {
      en: "{car} uses a single wiper: {d}″ ({dm} mm). Price ₹558 (MRP ₹699).",
      hn: "{car} mein ek hi wiper lagta hai: {d}″ ({dm} mm). Price ₹558 (MRP ₹699).",
      hi: "{car} में एक ही वाइपर लगता है: {d}″ ({dm} mm). कीमत ₹558 (MRP ₹699)।",
      ta: "{car} காருக்கு ஒரே வைப்பர்: {d}″ ({dm} mm). விலை ₹558 (MRP ₹699).",
      te: "{car}కి ఒకే వైపర్: {d}″ ({dm} mm). ధర ₹558 (MRP ₹699).",
      kn: "{car}ಗೆ ಒಂದೇ ವೈಪರ್: {d}″ ({dm} mm). ಬೆಲೆ ₹558 (MRP ₹699).",
      ml: "{car}-ന് ഒരു വൈപ്പർ മാത്രം: {d}″ ({dm} mm). വില ₹558 (MRP ₹699).",
      bn: "{car}-এ একটাই ওয়াইপার: {d}″ ({dm} mm)। দাম ₹558 (MRP ₹699)।",
      gu: "{car}માં એક જ વાઇપર: {d}″ ({dm} mm). કિંમત ₹558 (MRP ₹699).",
      pa: "{car} ਵਿੱਚ ਇੱਕੋ ਵਾਈਪਰ: {d}″ ({dm} mm). ਕੀਮਤ ₹558 (MRP ₹699)।"
    },
    which: {
      en: "Which {name} do you have?", hn: "Aapki kaun si {name} hai?", hi: "आपकी कौन-सी {name} है?",
      ta: "உங்களிடம் எந்த {name}?", te: "మీ దగ్గర ఏ {name} ఉంది?", kn: "ನಿಮ್ಮದು ಯಾವ {name}?", ml: "നിങ്ങളുടെ {name} ഏതാണ്?",
      bn: "আপনার কোন {name}?", gu: "તમારી કઈ {name} છે?", pa: "ਤੁਹਾਡੀ ਕਿਹੜੀ {name} ਹੈ?"
    },
    pair: {
      en: "{d}″ + {p}″ pair ({dm} mm + {pm} mm), set of 2 — ₹768 (MRP ₹1,398).", hn: "{d}″ + {p}″ ka pair ({dm} mm + {pm} mm), 2 wipers — ₹768 (MRP ₹1,398).",
      hi: "{d}″ + {p}″ जोड़ी ({dm} mm + {pm} mm), 2 वाइपर — ₹768 (MRP ₹1,398)।", ta: "{d}″ + {p}″ ஜோடி ({dm} mm + {pm} mm) — ₹768 (MRP ₹1,398).",
      te: "{d}″ + {p}″ జత ({dm} mm + {pm} mm) — ₹768 (MRP ₹1,398).", kn: "{d}″ + {p}″ ಜೋಡಿ ({dm} mm + {pm} mm) — ₹768 (MRP ₹1,398).",
      ml: "{d}″ + {p}″ ജോഡി ({dm} mm + {pm} mm) — ₹768 (MRP ₹1,398).", bn: "{d}″ + {p}″ জোড়া ({dm} mm + {pm} mm) — ₹768 (MRP ₹1,398)।",
      gu: "{d}″ + {p}″ જોડી ({dm} mm + {pm} mm) — ₹768 (MRP ₹1,398).", pa: "{d}″ + {p}″ ਜੋੜਾ ({dm} mm + {pm} mm) — ₹768 (MRP ₹1,398)।"
    },
    nopair: {
      en: "We don't have a {d}″ + {p}″ pair listed yet. You can buy two single blades (₹558 each), or WhatsApp us and we'll help.",
      hn: "{d}″ + {p}″ ka pair abhi listed nahi hai. Aap do single blade le sakte ho (₹558 each), ya WhatsApp karo — hum help karenge.",
      hi: "{d}″ + {p}″ की जोड़ी अभी उपलब्ध नहीं है। आप दो सिंगल ब्लेड ले सकते हैं (₹558 प्रत्येक), या WhatsApp करें।",
      ta: "{d}″ + {p}″ ஜோடி இப்போது இல்லை. இரண்டு தனி வைப்பர்கள் வாங்கலாம் (ஒவ்வொன்றும் ₹558), அல்லது WhatsApp செய்யுங்கள்.",
      te: "{d}″ + {p}″ జత ఇప్పుడు లేదు. రెండు సింగిల్ బ్లేడ్లు కొనవచ్చు (ఒక్కోటి ₹558), లేదా WhatsApp చేయండి.",
      kn: "{d}″ + {p}″ ಜೋಡಿ ಈಗ ಲಭ್ಯವಿಲ್ಲ. ಎರಡು ಸಿಂಗಲ್ ಬ್ಲೇಡ್ ಖರೀದಿಸಿ (ತಲಾ ₹558), ಅಥವಾ WhatsApp ಮಾಡಿ.",
      ml: "{d}″ + {p}″ ജോഡി ഇപ്പോൾ ഇല്ല. രണ്ട് സിംഗിൾ ബ്ലേഡ് വാങ്ങാം (ഓരോന്നും ₹558), അല്ലെങ്കിൽ WhatsApp ചെയ്യൂ.",
      bn: "{d}″ + {p}″ জোড়া এখন নেই। দুটো সিঙ্গেল ব্লেড নিতে পারেন (প্রতিটি ₹558), বা WhatsApp করুন।",
      gu: "{d}″ + {p}″ જોડી હજુ ઉપલબ્ધ નથી. બે સિંગલ બ્લેડ લઈ શકો (દરેક ₹558), અથવા WhatsApp કરો.",
      pa: "{d}″ + {p}″ ਜੋੜਾ ਅਜੇ ਨਹੀਂ ਹੈ। ਦੋ ਸਿੰਗਲ ਬਲੇਡ ਲੈ ਸਕਦੇ ਹੋ (ਹਰੇਕ ₹558), ਜਾਂ WhatsApp ਕਰੋ।"
    },
    single: {
      en: "{d}″ ({dm} mm) single frameless wiper — ₹558 (MRP ₹699).", hn: "{d}″ ({dm} mm) single frameless wiper — ₹558 (MRP ₹699).",
      hi: "{d}″ ({dm} mm) सिंगल फ्रेमलेस वाइपर — ₹558 (MRP ₹699)।", ta: "{d}″ ({dm} mm) தனி ஃப்ரேம்லெஸ் வைப்பர் — ₹558 (MRP ₹699).",
      te: "{d}″ ({dm} mm) సింగిల్ ఫ్రేమ్‌లెస్ వైపర్ — ₹558 (MRP ₹699).", kn: "{d}″ ({dm} mm) ಸಿಂಗಲ್ ಫ್ರೇಮ್‌ಲೆಸ್ ವೈಪರ್ — ₹558 (MRP ₹699).",
      ml: "{d}″ ({dm} mm) സിംഗിൾ ഫ്രെയിംലെസ് വൈപ്പർ — ₹558 (MRP ₹699).", bn: "{d}″ ({dm} mm) সিঙ্গেল ফ্রেমলেস ওয়াইপার — ₹558 (MRP ₹699)।",
      gu: "{d}″ ({dm} mm) સિંગલ ફ્રેમલેસ વાઇપર — ₹558 (MRP ₹699).", pa: "{d}″ ({dm} mm) ਸਿੰਗਲ ਫ੍ਰੇਮਲੈੱਸ ਵਾਈਪਰ — ₹558 (MRP ₹699)।"
    },
    price: {
      en: "Prices:\n• Pair for your car (set of 2): ₹768 (MRP ₹1,398)\n• Single blade, any size 14″–26″: ₹558 (MRP ₹699)\nFree delivery. Pay here by UPI or card.",
      hn: "Price:\n• Aapki gaadi ka pair (2 wipers): ₹768 (MRP ₹1,398)\n• Single blade, koi bhi size 14″–26″: ₹558 (MRP ₹699)\nDelivery free hai. Yahin UPI ya card se pay karo.",
      hi: "कीमत:\n• आपकी गाड़ी की जोड़ी (2 वाइपर): ₹768 (MRP ₹1,398)\n• सिंगल ब्लेड, कोई भी साइज़ 14″–26″: ₹558 (MRP ₹699)\nडिलीवरी मुफ़्त। यहीं UPI या कार्ड से भुगतान करें।",
      ta: "விலை:\n• உங்கள் காருக்கான ஜோடி: ₹768 (MRP ₹1,398)\n• தனி வைப்பர் (14″–26″): ₹558 (MRP ₹699)\nடெலிவரி இலவசம். இங்கேயே UPI அல்லது கார்டு மூலம் பணம் செலுத்தலாம்.",
      te: "ధరలు:\n• మీ కారుకు జత: ₹768 (MRP ₹1,398)\n• సింగిల్ బ్లేడ్ (14″–26″): ₹558 (MRP ₹699)\nడెలివరీ ఉచితం. ఇక్కడే UPI లేదా కార్డ్‌తో చెల్లించండి.",
      kn: "ಬೆಲೆಗಳು:\n• ನಿಮ್ಮ ಕಾರಿಗೆ ಜೋಡಿ: ₹768 (MRP ₹1,398)\n• ಸಿಂಗಲ್ ಬ್ಲೇಡ್ (14″–26″): ₹558 (MRP ₹699)\nಡೆಲಿವರಿ ಉಚಿತ. ಇಲ್ಲಿಯೇ UPI ಅಥವಾ ಕಾರ್ಡ್ ಮೂಲಕ ಪಾವತಿಸಿ.",
      ml: "വില:\n• നിങ്ങളുടെ കാറിനുള്ള ജോഡി: ₹768 (MRP ₹1,398)\n• സിംഗിൾ ബ്ലേഡ് (14″–26″): ₹558 (MRP ₹699)\nഡെലിവറി സൗജന്യം. ഇവിടെത്തന്നെ UPI അല്ലെങ്കിൽ കാർഡ് വഴി പണമടയ്ക്കാം.",
      bn: "দাম:\n• আপনার গাড়ির জোড়া: ₹768 (MRP ₹1,398)\n• সিঙ্গেল ব্লেড (14″–26″): ₹558 (MRP ₹699)\nডেলিভারি ফ্রি। এখানেই UPI বা কার্ডে পেমেন্ট করুন।",
      gu: "કિંમત:\n• તમારી કાર માટે જોડી: ₹768 (MRP ₹1,398)\n• સિંગલ બ્લેડ (14″–26″): ₹558 (MRP ₹699)\nડિલિવરી મફત. અહીં જ UPI અથવા કાર્ડથી ચુકવણી કરો.",
      pa: "ਕੀਮਤ:\n• ਤੁਹਾਡੀ ਗੱਡੀ ਲਈ ਜੋੜਾ: ₹768 (MRP ₹1,398)\n• ਸਿੰਗਲ ਬਲੇਡ (14″–26″): ₹558 (MRP ₹699)\nਡਿਲੀਵਰੀ ਮੁਫ਼ਤ। ਇੱਥੇ ਹੀ UPI ਜਾਂ ਕਾਰਡ ਨਾਲ ਭੁਗਤਾਨ ਕਰੋ।"
    },
    measure: {
      en: "How to measure: lift the wiper arm and measure the rubber blade end to end with a tape. 600 mm = 24″, 550 mm = 22″, 500 mm = 20″, 450 mm = 18″, 400 mm = 16″, 350 mm = 14″. The driver side (right) is usually the longer one. Easiest: just tell me your car name!",
      hn: "Size kaise naapein: wiper arm uthao aur rubber blade ko ek end se doosre end tak tape se naapo. 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″. Driver side (right) wala lamba hota hai. Sabse aasaan: bas gaadi ka naam batao!",
      hi: "साइज़ कैसे नापें: वाइपर आर्म उठाइए और रबर ब्लेड को एक सिरे से दूसरे सिरे तक टेप से नापिए। 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″। ड्राइवर साइड (दायाँ) लंबा होता है। सबसे आसान: बस गाड़ी का नाम बताइए!",
      ta: "அளவிடுவது எப்படி: வைப்பர் கையைத் தூக்கி, ரப்பர் பிளேடை ஒரு முனையிலிருந்து மறுமுனை வரை அளவிடுங்கள். 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″. எளிதான வழி: காரின் பெயரைச் சொல்லுங்கள்!",
      te: "కొలవడం ఎలా: వైపర్ ఆర్మ్ ఎత్తి, రబ్బర్ బ్లేడ్‌ను ఒక చివర నుండి మరో చివర వరకు కొలవండి. 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″. సులభమైన మార్గం: కారు పేరు చెప్పండి!",
      kn: "ಅಳೆಯುವುದು ಹೇಗೆ: ವೈಪರ್ ಆರ್ಮ್ ಎತ್ತಿ, ರಬ್ಬರ್ ಬ್ಲೇಡ್ ಅನ್ನು ಒಂದು ತುದಿಯಿಂದ ಇನ್ನೊಂದು ತುದಿಯವರೆಗೆ ಅಳೆಯಿರಿ. 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″. ಸುಲಭ ದಾರಿ: ಕಾರಿನ ಹೆಸರು ಹೇಳಿ!",
      ml: "അളക്കുന്ന വിധം: വൈപ്പർ ആം ഉയർത്തി റബ്ബർ ബ്ലേഡ് ഒരറ്റം മുതൽ മറ്റേയറ്റം വരെ അളക്കുക. 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″. എളുപ്പവഴി: കാറിന്റെ പേര് പറയൂ!",
      bn: "কীভাবে মাপবেন: ওয়াইপার আর্ম তুলে রাবার ব্লেড এক প্রান্ত থেকে অন্য প্রান্ত পর্যন্ত মাপুন। 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″। সবচেয়ে সহজ: গাড়ির নাম বলুন!",
      gu: "કેવી રીતે માપવું: વાઇપર આર્મ ઉપાડો અને રબર બ્લેડ એક છેડેથી બીજા છેડા સુધી માપો. 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″. સૌથી સરળ: કારનું નામ કહો!",
      pa: "ਕਿਵੇਂ ਮਾਪੀਏ: ਵਾਈਪਰ ਆਰਮ ਚੁੱਕੋ ਅਤੇ ਰਬੜ ਬਲੇਡ ਨੂੰ ਇੱਕ ਸਿਰੇ ਤੋਂ ਦੂਜੇ ਤੱਕ ਮਾਪੋ। 600 mm = 24″, 550 = 22″, 500 = 20″, 450 = 18″, 400 = 16″, 350 = 14″। ਸਭ ਤੋਂ ਆਸਾਨ: ਗੱਡੀ ਦਾ ਨਾਮ ਦੱਸੋ!"
    },
    fit: {
      en: "Fitting takes about 5 minutes, no tools:\n1. Lift the arm, press the clip and slide the old blade out.\n2. Slide the clear green safety strip off the new rubber.\n3. Slide the VROQO blade onto the hook until it clicks.\n4. Lower the arm and run the wipers once to check.\nFits U-hook / J-hook arms (most Indian cars).",
      hn: "Lagana sirf 5 minute ka kaam hai, koi tool nahi:\n1. Arm uthao, clip dabao aur purana blade nikalo.\n2. Naye rubber se green safety strip lambai mein slide karke nikalo.\n3. VROQO blade ko hook par slide karo jab tak 'click' na ho.\n4. Arm neeche karo aur ek baar wiper chala ke check karo.\nU-hook / J-hook arms par fit hota hai (zyada tar Indian cars).",
      hi: "लगाना सिर्फ़ 5 मिनट का काम है, कोई टूल नहीं:\n1. आर्म उठाइए, क्लिप दबाइए और पुराना ब्लेड निकालिए।\n2. नए रबर से हरी सुरक्षा पट्टी लंबाई में सरकाकर निकालिए।\n3. VROQO ब्लेड को हुक पर 'क्लिक' होने तक सरकाइए।\n4. आर्म नीचे करके एक बार वाइपर चलाकर देखिए।\nU-हुक / J-हुक आर्म पर फिट होता है।",
      ta: "பொருத்த 5 நிமிடம் போதும், கருவி தேவையில்லை:\n1. கையைத் தூக்கி, கிளிப்பை அழுத்தி பழைய பிளேடை எடுக்கவும்.\n2. புதிய ரப்பரில் உள்ள பாதுகாப்பு ஸ்ட்ரிப்பை அகற்றவும்.\n3. 'கிளிக்' சத்தம் வரும் வரை ஹூக்கில் சொருகவும்.\n4. ஒருமுறை ஓட்டிப் பார்க்கவும்.\nU-hook / J-hook கைகளுக்குப் பொருந்தும்.",
      te: "అమర్చడానికి 5 నిమిషాలు చాలు, టూల్స్ అవసరం లేదు:\n1. ఆర్మ్ ఎత్తి, క్లిప్ నొక్కి పాత బ్లేడ్ తీయండి.\n2. కొత్త రబ్బర్‌పై ఉన్న ప్రొటెక్టివ్ స్ట్రిప్ తీసేయండి.\n3. 'క్లిక్' అయ్యే వరకు హుక్‌పై జారండి.\n4. ఒకసారి వైపర్ నడిపి చూడండి.\nU-hook / J-hook ఆర్మ్స్‌కు సరిపోతుంది.",
      kn: "ಅಳವಡಿಸಲು 5 ನಿಮಿಷ ಸಾಕು, ಉಪಕರಣ ಬೇಡ:\n1. ಆರ್ಮ್ ಎತ್ತಿ, ಕ್ಲಿಪ್ ಒತ್ತಿ ಹಳೆಯ ಬ್ಲೇಡ್ ತೆಗೆಯಿರಿ.\n2. ಹೊಸ ರಬ್ಬರ್ ಮೇಲಿನ ರಕ್ಷಣಾ ಪಟ್ಟಿ ತೆಗೆಯಿರಿ.\n3. 'ಕ್ಲಿಕ್' ಆಗುವವರೆಗೆ ಹುಕ್‌ಗೆ ಸೇರಿಸಿ.\n4. ಒಮ್ಮೆ ವೈಪರ್ ಚಲಾಯಿಸಿ ನೋಡಿ.\nU-hook / J-hook ಆರ್ಮ್‌ಗಳಿಗೆ ಹೊಂದುತ್ತದೆ.",
      ml: "ഘടിപ്പിക്കാൻ 5 മിനിറ്റ് മതി, ടൂൾ വേണ്ട:\n1. ആം ഉയർത്തി ക്ലിപ്പ് അമർത്തി പഴയ ബ്ലേഡ് ഊരുക.\n2. പുതിയ റബ്ബറിലെ സംരക്ഷണ സ്ട്രിപ്പ് നീക്കുക.\n3. 'ക്ലിക്' ആകും വരെ ഹുക്കിൽ കയറ്റുക.\n4. ഒരിക്കൽ വൈപ്പർ ഓടിച്ചു നോക്കുക.\nU-hook / J-hook ആമുകൾക്ക് യോജിക്കും.",
      bn: "লাগাতে মাত্র 5 মিনিট, কোনো টুল লাগে না:\n1. আর্ম তুলে, ক্লিপ চেপে পুরনো ব্লেড খুলুন।\n2. নতুন রাবারের পাতলা প্রোটেক্টিভ স্ট্রিপ সরান।\n3. 'ক্লিক' না হওয়া পর্যন্ত হুকে ঢোকান।\n4. একবার ওয়াইপার চালিয়ে দেখুন।\nU-hook / J-hook আর্মে ফিট হয়।",
      gu: "લગાવવામાં માત્ર 5 મિનિટ, કોઈ સાધન નહીં:\n1. આર્મ ઉપાડો, ક્લિપ દબાવી જૂનું બ્લેડ કાઢો.\n2. નવા રબર પરની પાતળી સુરક્ષા પટ્ટી કાઢો.\n3. 'ક્લિક' થાય ત્યાં સુધી હૂક પર સરકાવો.\n4. એક વાર વાઇપર ચલાવી તપાસો.\nU-hook / J-hook આર્મ પર ફિટ થાય છે.",
      pa: "ਲਗਾਉਣ ਵਿੱਚ ਸਿਰਫ਼ 5 ਮਿੰਟ, ਕੋਈ ਟੂਲ ਨਹੀਂ:\n1. ਆਰਮ ਚੁੱਕੋ, ਕਲਿੱਪ ਦਬਾ ਕੇ ਪੁਰਾਣਾ ਬਲੇਡ ਕੱਢੋ।\n2. ਨਵੇਂ ਰਬੜ ਤੋਂ ਪਤਲੀ ਸੁਰੱਖਿਆ ਪੱਟੀ ਹਟਾਓ।\n3. 'ਕਲਿੱਕ' ਹੋਣ ਤੱਕ ਹੁੱਕ ਤੇ ਚੜ੍ਹਾਓ।\n4. ਇੱਕ ਵਾਰ ਵਾਈਪਰ ਚਲਾ ਕੇ ਵੇਖੋ।\nU-hook / J-hook ਆਰਮ ਤੇ ਫਿੱਟ ਹੁੰਦਾ ਹੈ।"
    },
    returns: {
      en: "Ordered here on vroqo.in: if the size is wrong, or the parcel is damaged, tell us on WhatsApp within 48 hours of delivery with your order number and a photo. We replace a wrong size with the right one. Ordered on Amazon? Use Your Orders on Amazon.",
      hn: "vroqo.in par order kiya hai: size galat ho ya parcel damaged ho, to delivery ke 48 ghante ke andar order number aur photo ke saath WhatsApp karo. Galat size hum sahi size se badal denge. Amazon par order kiya hai to Amazon ke Your Orders mein jao.",
      hi: "vroqo.in पर ऑर्डर किया है: साइज़ गलत हो या पार्सल खराब हो, तो डिलीवरी के 48 घंटे के अंदर ऑर्डर नंबर और फोटो के साथ WhatsApp करें। गलत साइज़ हम सही साइज़ से बदल देंगे। Amazon पर ऑर्डर किया है तो Amazon के Your Orders में जाएँ।",
      ta: "vroqo.in-ல் ஆர்டர் செய்திருந்தால்: அளவு தவறாக இருந்தால், டெலிவரி ஆன 48 மணி நேரத்திற்குள் ஆர்டர் எண் மற்றும் புகைப்படத்துடன் WhatsApp செய்யுங்கள். சரியான அளவை மாற்றித் தருவோம். Amazon ஆர்டருக்கு Amazon Your Orders-ஐப் பார்க்கவும்.",
      te: "vroqo.in లో ఆర్డర్ చేస్తే: సైజు తప్పుగా ఉంటే, డెలివరీ అయిన 48 గంటల్లోపు ఆర్డర్ నంబర్, ఫోటోతో WhatsApp చేయండి. సరైన సైజుతో మార్చి ఇస్తాం. Amazon ఆర్డర్ అయితే Amazon Your Orders చూడండి.",
      kn: "vroqo.in ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿದ್ದರೆ: ಸೈಜ್ ತಪ್ಪಾಗಿದ್ದರೆ, ಡೆಲಿವರಿಯಾದ 48 ಗಂಟೆಯೊಳಗೆ ಆರ್ಡರ್ ಸಂಖ್ಯೆ ಮತ್ತು ಫೋಟೋ ಜೊತೆ WhatsApp ಮಾಡಿ. ಸರಿಯಾದ ಸೈಜ್ ಬದಲಿಸಿ ಕೊಡುತ್ತೇವೆ. Amazon ಆರ್ಡರ್ ಆದರೆ Amazon Your Orders ನೋಡಿ.",
      ml: "vroqo.in-ൽ ഓർഡർ ചെയ്തതാണെങ്കിൽ: സൈസ് തെറ്റാണെങ്കിൽ, ഡെലിവറി കഴിഞ്ഞ് 48 മണിക്കൂറിനുള്ളിൽ ഓർഡർ നമ്പറും ഫോട്ടോയും സഹിതം WhatsApp ചെയ്യൂ. ശരിയായ സൈസ് മാറ്റിത്തരും. Amazon ഓർഡറിന് Amazon Your Orders നോക്കുക.",
      bn: "vroqo.in-এ অর্ডার করলে: সাইজ ভুল হলে ডেলিভারির 48 ঘণ্টার মধ্যে অর্ডার নম্বর ও ছবি সহ WhatsApp করুন। আমরা সঠিক সাইজ বদলে দেব। Amazon-এ অর্ডার করলে Amazon Your Orders দেখুন।",
      gu: "vroqo.in પર ઓર્ડર કર્યો હોય તો: સાઇઝ ખોટી હોય તો ડિલિવરીના 48 કલાકમાં ઓર્ડર નંબર અને ફોટો સાથે WhatsApp કરો. અમે સાચી સાઇઝ બદલી આપીશું. Amazon ઓર્ડર માટે Amazon Your Orders જુઓ.",
      pa: "vroqo.in ਤੇ ਆਰਡਰ ਕੀਤਾ ਹੈ ਤਾਂ: ਸਾਈਜ਼ ਗਲਤ ਹੋਵੇ ਤਾਂ ਡਿਲੀਵਰੀ ਦੇ 48 ਘੰਟਿਆਂ ਅੰਦਰ ਆਰਡਰ ਨੰਬਰ ਅਤੇ ਫੋਟੋ ਨਾਲ WhatsApp ਕਰੋ। ਅਸੀਂ ਸਹੀ ਸਾਈਜ਼ ਬਦਲ ਦੇਵਾਂਗੇ। Amazon ਆਰਡਰ ਲਈ Amazon Your Orders ਵੇਖੋ।"
    },
    delivery: {
      en: "Delivery is free and takes up to 6 working days, anywhere in India. Pay here by UPI or card. Want cash on delivery? Buy the same wipers from our Amazon store.",
      hn: "Delivery free hai aur 6 working days ke andar ho jati hai, poore India mein. Yahin UPI ya card se pay karo. Cash on delivery chahiye to yahi wipers hamare Amazon store se lo.",
      hi: "डिलीवरी मुफ़्त है और 6 कार्य दिवस के अंदर हो जाती है, पूरे भारत में। यहीं UPI या कार्ड से भुगतान करें। कैश ऑन डिलीवरी चाहिए तो यही वाइपर हमारे Amazon स्टोर से लें।",
      ta: "டெலிவரி இலவசம்; இந்தியா முழுவதும் 6 வேலை நாட்களுக்குள் கிடைக்கும். இங்கே UPI அல்லது கார்டு மூலம் செலுத்தலாம். Cash on delivery வேண்டுமென்றால் எங்கள் Amazon ஸ்டோரில் வாங்கலாம்.",
      te: "డెలివరీ ఉచితం; భారతదేశం అంతటా 6 పని దినాల్లోపు వస్తుంది. ఇక్కడే UPI లేదా కార్డ్‌తో చెల్లించండి. Cash on delivery కావాలంటే మా Amazon స్టోర్‌లో కొనండి.",
      kn: "ಡೆಲಿವರಿ ಉಚಿತ; ಭಾರತದಾದ್ಯಂತ 6 ಕೆಲಸದ ದಿನಗಳೊಳಗೆ ತಲುಪುತ್ತದೆ. ಇಲ್ಲಿಯೇ UPI ಅಥವಾ ಕಾರ್ಡ್ ಮೂಲಕ ಪಾವತಿಸಿ. Cash on delivery ಬೇಕಿದ್ದರೆ ನಮ್ಮ Amazon ಸ್ಟೋರ್‌ನಲ್ಲಿ ಖರೀದಿಸಿ.",
      ml: "ഡെലിവറി സൗജന്യം; ഇന്ത്യയിൽ എവിടെയും 6 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ കിട്ടും. ഇവിടെ UPI അല്ലെങ്കിൽ കാർഡ് വഴി പണമടയ്ക്കാം. Cash on delivery വേണമെങ്കിൽ ഞങ്ങളുടെ Amazon സ്റ്റോറിൽ നിന്ന് വാങ്ങാം.",
      bn: "ডেলিভারি ফ্রি; সারা ভারতে 6 কর্মদিবসের মধ্যে পৌঁছায়। এখানেই UPI বা কার্ডে পেমেন্ট করুন। Cash on delivery চাইলে আমাদের Amazon স্টোর থেকে কিনুন।",
      gu: "ડિલિવરી મફત; આખા ભારતમાં 6 કામકાજના દિવસમાં મળે છે. અહીં જ UPI અથવા કાર્ડથી ચુકવણી કરો. Cash on delivery જોઈએ તો અમારા Amazon સ્ટોરમાંથી ખરીદો.",
      pa: "ਡਿਲੀਵਰੀ ਮੁਫ਼ਤ; ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ 6 ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਅੰਦਰ ਮਿਲਦੀ ਹੈ। ਇੱਥੇ ਹੀ UPI ਜਾਂ ਕਾਰਡ ਨਾਲ ਭੁਗਤਾਨ ਕਰੋ। Cash on delivery ਚਾਹੀਦੀ ਹੈ ਤਾਂ ਸਾਡੇ Amazon ਸਟੋਰ ਤੋਂ ਖਰੀਦੋ।"
    },
    order: {
      en: "Ordered here on vroqo.in: open Track order and enter your mobile number and order number. Ordered on Amazon: open Your Orders in the Amazon app. Stuck? WhatsApp us your order number.",
      hn: "vroqo.in par order kiya hai: Track order kholo aur mobile number + order number daalo. Amazon par order kiya hai: Amazon app mein Your Orders kholo. Help chahiye to order number WhatsApp karo.",
      hi: "vroqo.in पर ऑर्डर किया है: Track order खोलें और मोबाइल नंबर व ऑर्डर नंबर डालें। Amazon पर किया है: Amazon ऐप में Your Orders खोलें। मदद चाहिए तो ऑर्डर नंबर WhatsApp करें।",
      ta: "vroqo.in ஆர்டர்: Track order-ஐத் திறந்து மொபைல் எண், ஆர்டர் எண் கொடுக்கவும். Amazon ஆர்டர்: Amazon app → Your Orders. உதவிக்கு ஆர்டர் எண்ணுடன் WhatsApp செய்யுங்கள்.",
      te: "vroqo.in ఆర్డర్: Track order తెరిచి మొబైల్ నంబర్, ఆర్డర్ నంబర్ ఇవ్వండి. Amazon ఆర్డర్: Amazon app → Your Orders. సహాయం కోసం ఆర్డర్ నంబర్‌తో WhatsApp చేయండి.",
      kn: "vroqo.in ಆರ್ಡರ್: Track order ತೆರೆದು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ, ಆರ್ಡರ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ. Amazon ಆರ್ಡರ್: Amazon app → Your Orders. ಸಹಾಯಕ್ಕೆ ಆರ್ಡರ್ ಸಂಖ್ಯೆ ಜೊತೆ WhatsApp ಮಾಡಿ.",
      ml: "vroqo.in ഓർഡർ: Track order തുറന്ന് മൊബൈൽ നമ്പറും ഓർഡർ നമ്പറും നൽകുക. Amazon ഓർഡർ: Amazon app → Your Orders. സഹായത്തിന് ഓർഡർ നമ്പർ സഹിതം WhatsApp ചെയ്യൂ.",
      bn: "vroqo.in অর্ডার: Track order খুলে মোবাইল নম্বর ও অর্ডার নম্বর দিন। Amazon অর্ডার: Amazon app → Your Orders। সাহায্যের জন্য অর্ডার নম্বর সহ WhatsApp করুন।",
      gu: "vroqo.in ઓર્ડર: Track order ખોલીને મોબાઇલ નંબર અને ઓર્ડર નંબર નાખો. Amazon ઓર્ડર: Amazon app → Your Orders. મદદ માટે ઓર્ડર નંબર સાથે WhatsApp કરો.",
      pa: "vroqo.in ਆਰਡਰ: Track order ਖੋਲ੍ਹੋ ਅਤੇ ਮੋਬਾਈਲ ਨੰਬਰ ਤੇ ਆਰਡਰ ਨੰਬਰ ਪਾਓ। Amazon ਆਰਡਰ: Amazon app → Your Orders। ਮਦਦ ਲਈ ਆਰਡਰ ਨੰਬਰ ਨਾਲ WhatsApp ਕਰੋ।"
    },
    quality: {
      en: "VROQO frameless blades have a curved one-piece spine that presses the rubber evenly along the whole glass — so you get a clean, streak-free and quiet wipe, even in heavy monsoon rain. No metal joints to rust or clog with dust, and they stay pressed to the glass at highway speed. Change wipers every 6–12 months, or sooner if they streak or squeak.",
      hn: "VROQO frameless blades ka curved one-piece spine rubber ko poore glass par barabar dabata hai — isliye wipe saaf, bina streak aur bina awaaz hota hai, heavy baarish mein bhi. Koi metal joint nahi jo zang lage ya dhool phase, aur highway speed par bhi glass se chipka rehta hai. Wipers har 6–12 mahine mein badlo.",
      hi: "VROQO फ्रेमलेस ब्लेड का घुमावदार एक-पीस स्पाइन रबर को पूरे शीशे पर बराबर दबाता है — इसलिए भारी बारिश में भी साफ़, बिना धारियों और बिना आवाज़ के वाइप होता है। धातु के जोड़ नहीं, इसलिए जंग या धूल की समस्या नहीं। हर 6–12 महीने में वाइपर बदलें।",
      ta: "VROQO ஃப்ரேம்லெஸ் பிளேடின் வளைந்த ஒரே-துண்டு அமைப்பு ரப்பரை முழு கண்ணாடியிலும் சமமாக அழுத்துகிறது — கனமழையிலும் தெளிவான, சத்தமில்லாத துடைப்பு. 6–12 மாதங்களுக்கு ஒருமுறை மாற்றுங்கள்.",
      te: "VROQO ఫ్రేమ్‌లెస్ బ్లేడ్ యొక్క వంపు ఒకే-ముక్క స్పైన్ రబ్బర్‌ను గాజు మొత్తం మీద సమానంగా నొక్కుతుంది — భారీ వర్షంలోనూ శుభ్రమైన, శబ్దం లేని వైప్. 6–12 నెలలకు ఒకసారి మార్చండి.",
      kn: "VROQO ಫ್ರೇಮ್‌ಲೆಸ್ ಬ್ಲೇಡ್‌ನ ವಕ್ರ ಒಂದೇ-ತುಂಡು ಸ್ಪೈನ್ ರಬ್ಬರ್ ಅನ್ನು ಗಾಜಿನ ಮೇಲೆ ಸಮವಾಗಿ ಒತ್ತುತ್ತದೆ — ಭಾರೀ ಮಳೆಯಲ್ಲೂ ಸ್ವಚ್ಛ, ಶಬ್ದವಿಲ್ಲದ ಒರೆಸುವಿಕೆ. 6–12 ತಿಂಗಳಿಗೊಮ್ಮೆ ಬದಲಿಸಿ.",
      ml: "VROQO ഫ്രെയിംലെസ് ബ്ലേഡിന്റെ വളഞ്ഞ ഒറ്റ-പീസ് സ്പൈൻ റബ്ബറിനെ ഗ്ലാസിലുടനീളം തുല്യമായി അമർത്തുന്നു — കനത്ത മഴയിലും വ്യക്തവും ശബ്ദമില്ലാത്തതുമായ തുടയ്ക്കൽ. 6–12 മാസത്തിലൊരിക്കൽ മാറ്റുക.",
      bn: "VROQO ফ্রেমলেস ব্লেডের বাঁকা এক-পিস স্পাইন রাবারকে পুরো কাঁচে সমানভাবে চাপ দেয় — ভারী বৃষ্টিতেও পরিষ্কার, নিঃশব্দ মোছা। 6–12 মাস পর পর বদলান।",
      gu: "VROQO ફ્રેમલેસ બ્લેડની વળાંકવાળી એક-પીસ સ્પાઇન રબરને આખા કાચ પર સરખું દબાવે છે — ભારે વરસાદમાં પણ સ્વચ્છ, અવાજ વગર વાઇપ. દર 6–12 મહિને બદલો.",
      pa: "VROQO ਫ੍ਰੇਮਲੈੱਸ ਬਲੇਡ ਦੀ ਮੁੜੀ ਹੋਈ ਇੱਕ-ਪੀਸ ਸਪਾਈਨ ਰਬੜ ਨੂੰ ਪੂਰੇ ਸ਼ੀਸ਼ੇ ਤੇ ਬਰਾਬਰ ਦਬਾਉਂਦੀ ਹੈ — ਭਾਰੀ ਮੀਂਹ ਵਿੱਚ ਵੀ ਸਾਫ਼, ਬਿਨਾਂ ਆਵਾਜ਼। ਹਰ 6–12 ਮਹੀਨੇ ਬਦਲੋ।"
    },
    side: {
      en: "In India the driver sits on the right, so the driver-side wiper is the right one — usually the longer blade. The passenger (left) side is shorter. Our car pages list both sizes for you.",
      hn: "India mein driver right side baithta hai, isliye driver side wiper right wala hota hai — aam taur par lamba. Passenger (left) side wala chhota hota hai.",
      hi: "भारत में ड्राइवर दाईं ओर बैठता है, इसलिए ड्राइवर साइड वाइपर दायाँ होता है — आमतौर पर लंबा। पैसेंजर (बाईं) साइड छोटी होती है।",
      ta: "இந்தியாவில் டிரைவர் வலது பக்கம் அமர்வதால் டிரைவர் பக்க வைப்பர் வலதுபுறம் — பொதுவாக நீளமானது.", te: "భారతదేశంలో డ్రైవర్ కుడివైపు కూర్చుంటారు, కాబట్టి డ్రైవర్ వైపు వైపర్ కుడివైపు — సాధారణంగా పొడవైనది.",
      kn: "ಭಾರತದಲ್ಲಿ ಚಾಲಕ ಬಲಬದಿ ಕುಳಿತುಕೊಳ್ಳುತ್ತಾರೆ, ಹಾಗಾಗಿ ಚಾಲಕನ ಬದಿಯ ವೈಪರ್ ಬಲಬದಿ — ಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದ.", ml: "ഇന്ത്യയിൽ ഡ്രൈവർ വലതുവശത്ത് ഇരിക്കുന്നതിനാൽ ഡ്രൈവർ സൈഡ് വൈപ്പർ വലതുവശത്താണ് — സാധാരണയായി നീളമുള്ളത്.",
      bn: "ভারতে ড্রাইভার ডানদিকে বসেন, তাই ড্রাইভার সাইড ওয়াইপার ডানদিকেরটা — সাধারণত লম্বা।", gu: "ભારતમાં ડ્રાઇવર જમણી બાજુ બેસે છે, તેથી ડ્રાઇવર સાઇડ વાઇપર જમણી બાજુનું — સામાન્ય રીતે લાંબું.",
      pa: "ਭਾਰਤ ਵਿੱਚ ਡਰਾਈਵਰ ਸੱਜੇ ਪਾਸੇ ਬੈਠਦਾ ਹੈ, ਇਸ ਲਈ ਡਰਾਈਵਰ ਸਾਈਡ ਵਾਈਪਰ ਸੱਜੇ ਵਾਲਾ — ਆਮ ਤੌਰ ਤੇ ਲੰਬਾ।"
    },
    rear: {
      en: "Right now we make front windshield wipers only. Rear wipers are not available yet.", hn: "Abhi hum sirf front windshield wipers banate hain. Rear wiper abhi available nahi hai.",
      hi: "अभी हम सिर्फ़ फ्रंट विंडशील्ड वाइपर बनाते हैं। रियर वाइपर अभी उपलब्ध नहीं है।", ta: "இப்போது முன் கண்ணாடி வைப்பர்கள் மட்டுமே. பின்புற வைப்பர் இல்லை.",
      te: "ప్రస్తుతం ముందు విండ్‌షీల్డ్ వైపర్లు మాత్రమే. వెనుక వైపర్ ఇంకా లేదు.", kn: "ಈಗ ಮುಂಭಾಗದ ವೈಪರ್‌ಗಳು ಮಾತ್ರ. ಹಿಂಭಾಗದ ವೈಪರ್ ಇನ್ನೂ ಇಲ್ಲ.",
      ml: "ഇപ്പോൾ മുൻ വിൻഡ്‌ഷീൽഡ് വൈപ്പറുകൾ മാത്രം. പിൻ വൈപ്പർ ലഭ്യമല്ല.", bn: "এখন শুধু সামনের উইন্ডশিল্ড ওয়াইপার। পেছনের ওয়াইপার এখনো নেই।",
      gu: "હાલ ફક્ત આગળના વિન્ડશીલ્ડ વાઇપર. પાછળનું વાઇપર હજુ નથી.", pa: "ਹੁਣੇ ਸਿਰਫ਼ ਅੱਗੇ ਵਾਲੇ ਵਾਈਪਰ। ਪਿੱਛੇ ਵਾਲਾ ਵਾਈਪਰ ਅਜੇ ਨਹੀਂ।"
    },
    human: {
      en: "Sure! Tap below to chat with our team on WhatsApp ({num}).", hn: "Bilkul! Neeche tap karke hamari team se WhatsApp par baat karo ({num}).",
      hi: "ज़रूर! नीचे टैप करके हमारी टीम से WhatsApp पर बात करें ({num})।", ta: "நிச்சயம்! எங்கள் குழுவுடன் WhatsApp-ல் பேச கீழே தட்டவும் ({num}).",
      te: "తప్పకుండా! మా టీమ్‌తో WhatsApp లో మాట్లాడటానికి క్రింద నొక్కండి ({num}).", kn: "ಖಂಡಿತ! ನಮ್ಮ ತಂಡದೊಂದಿಗೆ WhatsApp ನಲ್ಲಿ ಮಾತನಾಡಲು ಕೆಳಗೆ ಒತ್ತಿ ({num}).",
      ml: "തീർച്ചയായും! ഞങ്ങളുടെ ടീമുമായി WhatsApp-ൽ സംസാരിക്കാൻ താഴെ ടാപ്പ് ചെയ്യൂ ({num}).", bn: "অবশ্যই! আমাদের টিমের সঙ্গে WhatsApp-এ কথা বলতে নিচে ট্যাপ করুন ({num})।",
      gu: "ચોક્કસ! અમારી ટીમ સાથે WhatsApp પર વાત કરવા નીચે ટેપ કરો ({num}).", pa: "ਜ਼ਰੂਰ! ਸਾਡੀ ਟੀਮ ਨਾਲ WhatsApp ਤੇ ਗੱਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਟੈਪ ਕਰੋ ({num})।"
    },
    nocar: {
      en: "I couldn't find that car in our list yet. Send us your car name and model year on WhatsApp — or measure your current wipers and use \"Pair by size\".",
      hn: "Yeh gaadi abhi hamari list mein nahi mili. WhatsApp par gaadi ka naam aur model year bhejo — ya purane wipers naap kar \"Pair by size\" use karo.",
      hi: "यह गाड़ी अभी हमारी सूची में नहीं मिली। WhatsApp पर गाड़ी का नाम और मॉडल वर्ष भेजें — या पुराने वाइपर नापकर \"Pair by size\" चुनें।",
      ta: "அந்த கார் எங்கள் பட்டியலில் இல்லை. கார் பெயரும் ஆண்டும் WhatsApp-ல் அனுப்புங்கள் — அல்லது வைப்பரை அளந்து \"Pair by size\" பயன்படுத்துங்கள்.",
      te: "ఆ కారు మా జాబితాలో లేదు. కారు పేరు, సంవత్సరం WhatsApp లో పంపండి — లేదా వైపర్ కొలిచి \"Pair by size\" ఉపయోగించండి.",
      kn: "ಆ ಕಾರು ನಮ್ಮ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ. ಕಾರಿನ ಹೆಸರು, ವರ್ಷ WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ — ಅಥವಾ ವೈಪರ್ ಅಳೆದು \"Pair by size\" ಬಳಸಿ.",
      ml: "ആ കാർ ഞങ്ങളുടെ ലിസ്റ്റിൽ ഇല്ല. കാറിന്റെ പേരും വർഷവും WhatsApp-ൽ അയയ്ക്കൂ — അല്ലെങ്കിൽ വൈപ്പർ അളന്ന് \"Pair by size\" ഉപയോഗിക്കൂ.",
      bn: "গাড়িটি আমাদের তালিকায় পাইনি। গাড়ির নাম ও মডেল বছর WhatsApp-এ পাঠান — অথবা ওয়াইপার মেপে \"Pair by size\" ব্যবহার করুন।",
      gu: "તે કાર અમારી યાદીમાં નથી. કારનું નામ અને વર્ષ WhatsApp પર મોકલો — અથવા વાઇપર માપીને \"Pair by size\" વાપરો.",
      pa: "ਉਹ ਗੱਡੀ ਸਾਡੀ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਮਿਲੀ। ਗੱਡੀ ਦਾ ਨਾਮ ਤੇ ਸਾਲ WhatsApp ਤੇ ਭੇਜੋ — ਜਾਂ ਵਾਈਪਰ ਮਾਪ ਕੇ \"Pair by size\" ਵਰਤੋ।"
    },
    askcar: {
      en: "Type your car name and year, e.g. \"Swift 2019\", \"Creta\" or \"Nexon\".", hn: "Gaadi ka naam aur saal likho, jaise \"Swift 2019\", \"Creta\" ya \"Nexon\".",
      hi: "गाड़ी का नाम और साल लिखें, जैसे \"Swift 2019\", \"Creta\" या \"Nexon\"।", ta: "காரின் பெயரும் ஆண்டும் எழுதுங்கள், எ.கா. \"Swift 2019\".",
      te: "కారు పేరు, సంవత్సరం రాయండి, ఉదా. \"Swift 2019\".", kn: "ಕಾರಿನ ಹೆಸರು ಮತ್ತು ವರ್ಷ ಬರೆಯಿರಿ, ಉದಾ. \"Swift 2019\".", ml: "കാറിന്റെ പേരും വർഷവും എഴുതൂ, ഉദാ. \"Swift 2019\".",
      bn: "গাড়ির নাম ও সাল লিখুন, যেমন \"Swift 2019\"।", gu: "કારનું નામ અને વર્ષ લખો, જેમ કે \"Swift 2019\".", pa: "ਗੱਡੀ ਦਾ ਨਾਮ ਤੇ ਸਾਲ ਲਿਖੋ, ਜਿਵੇਂ \"Swift 2019\"।"
    },
    thanks: {
      en: "You're welcome! Drive safe 🚗✨", hn: "Welcome ji! Safe drive karo 🚗✨", hi: "आपका स्वागत है! सुरक्षित चलाइए 🚗✨", ta: "நன்றி! பாதுகாப்பாக ஓட்டுங்கள் 🚗✨",
      te: "స్వాగతం! జాగ్రత్తగా నడపండి 🚗✨", kn: "ಸ್ವಾಗತ! ಸುರಕ್ಷಿತವಾಗಿ ಚಲಾಯಿಸಿ 🚗✨", ml: "സ്വാഗതം! സുരക്ഷിതമായി ഓടിക്കൂ 🚗✨", bn: "স্বাগতম! নিরাপদে চালান 🚗✨",
      gu: "આપનું સ્વાગત છે! સલામત ચલાવો 🚗✨", pa: "ਜੀ ਆਇਆਂ ਨੂੰ! ਸੁਰੱਖਿਅਤ ਚਲਾਓ 🚗✨"
    },
    fallback: {
      en: "I can help with: wiper size for your car, price, size pairs, single blades, fitting, measuring, returns and delivery. Try typing your car name, like \"Nexon\" or \"Baleno 2020\".",
      hn: "Main in cheezon mein help kar sakta hoon: aapki gaadi ka wiper size, price, size pair, single blade, fitting, naapna, return aur delivery. Gaadi ka naam likho, jaise \"Nexon\" ya \"Baleno 2020\".",
      hi: "मैं इनमें मदद कर सकता हूँ: आपकी गाड़ी का वाइपर साइज़, कीमत, साइज़ जोड़ी, सिंगल ब्लेड, लगाना, नापना, रिटर्न और डिलीवरी। गाड़ी का नाम लिखें, जैसे \"Nexon\"।",
      ta: "நான் உதவக்கூடியவை: உங்கள் காரின் வைப்பர் அளவு, விலை, ஜோடி, தனி வைப்பர், பொருத்துதல், அளவிடுதல், திருப்பி அனுப்புதல், டெலிவரி. காரின் பெயரை எழுதுங்கள், எ.கா. \"Nexon\".",
      te: "నేను సహాయం చేయగలవి: మీ కారు వైపర్ సైజు, ధర, జత, సింగిల్ బ్లేడ్, అమర్చడం, కొలవడం, రిటర్న్, డెలివరీ. కారు పేరు రాయండి, ఉదా. \"Nexon\".",
      kn: "ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ: ನಿಮ್ಮ ಕಾರಿನ ವೈಪರ್ ಅಳತೆ, ಬೆಲೆ, ಜೋಡಿ, ಸಿಂಗಲ್ ಬ್ಲೇಡ್, ಅಳವಡಿಕೆ, ಅಳೆಯುವುದು, ರಿಟರ್ನ್, ಡೆಲಿವರಿ. ಕಾರಿನ ಹೆಸರು ಬರೆಯಿರಿ, ಉದಾ. \"Nexon\".",
      ml: "എനിക്ക് സഹായിക്കാനാകുന്നത്: കാറിന്റെ വൈപ്പർ അളവ്, വില, ജോഡി, സിംഗിൾ ബ്ലേഡ്, ഘടിപ്പിക്കൽ, അളക്കൽ, റിട്ടേൺ, ഡെലിവറി. കാറിന്റെ പേര് എഴുതൂ, ഉദാ. \"Nexon\".",
      bn: "আমি সাহায্য করতে পারি: আপনার গাড়ির ওয়াইপার সাইজ, দাম, জোড়া, সিঙ্গেল ব্লেড, লাগানো, মাপা, রিটার্ন ও ডেলিভারি। গাড়ির নাম লিখুন, যেমন \"Nexon\"।",
      gu: "હું મદદ કરી શકું: તમારી કારની વાઇપર સાઇઝ, કિંમત, જોડી, સિંગલ બ્લેડ, લગાવવું, માપવું, રિટર્ન અને ડિલિવરી. કારનું નામ લખો, જેમ કે \"Nexon\".",
      pa: "ਮੈਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ: ਤੁਹਾਡੀ ਗੱਡੀ ਦਾ ਵਾਈਪਰ ਸਾਈਜ਼, ਕੀਮਤ, ਜੋੜਾ, ਸਿੰਗਲ ਬਲੇਡ, ਲਗਾਉਣਾ, ਮਾਪਣਾ, ਵਾਪਸੀ ਤੇ ਡਿਲੀਵਰੀ। ਗੱਡੀ ਦਾ ਨਾਮ ਲਿਖੋ, ਜਿਵੇਂ \"Nexon\"।"
    }
  };
  /* Direct checkout: an Amazon ASIN -> the same item in our own shop (shop-catalog.js). shop.js handles [data-buy]. */
  function buyBtns(asin) {
    var S = window.VSHOP || {}, id = null, k;
    for (k in S) if (S[k].a === asin) { id = k; break; }
    var amz = { t: id ? 'Cash on delivery? Amazon' : BTN.buy, href: AMZ(asin), amz: 1 };
    return id ? [{ t: 'Buy now', buy: id }, amz] : [amz];
  }
  var BTN = { buy: 'Buy on Amazon', view: 'See details', wa: 'Talk to a human (WhatsApp)', size: 'Pair by size' };
  function tx(key, vars, lg) { var s = (T[key][lg || lang] || T[key].en); for (var k in (vars || {})) s = s.split('{' + k + '}').join(vars[k]); return s; }

  /* ---------- intents ---------- */
  var KW = {
    thanks: /\b(thanks|thank you|thx|ty|shukriya|dhanyavad|dhanyawad)\b|धन्यवाद|शुक्रिया|நன்றி|ధన్యవాద|ಧನ್ಯವಾದ|നന്ദി|ধন্যবাদ|આભાર|ਧੰਨਵਾਦ/i,
    human: /\b(human|agent|person|call|phone|whatsapp|contact|number|talk|baat|support|customer care)\b|बात|संपर्क|பேச|మాట్లాడ|ಮಾತನಾಡ|സംസാര|কথা|વાત|ਗੱਲ/i,
    order: /\b(track|tracking|where is my order|order status|my order|mera order|order kab|order kaha)\b|ऑर्डर|ஆர்டர்|ఆర్డర్|ಆರ್ಡರ್|ഓർഡർ|অর্ডার|ઓર્ડર|ਆਰਡਰ/i,
    returns: /\b(return|refund|replace|replacement|exchange|wapas|wapis|vapas)\b|वापस|रिटर्न|रिफंड|திருப்ப|రిటర్న్|తిరిగి|ಹಿಂತಿರುಗ|ರಿಟರ್ನ್|തിരികെ|റിട്ടേൺ|ফেরত|রিটার্ন|પરત|રિટર્ન|ਵਾਪਸ/i,
    delivery: /\b(deliver|delivery|shipping|ship|dispatch|cod|cash on delivery|kab aayega|kab ayega|kab milega|days)\b|डिलीवरी|कब आएगा|டெலிவரி|డెలివరీ|ಡೆಲಿವರಿ|ഡെലിവറി|ডেলিভারি|ડિલિવરી|ਡਿਲੀਵਰੀ/i,
    fit: /\b(fit|fitting|install|installation|lagana|lagaye|lagau|kaise lagaye|hook|j-hook|u-hook|replace blade)\b|लगा|फिट|பொருத்த|అమర్చ|ಅಳವಡಿ|ഘടിപ്പി|লাগা|લગાવ|ਲਗਾ/i,
    measure: /\b(measure|measurement|naap|naapna|length|kitna lamba|mm|inch size)\b|नाप|மாப|அளவிட|కొలత|కొలవ|ಅಳೆ|അളക്ക|মাপ|માપ|ਮਾਪ/i,
    side: /\b(driver side|passenger side|which side|left|right)\b|ड्राइवर|டிரைவர்|డ్రైవర్|ಚಾಲಕ|ഡ്രൈവർ|ড্রাইভার|ડ્રાઇવર|ਡਰਾਈਵਰ/i,
    rear: /\b(rear|back wiper|pichla|peeche)\b|पीछे|பின்|వెనుక|ಹಿಂಭಾಗ|പിൻ|পেছন|પાછળ|ਪਿੱਛੇ/i,
    price: /\b(price|cost|rate|kitna|kitne|kitni|daam|dam|kimat|keemat|offer|discount|mrp|rs|rupees|paise)\b|कीमत|दाम|रुपये|விலை|ధర|ಬೆಲೆ|വില|দাম|કિંમત|ਕੀਮਤ/i,
    quality: /\b(quality|noise|noisy|squeak|streak|rubber|frameless|monsoon|rain|baarish|barish|durable|life|last|warranty|guarantee|good|best)\b|बारिश|आवाज़|मज़बूत|மழை|వర్షం|ಮಳೆ|മഴ|বৃষ্টি|વરસાદ|ਮੀਂਹ/i,
    single: /\b(single|one wiper|1 wiper|ek wiper|only one|sirf ek)\b|एक वाइपर|सिंगल|ஒரு வைப்பர்|ఒక వైపర్|ಒಂದು ವೈಪರ್|ഒരു വൈപ്പർ|একটা ওয়াইপার|એક વાઇપર|ਇੱਕ ਵਾਈਪਰ/i,
    hello: /^\s*(hi+|hello|helo|hlo|hy|hey+|hii+|hai|namaste|namaskar|vanakkam|sat sri akal|good (morning|evening|afternoon))\b|नमस्ते|नमस्कार|வணக்கம்|నమస్తే|ನಮಸ್ಕಾರ|നമസ്കാരം|নমস্কার|નમસ્તે|ਸਤ ਸ੍ਰੀ/i
  };

  /* ---------- car matching ---------- */
  function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9ऀ-෿ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  var CARS = (window.CARS || []).filter(function (c) { return c.a; });
  var IDX = CARS.map(function (c) {
    var base = c.m.split(' (')[0]; var yr = (c.m.match(/\(([^)]*)\)/) || [])[1] || '';
    var r = [0, 9999]; var m;
    if ((m = yr.match(/(\d{4})\s*(?:-|–|to)\s*(\d{4})/))) r = [+m[1], +m[2]];
    else if ((m = yr.match(/(\d{4})\s*(onwards|\+|and later|or later)/i))) r = [+m[1], 9999];
    else if ((m = yr.match(/(?:up to|till|before|pre)\s*(\d{4})/i))) r = [0, +m[1]];
    return { c: c, base: norm(base), toks: norm(base).split(' '), brand: norm(c.b.replace('Maruti Suzuki', 'Maruti')), r: r, label: c.b.replace('Maruti Suzuki', 'Maruti') + ' ' + c.m };
  });
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function findCars(t) {
    /* an exact car name (from a suggestion or chip) always wins */
    var nt = norm(t).replace(/maruti suzuki/g, 'maruti');
    var exact = IDX.filter(function (e) { return norm(e.label) === nt; });
    if (exact.length === 1) return exact;
    var n = ' ' + norm(t).replace(/maruti suzuki/g, 'maruti') + ' ', hits = [];
    IDX.forEach(function (e) {
      var ok = e.toks.every(function (k) { return n.indexOf(' ' + k + ' ') >= 0; });
      if (!ok) { var joined = e.base.replace(/ /g, ''); if (joined.length >= 4 && n.replace(/ /g, '').indexOf(joined) >= 0) ok = true; }
      if (ok) hits.push({ e: e, score: e.base.length + (n.indexOf(' ' + e.brand + ' ') >= 0 ? 2 : 0) });
    });
    if (!hits.length) {
      /* typo fallback: every word of a car name (4+ letters) is within 1-2 letters of a word typed ("swfit", "cretta") */
      var said = n.trim().split(' ');
      IDX.forEach(function (e) {
        var long = e.toks.filter(function (k) { return k.length >= 4; });
        if (!long.length || long.length < e.toks.length - 1) return;
        var ok = long.every(function (k) { return !/\d/.test(k) && said.some(function (w) { return w.length >= 4 && !/\d/.test(w) && lev(w, k) <= (k.length >= 7 ? 2 : 1); }); });
        if (ok) hits.push({ e: e, score: e.base.length });
      });
      if (!hits.length || hits.length > 4) return [];
    }
    var best = Math.max.apply(null, hits.map(function (h) { return h.score; }));
    hits = hits.filter(function (h) { return h.score >= best - 2; });
    var maxLen = Math.max.apply(null, hits.map(function (h) { return h.e.base.length; }));
    hits = hits.filter(function (h) { return h.e.base.length === maxLen; });
    var y = (t.match(/\b(19[89]\d|20[0-3]\d)\b/) || [])[1];
    if (y && hits.length > 1) { var yy = +y; var f = hits.filter(function (h) { return yy >= h.e.r[0] && yy <= h.e.r[1]; }); if (f.length) hits = f; }
    return hits.map(function (h) { return h.e; });
  }
  function sizes(t) { var out = [], m, re = /\b(1[4689]|2[0-246])\s*(?:"|″|''|inch|in|inches|इंच)?\b/gi; while ((m = re.exec(t))) { if (SIZES.indexOf(m[1]) >= 0) out.push(m[1]); } return out; }

  /* ---------- reply builder ---------- */
  function carReply(e, lg) {
    var c = e.c, v = { car: e.label, d: c.d, p: c.p, dm: MM[c.d], pm: MM[c.p] };
    var btns = buyBtns(c.a);
    if (c.url && location.pathname !== c.url) btns.push({ t: BTN.view, href: c.url });
    var sideD = { en: 'Driver side', hn: 'Driver side', hi: 'ड्राइवर साइड', ta: 'டிரைவர் பக்கம்', te: 'డ్రైవర్ వైపు', kn: 'ಚಾಲಕನ ಬದಿ', ml: 'ഡ്രൈവർ സൈഡ്', bn: 'ড্রাইভার সাইড', gu: 'ડ્રાઇવર સાઇડ', pa: 'ਡਰਾਈਵਰ ਸਾਈਡ' };
    var sideO = { en: 'Passenger side', hn: 'Passenger side', hi: 'पैसेंजर साइड', ta: 'பயணி பக்கம்', te: 'ప్యాసెంజర్ వైపు', kn: 'ಪ್ರಯಾಣಿಕರ ಬದಿ', ml: 'പാസഞ്ചർ സൈഡ്', bn: 'যাত্রী সাইড', gu: 'પેસેન્જર સાઇડ', pa: 'ਯਾਤਰੀ ਸਾਈਡ' };
    var card = { img: c.img || '/assets/m/pair-set-2pc-main.webp', ws: c.ws, title: e.label, rows: c.single ? [['Single', c.d + '″', MM[c.d] + ' mm']] : [['L · ' + (sideO[lg] || sideO.en), c.p + '″', MM[c.p] + ' mm'], ['R · ' + (sideD[lg] || sideD.en), c.d + '″', MM[c.d] + ' mm']], ck: c.ck, price: c.single ? '₹558' : '₹768', mrp: c.single ? '₹699' : '₹1,398' };
    return { text: tx(c.single ? 'carSingle' : 'car', v, lg).split('\n')[0].replace(/:$/, c.ck ? '' : ' ✓') + (c.ck ? '\nDifferent lists give different sizes for this car. Please measure your old blades before you order.' : ''), card: card, btns: btns, chips: FOLLOW() };
  }
  function answer(t) {
    var lg = detect(t); lang = lg;
    if (KW.thanks.test(t) && t.length < 40) return { text: tx('thanks', 0, lg) };
    var cars = findCars(t);
    if (cars.length === 1) return carReply(cars[0], lg);
    if (cars.length > 1) {
      var nm = cars[0].label.split(' (')[0];
      return { text: tx('which', { name: nm }, lg), chips: cars.slice(0, 6).map(function (e) { return { t: e.label, q: e.label }; }) };
    }
    if (KW.rear.test(t)) return { text: tx('rear', 0, lg) };
    var sz = sizes(t);
    if (sz.length >= 2) {
      var a = Math.max(+sz[0], +sz[1]) + '', b = Math.min(+sz[0], +sz[1]) + '';
      var pr = (window.VSPALL || []).filter(function (x) { return x[0] === a && x[1] === b; })[0];
      var v = { d: a, p: b, dm: MM[a], pm: MM[b] };
      if (pr) return { text: tx('pair', v, lg), btns: buyBtns(pr[2]) };
      return { text: tx('nopair', v, lg), btns: [{ t: BTN.wa, href: WA + encodeURIComponent('Hi VROQO, I need ' + a + '+' + b + ' inch wipers'), wa: 1 }] };
    }
    if (sz.length === 1 && (KW.single.test(t) || /\b(inch|blade|wiper|"|″)\b/i.test(t) || norm(t).length <= 9)) {
      var s1 = sz[0], asin = (window.VSG || {})[s1];
      if (asin) return { text: tx('single', { d: s1, dm: MM[s1] }, lg), btns: buyBtns(asin) };
    }
    var order = ['human', 'order', 'returns', 'delivery', 'fit', 'measure', 'side', 'price', 'quality', 'single', 'hello'];
    for (var i = 0; i < order.length; i++) {
      var k = order[i]; if (!KW[k].test(t)) continue;
      if (k === 'human') return { text: tx('human', { num: '+91 96257 75563' }, lg), btns: [{ t: BTN.wa, href: WA + encodeURIComponent('Hi VROQO, I need help'), wa: 1 }] };
      if (k === 'order') return { text: tx('order', 0, lg), btns: [{ t: 'Track order', href: '/track/' }, { t: BTN.wa, href: WA + encodeURIComponent('Hi VROQO, help with my order. Order ID: '), wa: 1 }] };
      if (k === 'single') return { text: tx('price', 0, lg), chips: SIZES.map(function (s) { return { t: s + '″ single', q: s + ' inch single' }; }) };
      if (k === 'hello') return { text: tx('hello', 0, lg), chips: QUICK() };
      return { text: tx(k, 0, lg), chips: k === 'measure' ? [{ t: BTN.size, href: '/size/' }] : null };
    }
    if (/\b(car|gaadi|gadi|model)\b|गाड़ी|कार/i.test(t) && /\b(not|nahi|nhi|missing|list)\b|नहीं/i.test(t)) return { text: tx('nocar', 0, lg), btns: [{ t: BTN.wa, href: WA + encodeURIComponent('Hi VROQO, my car is not in the list. Car: '), wa: 1 }] };
    return { text: tx('fallback', 0, lg), chips: QUICK(), btns: [{ t: BTN.wa, href: WA + encodeURIComponent('Hi VROQO, ' + t.slice(0, 200)), wa: 1 }] };
  }
  function FOLLOW() {
    return [{ t: 'How to fit', q: 'how to fit' }, { t: 'Delivery', q: 'delivery' }, { t: 'Returns', q: 'returns' }, { t: 'Another car', q: '__car' }];
  }
  /* greeting: knows the car page you are on, or the car you looked at last time */
  function greetMsg() {
    var chips = [], here = null, last = null;
    CARS.forEach(function (c) { if (c.url === location.pathname) here = c; });
    try { var u = localStorage.getItem('vroqo_car'); CARS.forEach(function (c) { if (c.url === u) last = c; }); } catch (e) { }
    var lab = function (c) { return c.b.replace('Maruti Suzuki', 'Maruti') + ' ' + c.m; };
    if (here) chips.push({ t: '✨ ' + lab(here) + ' wiper size', q: lab(here) });
    else if (last) chips.push({ t: '✨ My car: ' + lab(last), q: lab(last) });
    return { text: tx('hello', 0, lang), chips: chips.concat(QUICK()) };
  }
  /* live suggestions while typing: car names that start with what you typed */
  function suggest(q) {
    var n = norm(q).replace(/maruti suzuki/g, 'maruti'); if (n.length < 2) return [];
    var out = [];
    IDX.forEach(function (e) {
      var full = e.brand + ' ' + e.base;
      var hit = e.base.indexOf(n) === 0 || full.indexOf(n) === 0 || e.toks.some(function (k) { return k.indexOf(n) === 0; }) || (n.length >= 4 && e.base.replace(/ /g, '').indexOf(n.replace(/ /g, '')) === 0);
      if (hit && out.length < 4) out.push(e.label);
    });
    return out;
  }
  function QUICK() {
    return [{ t: 'Find my wiper size', q: '__car' }, { t: 'Price', q: 'price' }, { t: 'How to fit', q: 'how to fit' },
      { t: 'How to measure', q: 'how to measure' }, { t: 'Returns', q: 'returns' }, { t: 'Delivery', q: 'delivery' }, { t: 'Talk to a human', q: 'talk to human' }];
  }

  /* ---------- UI ---------- */
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/><path d="M9.7 9.7a2.4 2.4 0 1 1 3.5 2.1c-.8.4-1.2 1-1.2 1.7M12 16.4v.1"/></svg>';
  var fab = document.createElement('button'); fab.className = 'cfab'; fab.type = 'button'; fab.setAttribute('aria-label', 'Help AI: ask the VROQO assistant'); fab.innerHTML = ICON + '<span>Help AI</span>';
  document.body.appendChild(fab);
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var RMQ = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var box = null, log = null, inp = null, hist = [];
  try { hist = JSON.parse(sessionStorage.getItem('vroqo_chat2') || '[]'); } catch (e) { hist = []; }
  function save() { try { sessionStorage.setItem('vroqo_chat2', JSON.stringify(hist.slice(-40))); } catch (e) { } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render(m, animate) {
    var d = document.createElement('div'); d.className = 'cm ' + (m.me ? 'me' : 'bot') + (animate ? ' in' : '');
    var h = '<div class="cb">' + esc(m.text).replace(/\n/g, '<br>') + '</div>';
    if (m.card) { var k = m.card; h += '<div class="ccard"><div class="ccimg">' + (k.ws ? '<span class="wsw" style="--wx:' + k.ws[0] + '%;--wy:' + k.ws[1] + '%">' : '') + '<img src="' + esc(k.img) + '" width="800" height="800" alt="' + esc(k.title) + '" loading="lazy">' + (k.ws ? '<i class="wsm" aria-hidden="true">VROQO</i></span>' : '') + (k.ck ? '' : '<span class="ccok">✓ Exact fit</span>') + '</div><div class="ccb"><b>' + esc(k.title) + '</b>' + '<div class="ccrs">' + k.rows.map(function (r) { return '<div class="ccr"><span>' + esc(r[0]) + '</span><strong>' + esc(r[1]) + '</strong><em>' + esc(r[2]) + '</em></div>'; }).join('') + '</div><div class="ccp"><strong>' + esc(k.price) + '</strong><s>' + esc(k.mrp) + '</s></div></div></div>'; }
    if (m.btns && m.btns.length) h += '<div class="cbtns">' + m.btns.map(function (b) { return b.buy ? '<button type="button" class="cbtn buy" data-buy="' + esc(b.buy) + '">' + esc(b.t) + '</button>' : '<a class="cbtn' + (b.amz ? ' amz' : '') + (b.wa ? ' wa' : '') + '" href="' + esc(b.href) + '"' + (/^https?:/.test(b.href) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(b.t) + '</a>'; }).join('') + '</div>';
    if (m.chips && m.chips.length) h += '<div class="cchips">' + m.chips.map(function (c) { return c.href ? '<a class="cchip" href="' + esc(c.href) + '">' + esc(c.t) + '</a>' : '<button type="button" class="cchip" data-q="' + esc(c.q) + '">' + esc(c.t) + '</button>'; }).join('') + '</div>';
    d.innerHTML = h; log.appendChild(d); log.scrollTop = log.scrollHeight;
    if (animate && !m.me && !RMQ && m.text.length > 12) {
      var cb = d.querySelector('.cb'), parts = m.text.split(/(\s+)/), k = 0, step = Math.max(1, Math.round(parts.length / 28));
      d.classList.add('wait'); cb.innerHTML = '';
      (function tick() {
        k = Math.min(parts.length, k + step);
        cb.innerHTML = esc(parts.slice(0, k).join('')).replace(/\n/g, '<br>');
        log.scrollTop = log.scrollHeight;
        if (k < parts.length) setTimeout(tick, 28); else { d.classList.remove('wait'); log.scrollTop = log.scrollHeight; }
      })();
    }
  }
  function botSay(m) {
    var ty = document.createElement('div'); ty.className = 'cm bot'; ty.innerHTML = '<div class="cb typing"><i></i><i></i><i></i></div>'; log.appendChild(ty); log.scrollTop = log.scrollHeight;
    setTimeout(function () { ty.remove(); hist.push(m); save(); render(m, true); }, 420 + Math.min(700, m.text.length * 4));
  }
  function send(q, shown) {
    q = (q || '').trim(); if (!q) return;
    if (q === '__car') { var mm = { me: true, text: shown || 'Find my wiper size' }; hist.push(mm); save(); render(mm, true); botSay({ text: tx('askcar', 0, lang) }); inp.focus(); return; }
    var m = { me: true, text: shown || q }; hist.push(m); save(); render(m, true); botSay(answer(q));
  }
  function open() {
    if (!box) {
      box = document.createElement('div'); box.className = 'cbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Help: the VROQO assistant');
      box.innerHTML = '<div class="chd"><div class="cav">' + ICON + '</div><div class="cht"><b>Help AI</b><span><i></i>VROQO assistant · any Indian language</span></div><button type="button" class="ccl" aria-label="Close chat">✕</button></div>' +
        '<div class="ctools"><button type="button" class="ctool" data-a="hist">Previous chats</button><button type="button" class="ctool" data-a="new">New chat</button></div><div class="clog" aria-live="polite"></div>' +
        '<div class="csug" hidden></div><form class="cin"><input type="text" placeholder="Ask anything, or type your car…" aria-label="Message" autocomplete="off" enterkeyhint="send">' + (SR ? '<button type="button" class="cmic" aria-label="Speak your question"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>' : '') + '<button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12 2-12 2z"/></svg></button></form>';
      document.body.appendChild(box); log = box.querySelector('.clog'); inp = box.querySelector('input');
      box.querySelector('.ccl').onclick = close;
      box.querySelector('[data-a=new]').onclick = newChat;
      box.querySelector('[data-a=hist]').onclick = showHist;
      var sug = box.querySelector('.csug');
      box.querySelector('form').onsubmit = function (e) { e.preventDefault(); var v = inp.value; inp.value = ''; sug.hidden = true; send(v); };
      inp.addEventListener('input', function () {
        var r = suggest(inp.value);
        sug.hidden = !r.length;
        sug.innerHTML = r.map(function (l) { return '<button type="button" data-q="' + esc(l) + '">' + esc(l) + '</button>'; }).join('');
      });
      sug.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; inp.value = ''; sug.hidden = true; send(b.getAttribute('data-q')); });
      var mic = box.querySelector('.cmic');
      if (mic) mic.onclick = function () {
        try {
          var rec = new SR(); rec.lang = { hi: 'hi-IN', hn: 'hi-IN', ta: 'ta-IN', te: 'te-IN', kn: 'kn-IN', ml: 'ml-IN', bn: 'bn-IN', gu: 'gu-IN', pa: 'pa-IN' }[lang] || 'en-IN';
          rec.interimResults = false; rec.maxAlternatives = 1;
          mic.classList.add('rec');
          rec.onresult = function (ev) { var t = ev.results[0][0].transcript; if (t) send(t); };
          rec.onend = rec.onerror = function () { mic.classList.remove('rec'); };
          rec.start();
        } catch (er) { mic.classList.remove('rec'); }
      };
      log.addEventListener('click', function (e) { var c = e.target.closest('button.cchip'); if (c) send(c.getAttribute('data-q'), c.textContent); });
      if (hist.length) hist.forEach(function (m) { render(m, false); });
      else { var g = greetMsg(); hist.push(g); save(); render(g, true); }
    }
    document.documentElement.classList.add('chat-open'); box.classList.add('show'); fab.classList.add('hide');
    setTimeout(function () { if (matchMedia('(min-width:700px)').matches) inp.focus(); }, 250);
  }

  /* ---------- new chat + history (local to this phone) ---------- */
  function archive() { try { if (!hist.some(function (m) { return m.me })) return; var A = JSON.parse(localStorage.getItem('vroqo_chat_hist2') || '[]'); A.unshift({ ts: Date.now(), msgs: hist.slice(-40) }); localStorage.setItem('vroqo_chat_hist2', JSON.stringify(A.slice(0, 15))); } catch (e) { } }
  function greet() { var g = greetMsg(); hist = [g]; save(); log.innerHTML = ''; render(g, true); }
  function toast(msg, act, fn) { var o = box.querySelector('.ctoast'); if (o) o.remove(); var t = document.createElement('div'); t.className = 'ctoast'; t.innerHTML = '<span>' + esc(msg) + '</span>' + (act ? '<button type="button">' + esc(act) + '</button>' : ''); box.appendChild(t); if (act) t.querySelector('button').onclick = function () { fn(); t.remove(); }; setTimeout(function () { t.classList.add('show') }, 10); setTimeout(function () { t.remove() }, 6000); }
  function newChat() {
    var had = hist.some(function (m) { return m.me }); var prev = hist.slice();
    archive(); greet();
    if (had) toast('New chat started', 'Undo', function () { try { var A = JSON.parse(localStorage.getItem('vroqo_chat_hist2') || '[]'); A.shift(); localStorage.setItem('vroqo_chat_hist2', JSON.stringify(A)); } catch (e) { } hist = prev; save(); log.innerHTML = ''; hist.forEach(function (m) { render(m, false) }); });
    inp.focus();
  }
  function showHist() {
    var A = []; try { A = JSON.parse(localStorage.getItem('vroqo_chat_hist2') || '[]'); } catch (e) { }
    var p = document.createElement('div'); p.className = 'chist';
    var fmt = function (ts) { var d = new Date(ts); return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }); };
    p.innerHTML = '<div class="chh"><b>Previous chats</b><button type="button" aria-label="Close history">✕</button></div>' + (A.length ? A.map(function (c, i) { var first = (c.msgs.filter(function (m) { return m.me })[0] || {}).text || 'Chat'; return '<button type="button" class="chi" data-i="' + i + '"><b>' + esc(first.slice(0, 48)) + '</b><span>' + fmt(c.ts) + ' · ' + c.msgs.length + ' messages</span></button>'; }).join('') : '<p class="che">No previous chats yet. When you start a new chat, the old one is saved here.</p>');
    box.appendChild(p); setTimeout(function () { p.classList.add('show') }, 10);
    p.querySelector('.chh button').onclick = function () { p.remove() };
    p.querySelectorAll('.chi').forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-i'), c = A[i]; A.splice(i, 1); localStorage.setItem('vroqo_chat_hist2', JSON.stringify(A)); archive(); hist = c.msgs; save(); log.innerHTML = ''; hist.forEach(function (m) { render(m, false) }); p.remove(); toast('Chat restored'); }; });
  }
  function close() { box.classList.remove('show'); fab.classList.remove('hide'); document.documentElement.classList.remove('chat-open'); }
  fab.onclick = open;
  /* a gentle nudge after a few seconds, once per visit */
  setTimeout(function () {
    try { if (sessionStorage.getItem('vnudge') || hist.some(function (m) { return m.me; })) return; sessionStorage.setItem('vnudge', '1'); } catch (e) { return; }
    if (box && box.classList.contains('show')) return;
    if (document.documentElement.classList.contains('open')) return;
    var n = document.createElement('div'); n.className = 'cnudge'; n.setAttribute('role', 'status');
    n.innerHTML = '<button type="button" class="cn-go">Not sure of your wiper size? <b>Get help</b></button><button type="button" class="cn-x" aria-label="Close">✕</button>';
    document.body.appendChild(n); setTimeout(function () { n.classList.add('show'); }, 30);
    var kill = function () { n.classList.remove('show'); setTimeout(function () { n.remove(); }, 300); };
    n.querySelector('.cn-go').onclick = function () { kill(); open(); };
    n.querySelector('.cn-x').onclick = kill;
    fab.addEventListener('click', kill);
    setTimeout(kill, 12000);
  }, 16000);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box && box.classList.contains('show')) close(); });
  window.vroqoChat = { open: open, ask: function (q) { open(); send(q); } };
})();
