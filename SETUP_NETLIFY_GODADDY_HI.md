# AbhiSource वेबसाइट लाइव करना: GoDaddy (domain + email) + Netlify (website) — हिंदी गाइड

इस तरीके में:

| काम | कहाँ | ख़र्च |
|---|---|---|
| Domain `abhisource.in` और उसका DNS | GoDaddy | domain का सालाना शुल्क |
| Business mailbox (जैसे `abhishek@abhisource.in`) | GoDaddy Professional Email | mailbox का शुल्क |
| वेबसाइट (hosting), SSL, GitHub से auto-deploy | Netlify (free plan) | ₹0 |

> **सबसे ज़रूरी नियम:** GoDaddy में **nameservers मत बदलिए।** DNS GoDaddy में ही रहेगा, ताकि email अपने-आप चलता रहे।
> वेबसाइट के लिए GoDaddy के DNS में सिर्फ़ 2 records बदलने हैं (भाग 5)।
>
> **पासवर्ड** सिर्फ़ Netlify के Environment variables में डालें। GitHub, चैट या स्क्रीनशॉट में कभी नहीं।
>
> GoDaddy और Netlify अपने बटनों के नाम बदलते रहते हैं। हूबहू नाम न मिले तो उसी मतलब वाला विकल्प चुनें।

## अभी की स्थिति: `abhisource.in` (20 दिसंबर 2026)

| चीज़ | स्थिति | आगे क्या |
|---|---|---|
| Domain `abhisource.in` | ख़रीदा हुआ, 19 दिसंबर 2027 तक | — |
| `.in` KYC | DigiLocker से जमा, GoDaddy की मंज़ूरी बाक़ी (24 घंटे तक) | तब तक domain **hold** पर है और DNS में Edit बंद है। बस इंतज़ार करें। |
| Professional Email (Pro Light) | ख़रीदा हुआ, mailbox अभी नहीं बना | KYC मंज़ूर होने के बाद भाग 1 का चरण 5 |
| DNS | GoDaddy nameservers, A `@` = Parked, CNAME `www` → `abhisource.in`, एक DMARC record | KYC के बाद भाग 5। DMARC वाला TXT record **रहने दें**। |
| Auto-renew | **बंद**, और renewal के payment method में दिक़्क़त दिखा रहा है | Payment method ठीक करें और auto-renew ON करें (भाग 1, चरण 4) |
| GoDaddy अकाउंट email | verify नहीं | Banner पर क्लिक करके verify करें: domain की हर सूचना इसी email पर आती है |

**सही क्रम:** Netlify पर deploy अभी (भाग 2–3, SMTP के लिए फ़िलहाल Gmail) → KYC मंज़ूरी → mailbox बनाएँ → Netlify में
domain जोड़ें (भाग 4) → GoDaddy DNS के 2 records (भाग 5) → HTTPS (भाग 6) → SMTP को नए mailbox पर बदलें → टेस्ट (भाग 7)।

---

## भाग 1: GoDaddy से domain और mailbox ख़रीदें

1. Domain cart में रखें। **Full Domain Protection** बंद (OFF) रखें। GoDaddy अकाउंट में 2-Step Verification चालू करें
   और domain पर **Domain Lock** ON रखें: यही सुरक्षा मुफ़्त में मिल जाती है।
2. **Professional Email** लें। ख़रीदने से पहले **renewal price** देखें; 12 महीने का विकल्प सस्ता पड़े तो वही लें।
3. SSL, Website Builder, GoDaddy hosting जैसे बाक़ी add-on **skip** करें। Netlify पर SSL मुफ़्त है।
4. Auto-renew ON रखें, ताकि domain कभी expire न हो। GoDaddy payment method में दिक़्क़त बताए तो पहले
   **Payment methods** में कार्ड या UPI ठीक करें, फिर domain की settings में **Auto-renew** ON करें।
   `.in` domain expire होने पर कोई और उसे ख़रीद सकता है।
