# AbhiSource वेबसाइट को लाइव करना: Hostinger पर पूरी गाइड (हिंदी)

> **Domain और email GoDaddy से, वेबसाइट Netlify (free) पर** चलानी है? तो यह फ़ाइल नहीं,
> [`SETUP_NETLIFY_GODADDY_HI.md`](./SETUP_NETLIFY_GODADDY_HI.md) देखें। यह फ़ाइल Hostinger hosting के लिए है;
> इसके ईमेल (Gmail App Password), RFQ ट्रैकिंग और Excel template वाले हिस्से दोनों तरीकों में काम आते हैं।

यह गाइड शुरू से आख़िर तक बताती है: hosting plan चुनना, domain जोड़ना (Hostinger या GoDaddy का),
GitHub से वेबसाइट deploy करना, ईमेल फ़ॉर्म चालू करना, SSL, Google में दर्ज करना और बाद में बदलाव करना।

> **ज़रूरी:** पासवर्ड कभी GitHub, चैट या स्क्रीनशॉट में न डालें। सिर्फ़ Hostinger के Environment Variables में डालें।
>
> Hostinger और GoDaddy अपने पैनल के बटनों के नाम समय-समय पर बदलते रहते हैं। अगर कोई नाम हूबहू न मिले,
> तो उसी मतलब वाला विकल्प चुनें, या उनके live chat पर ठीक वही लाइन पूछें जो यहाँ लिखी है।

## पूरी चेकलिस्ट (एक नज़र में)

| # | काम | कहाँ | समय |
|---|---|---|---|
| 1 | Node.js वाला hosting plan लेना | Hostinger | 10 मिनट |
| 2 | Domain लेना या जोड़ना | Hostinger / GoDaddy | 10 मिनट + DNS के लिए कुछ घंटे |
| 3 | GitHub से वेबसाइट deploy करना | Hostinger hPanel | 15 मिनट |
| 4 | Environment variables डालना | Hostinger hPanel | 10 मिनट |
| 5 | Gmail App Password बनाना | Google Account | 5 मिनट |
| 6 | Domain को ऐप से जोड़ना और SSL | Hostinger hPanel | 10 मिनट |
| 7 | लाइव टेस्ट | मोबाइल + ईमेल | 15 मिनट |
| 8 | Vercel वाली पुरानी कॉपी हटाना | Vercel | 5 मिनट |
| 9 | Google Search Console और Business Profile | Google | 20 मिनट |

---

## भाग 1: सही Hosting plan चुनें

यह वेबसाइट **Next.js (Node.js)** पर बनी है। इसे वही hosting चला सकती है जिसमें **Node.js apps** चलाने की सुविधा हो।

- Hostinger में ऐसा plan लें जिसके फ़ीचर में **"Node.js" / "Node.js web apps"** लिखा हो
  (आम तौर पर **Business Web Hosting** या **Cloud** plans)।
  सबसे सस्ते Single या Premium plan में अक्सर Node.js नहीं होता, इसलिए ख़रीदने से पहले plan के फ़ीचर ज़रूर देखें।
- Node.js version: **20** या **22** चुनें। (वेबसाइट को कम से कम Node 20 चाहिए।)

GoDaddy पर hosting लेने की सलाह नहीं है: उनके ज़्यादातर shared plans में Next.js चलाना मुश्किल है।
**Domain GoDaddy का हो तो कोई दिक्कत नहीं**, hosting Hostinger की रखें (भाग 2)।
अगर hosting भी GoDaddy की ही रखनी है, तो आख़िर में "परिशिष्ट: GoDaddy cPanel" देखें।

---

## भाग 2: Domain

### विकल्प A: Domain Hostinger से ही ख़रीदें (सबसे आसान)

Hosting के साथ domain लेने पर DNS अपने-आप सही रहता है। सीधे भाग 3 पर जाएँ।

### विकल्प B: Domain GoDaddy (या किसी और) से है

