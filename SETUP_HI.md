# AbhiSource वेबसाइट: Hostinger पर ईमेल सेटअप और फ़ॉर्म टेस्ट (हिंदी गाइड)

यह गाइड बताती है कि RFQ फ़ॉर्म और Partner Factory फ़ॉर्म की ईमेल आपके इनबॉक्स में कैसे आएँ।
वेबसाइट SMTP (Nodemailer) से ईमेल भेजती है। आपको बस 5–6 environment variables डालने हैं।

> ज़रूरी: पासवर्ड कभी GitHub, चैट या स्क्रीनशॉट में न डालें। सिर्फ़ Hostinger के Environment Variables में डालें।

---

## स्टेप 1: SMTP पासवर्ड तैयार करें (दो में से एक तरीका चुनें)

### तरीका A: Gmail (abhisource.india@gmail.com) से भेजना

Gmail में सामान्य पासवर्ड काम नहीं करता। आपको **App Password** बनाना होगा।

1. https://myaccount.google.com खोलें, उसी Gmail से लॉगिन करें।
2. **Security** में जाएँ और **2-Step Verification** चालू करें (पहले से चालू है तो आगे बढ़ें)।
3. ऊपर सर्च बॉक्स में **App passwords** लिखें और खोलें।
4. नाम लिखें, जैसे `AbhiSource Website`, फिर **Create** दबाएँ।
5. 16 अक्षरों का पासवर्ड दिखेगा (जैसे `abcd efgh ijkl mnop`)। इसे बिना space के कॉपी करें।
   यही आपका `SMTP_PASS` है।

अगर "App passwords" का विकल्प नहीं दिख रहा, तो इसके आम कारण हैं: 2-Step Verification चालू नहीं है,
या अकाउंट पर कोई security पाबंदी है। ऐसे में तरीका B इस्तेमाल करें।

Gmail के लिए वैल्यू:

| Variable | Value |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `abhisource.india@gmail.com` |
| `SMTP_PASS` | ऊपर बना 16 अक्षरों का App Password |
| `LEAD_TO_EMAIL` | `abhisource.india@gmail.com` |

### तरीका B: Hostinger की डोमेन ईमेल से भेजना (जैसे info@आपकाडोमेन.com)

1. Hostinger hPanel में **Emails** में जाएँ और एक mailbox बनाएँ (जैसे `info@your-domain.com`)।
2. उस mailbox का पासवर्ड सेट करें। यही `SMTP_PASS` होगा।

| Variable | Value |
|---|---|
| `SMTP_HOST` | `smtp.hostinger.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `info@your-domain.com` (पूरा ईमेल पता) |
| `SMTP_PASS` | उस mailbox का पासवर्ड |
| `LEAD_TO_EMAIL` | `abhisource.india@gmail.com` (जहाँ RFQ चाहिए) |

---

## स्टेप 2: Hostinger में Environment Variables डालें

1. Hostinger hPanel में लॉगिन करें।
2. **Websites** में अपनी वेबसाइट चुनें, फिर Node.js ऐप की **Settings / Deployments** खोलें
   (जहाँ GitHub repository जुड़ी है)।
3. **Environment variables** वाला सेक्शन खोलें।
4. नीचे दिए हर variable को एक-एक करके जोड़ें (Name और Value):

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | आपका लाइव डोमेन, जैसे `https://www.your-domain.com` (आख़िर में `/` नहीं) |
   | `SMTP_HOST` | स्टेप 1 से |
   | `SMTP_PORT` | `465` |
   | `SMTP_USER` | स्टेप 1 से |
   | `SMTP_PASS` | स्टेप 1 से |
   | `LEAD_TO_EMAIL` | `abhisource.india@gmail.com` |

   ऐच्छिक (optional), अगर Supabase में भी लीड सेव करनी है और खरीदार को RFQ ट्रैकिंग (`/rfq/status`) देनी है:
   `SUPABASE_URL` और `SUPABASE_SERVICE_ROLE_KEY`। ये न हों तो भी ईमेल पूरी तरह काम करेगा,
   बस ट्रैकिंग पेज खरीदार को "WhatsApp पर रेफ़रेंस भेजें" लिखा दिखाएगा।

5. **Save** करें।
6. **Redeploy** (या Rebuild) दबाएँ। Variable बदलने के बाद redeploy ज़रूरी है,
   खासकर `NEXT_PUBLIC_SITE_URL` के लिए, क्योंकि वह build के समय पढ़ा जाता है।

Build सेटिंग (अगर पूछे): Build command `npm run build`, Start command `npm start`, Node.js version 20।

---

## स्टेप 3: फ़ॉर्म टेस्ट करें