5. ख़रीदने के बाद GoDaddy में **Email & Office** खोलकर mailbox बनाएँ (जैसे `abhishek@abhisource.in`) और उसका पासवर्ड रखें।
   GoDaddy इसी domain के DNS में email वाले records (MX, SPF) अपने-आप जोड़ देता है।

### Mailbox की SMTP जानकारी लिखकर रखें

वेबसाइट इसी mailbox से RFQ ईमेल और buyer को auto-reply भेजेगी। GoDaddy के email dashboard या help पेज में
"SMTP settings" / "Outgoing server" देखें। आम तौर पर:

| आपका GoDaddy email | `SMTP_HOST` | `SMTP_PORT` |
|---|---|---|
| Professional Email (GoDaddy का अपना) | `smtpout.secureserver.net` | `465` |
| Microsoft 365 from GoDaddy | `smtp.office365.com` | `587` |

Dashboard में कुछ और लिखा हो तो **वही** इस्तेमाल करें। Microsoft 365 में mailbox के लिए "Authenticated SMTP"
चालू होना चाहिए (GoDaddy support से कहकर चालू करवा सकते हैं)।

> Mailbox अभी तैयार नहीं है? कोई बात नहीं: तब तक Gmail से चलाएँ (`SETUP_HI.md` का भाग 5, तरीका A, App Password)।
> बाद में Netlify में सिर्फ़ SMTP वाले 3 variables बदलकर Redeploy करना होगा।

---

## भाग 2: Netlify पर अकाउंट और प्रोजेक्ट

1. https://app.netlify.com खोलें → **Sign up with GitHub** (उसी GitHub से जिसमें `abhisource-website` repo है)।
2. **Add new project / Add new site → Import an existing project → GitHub** चुनें, Netlify को repo की अनुमति दें।
3. Repository: **`abhisheksharmathermal-design/abhisource-website`**, Branch: **`main`**।
4. Build settings अपने-आप repo की `netlify.toml` फ़ाइल से भर जाएँगी:
   Build command `npm run build`, Publish directory `.next`, Node 20। इन्हें न बदलें।
5. **Deploy से पहले** उसी स्क्रीन पर **Add environment variables** दबाकर भाग 3 वाले variables डाल दें
   (बाद में भी डाल सकते हैं: Project configuration → Environment variables)।
6. **Deploy** दबाएँ। 2–4 मिनट में `कुछ-नाम.netlify.app` पर वेबसाइट खुल जाएगी।
7. चाहें तो **Project configuration → Change project name** से नाम `abhisource` कर दें (पता `abhisource.netlify.app` बनेगा)।

---

## भाग 3: Environment variables (Netlify में)

| Name | Value | ज़रूरी? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.आपका-domain` (जैसे `https://www.abhisource.in`) | हाँ |
| `SMTP_HOST` | भाग 1 की तालिका से (या Gmail के लिए `smtp.gmail.com`) | हाँ |
| `SMTP_PORT` | `465` (Microsoft 365 में `587`) | हाँ |
| `SMTP_USER` | पूरा mailbox पता, जैसे `abhishek@abhisource.in` | हाँ |
| `SMTP_PASS` | उस mailbox का पासवर्ड (Gmail हो तो App Password) | हाँ |
| `LEAD_TO_EMAIL` | जहाँ RFQ चाहिए, जैसे `abhishek@abhisource.in` या Gmail | हाँ |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | सिर्फ़ RFQ tracking के लिए (`SETUP_HI.md` में "RFQ ट्रैकिंग") | नहीं |

ध्यान दें:

- `NEXT_PUBLIC_SITE_URL` को **domain चालू होने और ताला (HTTPS) दिखने के बाद ही** डालें। पहले डाल दिया तो Google को
  ऐसा पता दिखेगा जो अभी खुलता नहीं।
