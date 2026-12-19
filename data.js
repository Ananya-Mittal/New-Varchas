const S={home:['Home','ಮುಖಪುಟ','होम'],banks:['Banks','ಬ್ಯಾಂಕ್','बैंक'],schemes:['Schemes','ಯೋಜನೆಗಳು','योजनाएँ'],ask:['Ask AI','AI ಕೇಳಿ','AI से पूछें'],help:['Help','ಸಹಾಯ','मदद'],
welcome:['Know your land’s health, expected yield, nearby banks and schemes','ನಿಮ್ಮ ಜಮೀನಿನ ಆರೋಗ್ಯ, ಇಳುವರಿ ಅಂದಾಜು, ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಮತ್ತು ಯೋಜನೆಗಳನ್ನು ತಿಳಿಯಿರಿ','अपनी ज़मीन की सेहत, अनुमानित उपज, नज़दीकी बैंक और योजनाएँ जानें'],
allow:['Allow location','ಸ್ಥಳ ಅನುಮತಿಸಿ','लोकेशन की अनुमति दें'],or:['or type your village or town','ಅಥವಾ ನಿಮ್ಮ ಊರಿನ ಹೆಸರು ಬರೆಯಿರಿ','या अपने गाँव या शहर का नाम लिखें'],search:['Search','ಹುಡುಕಿ','खोजें'],
rain:['Rain in next 7 days','ಮುಂದಿನ 7 ದಿನಗಳ ಮಳೆ','अगले 7 दिन की बारिश'],mm:['mm','ಮಿಮೀ','मिमी'],sat:['Satellite view of your area','ನಿಮ್ಮ ಪ್ರದೇಶದ ಉಪಗ್ರಹ ಚಿತ್ರ','आपके इलाके का उपग्रह चित्र'],
g1:['Green and healthy','ಹಸಿರಾಗಿದೆ, ಆರೋಗ್ಯಕರ','हरा-भरा, स्वस्थ'],g2:['Moderate greenness','ಮಧ್ಯಮ ಹಸಿರು','मध्यम हरियाली'],g3:['Low greenness','ಕಡಿಮೆ ಹಸಿರು','कम हरियाली'],
satNote:['Average of a 2 km area, not your field.','2 ಕಿಮೀ ಪ್ರದೇಶದ ಸರಾಸರಿ, ನಿಮ್ಮ ಹೊಲದ್ದಲ್ಲ.','2 किमी इलाके का औसत, आपका खेत नहीं।'],
yt:['Expected yield in your district','ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ನಿರೀಕ್ಷಿತ ಇಳುವರಿ','आपके ज़िले की अनुमानित उपज'],paddy:['Paddy','ಭತ್ತ','धान'],ragi:['Ragi','ರಾಗಿ','रागी'],
kgha:['kg per hectare','ಕೆಜಿ ಪ್ರತಿ ಹೆಕ್ಟೇರ್','किलो प्रति हेक्टेयर'],area:['Your land (hectare)','ನಿಮ್ಮ ಜಮೀನು (ಹೆಕ್ಟೇರ್)','आपकी ज़मीन (हेक्टेयर)'],
price:['Price you expect (₹ per kg)','ನಿರೀಕ್ಷಿತ ಬೆಲೆ (₹ ಪ್ರತಿ ಕೆಜಿ)','अपेक्षित भाव (₹ प्रति किलो)'],inc:['Income','ಆದಾಯ','आमदनी'],loan:['Example loan (30%)','ಉದಾಹರಣೆ ಸಾಲ (30%)','उदाहरण ऋण (30%)'],
warn:['District average estimate, not your field and not a bank decision.','ಜಿಲ್ಲಾ ಸರಾಸರಿ ಅಂದಾಜು; ನಿಮ್ಮ ಹೊಲದ್ದಲ್ಲ, ಬ್ಯಾಂಕ್ ನಿರ್ಧಾರವಲ್ಲ.','ज़िले का औसत अनुमान; आपका खेत नहीं, बैंक का निर्णय नहीं।'],
pick:['Choose your district','ನಿಮ್ಮ ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ','अपना ज़िला चुनें'],near:['Nearest banks','ಹತ್ತಿರದ ಬ್ಯಾಂಕುಗಳು','नज़दीकी बैंक'],km:['km','ಕಿಮೀ','किमी'],dir:['Directions','ದಾರಿ ತೋರಿಸಿ','रास्ता देखें'],
listen:['Listen','ಕೇಳಿ','सुनें'],askph:['Type your farming question','ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ','अपना खेती का सवाल लिखें'],send:['Ask','ಕೇಳಿ','पूछें'],
retry:['Try again','ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ','फिर कोशिश करें'],wake:['Smart service is starting. Try again in a minute.','ಸ್ಮಾರ್ಟ್ ಸೇವೆ ಆರಂಭವಾಗುತ್ತಿದೆ. ಒಂದು ನಿಮಿಷದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.','स्मार्ट सेवा शुरू हो रही है। एक मिनट बाद कोशिश करें।'],
err:['Something went wrong. Check internet and try again.','ಏನೋ ತಪ್ಪಾಯಿತು. ಇಂಟರ್ನೆಟ್ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.','कुछ गड़बड़ हुई। इंटरनेट जाँचें और फिर कोशिश करें।'],notKa:['This app is for Karnataka only.','ಈ ಆಪ್ ಕರ್ನಾಟಕಕ್ಕೆ ಮಾತ್ರ.','यह ऐप केवल कर्नाटक के लिए है।'],
change:['Change','ಬದಲಿಸಿ','बदलें'],aiWarn:['AI can be wrong. For doses and prices call 1800-180-1551.','AI ತಪ್ಪಾಗಿರಬಹುದು. ಔಷಧಿ ಮತ್ತು ಬೆಲೆಗೆ 1800-180-1551 ಕರೆ ಮಾಡಿ.','AI गलत हो सकता है। दवा और भाव के लिए 1800-180-1551 पर कॉल करें।'],
call:['Call Kisan Call Centre','ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್‌ಗೆ ಕರೆ','किसान कॉल सेंटर को कॉल करें'],grv:['File a complaint (CPGRAMS)','ದೂರು ಸಲ್ಲಿಸಿ (CPGRAMS)','शिकायत दर्ज करें (CPGRAMS)'],open:['Open website','ವೆಬ್‌ಸೈಟ್ ತೆರೆಯಿರಿ','वेबसाइट खोलें'],none:['Not available','ಲಭ್ಯವಿಲ್ಲ','उपलब्ध नहीं']};
export const T=Object.fromEntries(['en','kn','hi'].map((l,i)=>[l,Object.fromEntries(Object.entries(S).map(([k,v])=>[k,v[i]]))]));
// Checked December 2026. Re-check on the official site before applying.
export const SCHEMES=[
['PM-KISAN','https://pmkisan.gov.in',{en:'₹6,000 a year to eligible landholding farmers.',kn:'ಅರ್ಹ ಭೂಮಿ ಇರುವ ರೈತರಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000.',hi:'पात्र भूमिधारक किसानों को साल में ₹6,000।'}],
['Kisan Credit Card','https://www.myscheme.gov.in/schemes/kcc',{en:'Crop loan up to ₹3 lakh at 7%; 4% if repaid on time.',kn:'₹3 ಲಕ್ಷದವರೆಗೆ ಬೆಳೆ ಸಾಲ 7%; ಸಮಯಕ್ಕೆ ಕಟ್ಟಿದರೆ 4%.',hi:'₹3 लाख तक फ़सल ऋण 7% पर; समय पर चुकाने पर 4%।'}],
['PMFBY','https://pmfby.gov.in',{en:'Crop insurance. Check this season’s last date.',kn:'ಬೆಳೆ ವಿಮೆ. ಈ ಹಂಗಾಮಿನ ಕೊನೆಯ ದಿನಾಂಕ ನೋಡಿ.',hi:'फ़सल बीमा। इस मौसम की आख़िरी तारीख़ देखें।'}],
['Krishi Bhagya','https://raitamitra.karnataka.gov.in',{en:'Farm ponds and irrigation support for rain-fed land.',kn:'ಮಳೆಯಾಶ್ರಿತ ಜಮೀನಿಗೆ ಕೃಷಿ ಹೊಂಡ ಮತ್ತು ನೀರಾವರಿ ನೆರವು.',hi:'वर्षा-आधारित खेत के लिए तालाब और सिंचाई सहायता।'}],
['Raitha Siri','https://raitamitra.karnataka.gov.in',{en:'Incentive for millet growers, including ragi. Confirm the current rate.',kn:'ರಾಗಿ ಸೇರಿದಂತೆ ಸಿರಿಧಾನ್ಯ ಬೆಳೆಗಾರರಿಗೆ ಪ್ರೋತ್ಸಾಹಧನ. ಈಗಿನ ದರ ಖಚಿತಪಡಿಸಿ.',hi:'रागी सहित मोटे अनाज पर प्रोत्साहन। मौजूदा दर पता करें।'}],
['FRUITS ID','https://fruits.karnataka.gov.in',{en:'Karnataka farmer registration, needed for many benefits.',kn:'ಹಲವು ಸೌಲಭ್ಯಗಳಿಗೆ ಬೇಕಾದ ರೈತ ನೋಂದಣಿ.',hi:'कई लाभों के लिए ज़रूरी किसान पंजीकरण।'}]];
export const DOCS={en:'Keep ready: Aadhaar, land record (RTC), bank passbook, FRUITS ID, photo.',kn:'ಸಿದ್ಧವಿಡಿ: ಆಧಾರ್, ಪಹಣಿ (RTC), ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್, FRUITS ID, ಫೋಟೋ.',hi:'तैयार रखें: आधार, भूमि रिकॉर्ड (RTC), पासबुक, FRUITS ID, फ़ोटो।'};