Domain वहीं रहेगा, सिर्फ़ उसका DNS Hostinger की ओर मोड़ना है। सबसे आसान तरीका nameserver बदलना है:

1. Hostinger hPanel में **Websites → Add website** करते समय "मेरे पास पहले से domain है" जैसा विकल्प चुनें
   और अपना domain लिखें। Hostinger आपको दो nameserver दिखाएगा, आम तौर पर:
   `ns1.dns-parking.com` और `ns2.dns-parking.com`। (hPanel में जो दिखे, वही इस्तेमाल करें।)
2. GoDaddy में लॉगिन करें → **My Products → Domains** → अपना domain → **DNS / Manage DNS** → **Nameservers** →
   **Change** → "I'll use my own nameservers" → ऊपर वाले दोनों nameserver डालें → **Save**।
3. बदलाव फैलने में कुछ मिनट से 24–48 घंटे लग सकते हैं। इस बीच आप भाग 3–5 कर सकते हैं।

> ध्यान दें: nameserver बदलने के बाद DNS की सारी सेटिंग Hostinger में होगी। अगर GoDaddy पर पहले से
> कोई ईमेल (जैसे Microsoft 365) चल रहा है, तो उसके MX record Hostinger के DNS में भी जोड़ने होंगे।
> अभी ऐसा कुछ नहीं है तो चिंता की ज़रूरत नहीं।

---

## भाग 3: GitHub से वेबसाइट deploy करें

1. Hostinger hPanel में लॉगिन करें → **Websites → Add website** → **Node.js Apps** (या "Node.js web app") चुनें।
2. **Import Git repository / Connect GitHub** चुनें और GitHub अकाउंट से अनुमति दें।
3. Repository: **`abhisheksharmathermal-design/abhisource-website`**, Branch: **`main`**।
4. Hostinger आम तौर पर Next.js अपने-आप पहचान लेता है। अगर सेटिंग पूछे तो यह भरें:

   | सेटिंग | वैल्यू |
   |---|---|
   | Framework | Next.js |
   | Node.js version | 20 (या 22) |
   | Install command | `npm ci` (या `npm install`) |
   | Build command | `npm run build` |
   | Start command | `npm start` |
   | Output / root directory | खाली छोड़ें (repo का root) |

5. **Deploy** दबाने से पहले भाग 4 के environment variables डाल दें, ताकि पहला build ही सही बने।
6. Deploy पूरा होने पर Hostinger एक अस्थायी पता देगा। उसे खोलकर देखें कि वेबसाइट खुल रही है।
7. सेटिंग में **Auto deploy / Automatic deployment** चालू रखें: `main` में बदलाव होते ही वेबसाइट अपने-आप अपडेट होगी।

---

## भाग 4: Environment Variables डालें

ऐप की **Settings → Environment variables** में ये जोड़ें (Name और Value अलग-अलग)।
हर बार कोई variable बदलें तो **Save** करके **Redeploy** करें।

| Name | Value | ज़रूरी? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | आपका पूरा domain, जैसे `https://www.abhisource.in` (आख़िर में `/` नहीं) | हाँ |
| `SMTP_HOST` | भाग 5 से | हाँ |
| `SMTP_PORT` | `465` | हाँ |
| `SMTP_USER` | भाग 5 से | हाँ |
| `SMTP_PASS` | भाग 5 से | हाँ |
| `LEAD_TO_EMAIL` | `abhisource.india@gmail.com` (जहाँ RFQ चाहिए) | हाँ |
| `SMTP_FROM` | खाली छोड़ें | नहीं |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | RFQ ट्रैकिंग के लिए (नीचे "RFQ ट्रैकिंग" देखें) | नहीं |