- `NEXT_PUBLIC_SITE_URL` न डालें तो वेबसाइट Netlify का पता अपने-आप ले लेती है। पर custom domain जुड़ने के बाद इसे
  ज़रूर डालें, ताकि Google और link preview में आपका domain दिखे।
- Variable बदलने के बाद हमेशा **Deploys → Trigger deploy → Clear cache and deploy site** करें।
- फ़ाइल की सीमा Netlify पर **4 MB** है (एक फ़ॉर्म में कुल)। Netlify बड़ी request लेता ही नहीं, इसलिए इसे न बढ़ाएँ।
  फ़ॉर्म पर लिखा है कि बड़ी drawing email या WhatsApp पर भेजें।

---

## भाग 4: Netlify में domain जोड़ें

1. Netlify में प्रोजेक्ट → **Domain management → Add a domain** → `www.आपका-domain` लिखें
   (जैसे `www.abhisource.in`) → **Verify** → **Add domain**।
2. Netlify पूछे कि "Netlify DNS" इस्तेमाल करें या नहीं, तो **Netlify DNS मत चुनिए।** हमें बाहरी (GoDaddy) DNS रखना है।
   Netlify आपको दिखाएगा कि GoDaddy में कौन-से records डालने हैं।
3. Netlify बिना-`www` वाला domain भी जोड़ देगा और उसे `www` पर redirect करेगा। **Primary domain** `www` वाला रखें
   (वही जो `NEXT_PUBLIC_SITE_URL` में है)।

---

## भाग 5: GoDaddy के DNS में 2 records

GoDaddy → **My Products → Domains →** अपना domain → **DNS / Manage DNS**।

| Type | Name | Value | क्या करें |
|---|---|---|---|
| `A` | `@` | `75.2.60.5` | पहले से मौजूद `@` वाले A record (अक्सर "Parked") को **Edit** करके यह value डालें। `@` वाला कोई दूसरा A record हो तो हटा दें। |
| `CNAME` | `www` | `आपका-project.netlify.app` | पहले से मौजूद `www` CNAME (जो अक्सर `@` पर होता है) को **Edit** करके यह value डालें। |

- Netlify स्क्रीन पर कोई दूसरा IP या नाम दिखाए तो **वही** डालें।
- **MX, TXT (SPF/DKIM), autodiscover, email वाले CNAME records को हाथ मत लगाइए।** इन्हीं से email चलता है।
- GoDaddy में domain पर कोई **Forwarding** लगी हो तो उसे हटा दें।
- बदलाव फैलने में कुछ मिनट से कुछ घंटे लगते हैं।

---

## भाग 6: HTTPS (ताले का निशान)