1. मोबाइल पर अपनी वेबसाइट खोलें और ऊपर **Send RFQ** दबाएँ।
2. अपनी किसी दूसरी ईमेल ID से टेस्ट भरें: Name, Company, Email, Mobile, Category, Quantity,
   Delivery city और Country। एक छोटी PDF या फ़ोटो भी attach करें।
3. **Send RFQ** दबाएँ। स्क्रीन पर यह दिखना चाहिए:
   "Received — thank you. We'll review your RFQ and reply by email or WhatsApp."
4. अब जाँचें:
   - `LEAD_TO_EMAIL` वाले इनबॉक्स में `RFQ XXXXXXXX | Category | Quantity | Company | City` विषय वाली
     ईमेल आई, attachment के साथ। **Reply** दबाने पर जवाब सीधे खरीदार को जाना चाहिए।
   - टेस्ट वाली ईमेल ID पर "We received your RFQ" वाला auto-reply आया, जिसमें
     WhatsApp नंबर +91 91737 23986 लिखा है।
   - Spam / Promotions फ़ोल्डर भी देखें। अगर वहाँ है तो "Not spam" कर दें।
5. **Partner Factories** पेज पर फ़ॉर्म भरकर यही टेस्ट दोहराएँ (विषय `PARTNER ...` होगा)।
6. RFQ पेज पर **Send on WhatsApp instead** दबाएँ। WhatsApp खुलना चाहिए, भरी हुई जानकारी के साथ।

---

## अगर ईमेल नहीं आ रही

| स्क्रीन पर संदेश | मतलब और समाधान |
|---|---|
| "Our form is temporarily unavailable..." | `SMTP_HOST`, `SMTP_USER` या `SMTP_PASS` में से कोई variable नहीं मिला। नाम की स्पेलिंग जाँचें, Save करके Redeploy करें। |
| "We could not send your form just now..." | SMTP ने लॉगिन या भेजना मना किया। ज़्यादातर पासवर्ड ग़लत है (Gmail में App Password ही चाहिए, space हटाकर)। Port `465` रखें। Hostinger के ऐप लॉग में `Inquiry failed` वाली लाइन असली कारण बताएगी। |
| "Too many submissions..." | एक ही इंटरनेट कनेक्शन से एक घंटे में 6 से ज़्यादा फ़ॉर्म भेजे गए। एक घंटे बाद दोबारा कोशिश करें। |
| फ़ॉर्म सफल दिखा पर ईमेल नहीं आई | Spam फ़ोल्डर देखें। `LEAD_TO_EMAIL` की स्पेलिंग जाँचें। |

अगर `465` काम न करे तो `SMTP_PORT=587` आज़माएँ (वेबसाइट अपने-आप सही तरीका चुन लेती है)।

---

## RFQ ट्रैकिंग (Supabase) चालू करना और स्टेटस बदलना

1. Supabase में प्रोजेक्ट खोलें → **SQL Editor** → `supabase/schema.sql` फ़ाइल का पूरा टेक्स्ट पेस्ट करके **Run** करें।
   (पुरानी टेबल हो तब भी दोबारा चलाना सुरक्षित है; यह `reference`, `status`, `status_note`, `updated_at` कॉलम जोड़ देगा।)
2. Hostinger में `SUPABASE_URL` और `SUPABASE_SERVICE_ROLE_KEY` डालें और Redeploy करें।
3. अब हर नई RFQ टेबल में `status = received` के साथ सेव होगी, और खरीदार को ईमेल में ट्रैकिंग लिंक जाएगा।
4. स्टेटस बदलने के लिए: **Table Editor → inquiries** → `reference` से लाइन ढूँढें → `status` कॉलम में इनमें से एक लिखें:
   `received`, `clarifying`, `sent_to_factories`, `quotes_shared`, `ordered`, `inspection`, `dispatched`, `closed`।
   `status_note` में छोटा नोट लिख सकते हैं (जैसे "Comparison 22 Dec को ईमेल किया")। यह खरीदार को जैसा लिखा है वैसा ही दिखेगा।

---

## RFQ Excel टेम्पलेट बदलना

फ़ाइल: `public/downloads/AbhiSource-Valve-RFQ-Template.xlsx`। कॉलम बदलने हों तो `scripts/make-rfq-template.py`
में बदलाव करें और `python3 scripts/make-rfq-template.py` चलाएँ (openpyxl चाहिए), फिर commit करें।

---

## संपर्क जानकारी कहाँ बदलें

फ़ोन नंबर, ईमेल, LinkedIn, Instagram, Udyam नंबर, फ़ैक्टरी वेरिफ़िकेशन की चार जाँचें और सोर्सिंग पॉलिसी, सब कुछ एक ही फ़ाइल में है: `lib/site.ts`।
वहाँ बदलें, GitHub पर commit करें, Hostinger अपने-आप (या Redeploy से) नई वेबसाइट बना देगा।