`NEXT_PUBLIC_SITE_URL` क्यों ज़रूरी है: Google को हर पेज का सही पता, WhatsApp/LinkedIn पर link preview की फ़ोटो,
sitemap और robots.txt, सब इसी से बनते हैं। यह build के समय पढ़ा जाता है, इसलिए इसे बदलने के बाद Redeploy ज़रूर करें।
`www` वाला रूप चुनें या बिना `www` वाला, पर हर जगह वही एक रखें।

---

## भाग 5: ईमेल के लिए SMTP पासवर्ड (दो में से एक तरीका)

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

## भाग 6: Domain को ऐप से जोड़ें और SSL (https)

1. hPanel में अपने Node.js ऐप की सेटिंग में **Domain / Connect domain** खोलें और अपना domain चुनें
   (अगर Add website के समय पहले ही चुन लिया था तो यह हो चुका है)।
2. **SSL** सेक्शन में देखें कि मुफ़्त SSL **Active** है। न हो तो **Install / Activate** दबाएँ।
   DNS फैलने के बाद ही SSL बनता है, इसलिए कुछ घंटे लग सकते हैं।
3. अगर विकल्प हो तो **Force HTTPS** चालू करें, और `www` तथा बिना-`www` में से एक को दूसरे पर redirect करें
   (वही जो आपने `NEXT_PUBLIC_SITE_URL` में लिखा है)।
4. ब्राउज़र में `https://आपका-domain` खोलें: ताले (lock) का निशान दिखना चाहिए।

---

## भाग 7: लाइव टेस्ट (ईमेल फ़ॉर्म)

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
7. ये पेज भी खोलकर देखें: `/sample-quote`, `/replacement`, `/industries`, `/guides`, `/hi`, `/gu`, `/rfq/status`,
   और `/downloads/AbhiSource-Valve-RFQ-Template.xlsx` (Excel डाउनलोड होनी चाहिए)।
8. ब्राउज़र में `https://आपका-domain/sitemap.xml` खोलें: हर लाइन में आपका असली domain दिखना चाहिए, `localhost` नहीं।
   `localhost` दिखे तो `NEXT_PUBLIC_SITE_URL` सही डालकर Redeploy करें।

फ़ाइल की सीमा: एक फ़ाइल 8 MB तक, एक फ़ॉर्म में कुल 10 MB तक। इससे बड़ी drawing खरीदार ईमेल या WhatsApp से भेजें;
फ़ॉर्म पर यह लिखा हुआ है।

### अगर ईमेल नहीं आ रही

| स्क्रीन पर संदेश | मतलब और समाधान |
|---|---|
| "Our form is temporarily unavailable..." | `SMTP_HOST`, `SMTP_USER` या `SMTP_PASS` में से कोई variable नहीं मिला। नाम की स्पेलिंग जाँचें, Save करके Redeploy करें। |
| "We could not send your form just now..." | SMTP ने लॉगिन या भेजना मना किया। ज़्यादातर पासवर्ड ग़लत है (Gmail में App Password ही चाहिए, space हटाकर)। Port `465` रखें। Hostinger के ऐप लॉग में `Inquiry failed` वाली लाइन असली कारण बताएगी। |
| "Too many submissions..." | एक ही इंटरनेट कनेक्शन से एक घंटे में 6 से ज़्यादा फ़ॉर्म भेजे गए। एक घंटे बाद दोबारा कोशिश करें। |
| फ़ॉर्म सफल दिखा पर ईमेल नहीं आई | Spam फ़ोल्डर देखें। `LEAD_TO_EMAIL` की स्पेलिंग जाँचें। |

अगर `465` काम न करे तो `SMTP_PORT=587` आज़माएँ (वेबसाइट अपने-आप सही तरीका चुन लेती है)।

---

## भाग 8: Vercel वाली कॉपी हटाएँ

अभी यही वेबसाइट `abhisource-website.vercel.app` पर भी चल रही है। दो जगह एक जैसी वेबसाइट रहने से Google
उलझ सकता है। Hostinger वाली साइट ठीक चलने लगे तब:

1. https://vercel.com में लॉगिन करें → प्रोजेक्ट **abhisource-website** → **Settings**।
2. सबसे नीचे **Delete Project** दबाएँ (या कम से कम **Git → Disconnect** करें, ताकि नए बदलाव वहाँ न जाएँ)।

---

## भाग 9: Google में दर्ज कराएँ

1. **Google Search Console** (https://search.google.com/search-console) → **Add property → Domain** → अपना domain।
2. Google एक **TXT record** देगा। Hostinger hPanel → **Domains → DNS / Nameservers → DNS records** में
   Type `TXT`, Name `@`, Value वही टेक्स्ट डालकर Save करें, फिर Search Console में **Verify** दबाएँ।
3. Search Console में **Sitemaps** → `sitemap.xml` लिखकर **Submit** करें।
4. **Google Business Profile** (https://business.google.com) पर AbhiSource, Ahmedabad का प्रोफ़ाइल बनाएँ और
   वेबसाइट का link डालें। (पता और फ़ोन वही रखें जो वेबसाइट पर है।)
5. चाहें तो hPanel में उपलब्ध analytics या Google Analytics जोड़ सकते हैं, ताकि पता चले कितने लोग आए।
   (Google Analytics जोड़ने पर privacy policy में एक लाइन जोड़नी होगी।)

---

## बाद में बदलाव कैसे करें

1. GitHub पर फ़ाइल बदलें (या मुझसे बदलवाएँ) और `main` में commit करें।
2. Auto deploy चालू है तो 2–5 मिनट में वेबसाइट अपने-आप अपडेट हो जाएगी। नहीं तो hPanel में **Redeploy** दबाएँ।
3. Deploy फ़ेल हो जाए तो hPanel में **Deployments / Build logs** खोलें: पुरानी वेबसाइट चलती रहती है,
   और log में लाल लाइन असली कारण बताती है।

---

## RFQ ट्रैकिंग (Supabase) चालू करना और स्टेटस बदलना

1. Supabase में प्रोजेक्ट खोलें → **SQL Editor** → `supabase/schema.sql` फ़ाइल का पूरा टेक्स्ट पेस्ट करके **Run** करें।
   (पुरानी टेबल हो तब भी दोबारा चलाना सुरक्षित है; यह `reference`, `status`, `status_note`, `updated_at` कॉलम जोड़ देगा।)
2. Hostinger (भाग 4 वाली जगह) में `SUPABASE_URL` और `SUPABASE_SERVICE_ROLE_KEY` डालें और Redeploy करें।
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

---

## परिशिष्ट: अगर hosting GoDaddy (cPanel) पर ही रखनी है

यह तभी काम करेगा जब आपके GoDaddy plan के cPanel में **Setup Node.js App** का विकल्प हो। न हो तो Hostinger लें।

1. cPanel → **Git Version Control** से यह repository `main` branch clone करें
   (या GitHub से ZIP डाउनलोड करके File Manager में किसी फ़ोल्डर में upload करके extract करें)।
2. cPanel → **Setup Node.js App → Create Application**:
   Node.js version **20** या उससे ऊपर, Application mode **Production**, Application root = वही फ़ोल्डर,
   Application URL = आपका domain, **Application startup file = `server.js`**।
3. उसी स्क्रीन पर भाग 4 वाले Environment variables जोड़ें।
4. **Run NPM Install** दबाएँ। फिर ऊपर दिखाई गई `source .../activate` वाली कमांड कॉपी करके cPanel **Terminal** में चलाएँ,
   उसके बाद `npm run build`।
5. वापस आकर **Restart** दबाएँ। SSL के लिए cPanel → **SSL/TLS Status → Run AutoSSL**।
6. हर बदलाव के बाद: Git से **Update / Pull**, Terminal में `npm run build`, फिर **Restart**।

Shared hosting पर `npm run build` कभी-कभी memory की कमी से रुक जाता है। ऐसा हो तो Hostinger का Node.js plan बेहतर है।