1. Netlify → **Domain management → HTTPS** → **Verify DNS configuration**।
2. DNS सही होते ही Netlify मुफ़्त SSL (Let's Encrypt) अपने-आप बना देता है। न बने तो **Provision certificate** दबाएँ।
3. फिर **Deploys → Trigger deploy → Clear cache and deploy site** करें।
4. `https://www.आपका-domain` खोलें: ताला दिखना चाहिए, और बिना-`www` वाला पता `www` पर चला जाना चाहिए।

---

## भाग 7: लाइव टेस्ट (ज़रूर करें)

1. मोबाइल पर वेबसाइट खोलें → **Send RFQ**। किसी दूसरी email ID से फ़ॉर्म भरें, एक छोटी PDF (4 MB से कम) लगाएँ।
   फ़ॉर्म आराम से भरें (बहुत तेज़, 3 सेकंड से कम में भेजा गया फ़ॉर्म spam मानकर रोक दिया जाता है)।
2. स्क्रीन पर "Received — thank you." दिखे।
3. `LEAD_TO_EMAIL` में `RFQ XXXXXXXX | ...` वाली ईमेल PDF के साथ आए; **Reply** करने पर जवाब buyer को जाए।
4. टेस्ट वाली ID पर auto-reply आए, जिसमें WhatsApp नंबर हो। Spam फ़ोल्डर भी देखें।
5. **Partner Factories** फ़ॉर्म भी एक बार भेजें।
6. ये पेज खोलें: `/sample-quote`, `/replacement`, `/industries`, `/guides`, `/hi`, `/gu`, `/rfq/status`,
   और Excel template डाउनलोड करें।
7. `https://www.आपका-domain/sitemap.xml` खोलें: हर लाइन में आपका domain दिखे, `netlify.app` या `localhost` नहीं।

### अगर कुछ गड़बड़ हो

| क्या दिखा | मतलब और समाधान |
|---|---|
| "Our form is temporarily unavailable..." | SMTP वाला कोई variable नहीं मिला। नाम की spelling जाँचें, फिर Clear cache and deploy। |
| "We could not send your form just now..." | Mailbox ने लॉगिन मना किया या server/port ग़लत है। Netlify → **Logs → Functions** में `Inquiry failed` वाली लाइन असली कारण बताएगी। पासवर्ड, `SMTP_HOST`, `SMTP_PORT` दोबारा देखें (465 न चले तो 587)। |
| फ़ॉर्म सफल, पर ईमेल नहीं आई | Spam फ़ोल्डर देखें; `LEAD_TO_EMAIL` की spelling जाँचें। GoDaddy DNS में SPF (TXT) record मौजूद है, यह देखें। |
| Domain पर "Site not found" या पुराना GoDaddy पेज | DNS अभी फैला नहीं, या A/CNAME value ग़लत है। भाग 5 दोबारा देखें; कुछ घंटे रुकें। |
| ताला नहीं दिख रहा | भाग 6: Verify DNS configuration, फिर Provision certificate। |
| Email बंद हो गया | शायद MX/TXT record बदल या हट गया। GoDaddy के email dashboard में "Fix DNS" / "Setup DNS" जैसा विकल्प चलाएँ। |

---

## भाग 8: Vercel वाली कॉपी हटाएँ

Netlify वाली साइट ठीक चलने लगे तो https://vercel.com → प्रोजेक्ट **abhisource-website** → **Settings** →
सबसे नीचे **Delete Project**। दो जगह एक जैसी वेबसाइट रहने से Google उलझता है।

---

## भाग 9: Google में दर्ज कराएँ

1. **Google Search Console** → **Add property → Domain** → अपना domain।
2. Google जो **TXT record** दे, उसे GoDaddy DNS में जोड़ें (Type `TXT`, Name `@`, Value वही टेक्स्ट)।
   पहले से मौजूद TXT records (जैसे SPF) को न हटाएँ, नया अलग से जोड़ें। फिर **Verify**।
3. **Sitemaps** में `sitemap.xml` Submit करें।
4. **Google Business Profile** बनाकर वेबसाइट का link डालें।

---

## Netlify free plan के बारे में

- Free plan में हर महीने एक सीमित मात्रा (credits/bandwidth) मिलती है। एक B2B वेबसाइट के सामान्य traffic के लिए यह काफ़ी है।
  Netlify dashboard में **Usage** कभी-कभी देख लें; सीमा पास आने पर Netlify ईमेल भी करता है।
- हर फ़ॉर्म एक छोटा server function चलाता है, जिसके पास कुछ सेकंड का समय होता है। ईमेल भेजने के लिए इतना काफ़ी है।

## बाद में बदलाव

GitHub पर `main` में बदलाव होते ही Netlify 2–4 मिनट में वेबसाइट अपडेट कर देता है। Deploy फ़ेल हो तो पुरानी वेबसाइट
चलती रहती है; Netlify → **Deploys** में log देखें।

Mailbox बनने के बाद वेबसाइट पर दिखने वाला contact email बदलना हो (अभी `abhisource.india@gmail.com`), तो
`lib/site.ts` में `email` बदलें, या मुझे नया पता बता दें।
