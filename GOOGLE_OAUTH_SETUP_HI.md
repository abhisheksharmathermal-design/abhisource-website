# AbhiSource — Gmail API OAuth 2.0 Setup (Hindi)

यह guide आपकी व्यक्तिगत `abhisource.india@gmail.com` Gmail ID के लिए है। website को **केवल email भेजने** (`gmail.send`) की permission चाहिए। Google App Password की जरूरत नहीं है, लेकिन ChatGPT में Gmail connect करना website को OAuth permission नहीं देता।

## 1. Google Cloud project

- https://console.cloud.google.com/projectcreate खोलें और सही Gmail account चुनें।
- Project name: `AbhiSource Website`, location: default/no organisation when available.
- Project create होने पर उसे ऊपर project picker में select करें।

## 2. Gmail API enable

- https://console.cloud.google.com/apis/library/gmail.googleapis.com
- सही project select करके **Enable** क्लिक करें। पहले से enabled है तो **Manage** दिखेगा।

## 3. Google Auth Platform

- https://console.cloud.google.com/auth/branding
- **Get Started** (अगर दिखे), App name: `AbhiSource Website RFQ`, support email: `abhisource.india@gmail.com`, developer contact email: same.
- **Audience** में `External` चुनें (सामान्य @gmail.com personal account के लिए Internal नहीं)। Testing में अपनी Gmail ID को **Test users** में add करें।
- https://console.cloud.google.com/auth/data-access पर केवल `https://www.googleapis.com/auth/gmail.send` scope add करें। `gmail.readonly`, `gmail.modify`, `mail.google.com` की जरूरत नहीं।

## 4. OAuth Client बनाएं

- https://console.cloud.google.com/auth/clients
- **Create Client → Web application**, name `AbhiSource RFQ Backend`.
- **Authorized redirect URIs** में बिल्कुल यह URI जोड़ें: `https://developers.google.com/oauthplayground`
- **Authorized JavaScript origins** इस setup के लिए आवश्यक नहीं हैं।
- Create के बाद Client ID और Client Secret को सुरक्षित रखें; इन्हें chat में कभी न भेजें।

## 5. Refresh token प्राप्त करें (Google के OAuth 2.0 Playground से)

- https://developers.google.com/oauthplayground खोलें।
- ऊपर दाएँ gear ⚙️ → **Use your own OAuth credentials** tick करें। अपना Client ID और Client Secret **केवल Google के Playground** में भरें।
- Access type `Offline` रखें और जरूरत हो तो Consent Screen prompt चुनें।
- Step 1 में `https://www.googleapis.com/auth/gmail.send` दर्ज करें → **Authorize APIs**.
- `abhisource.india@gmail.com` चुनें, permission screen समझकर अनुमति दें। Passkey से sign-in किया जा सकता है।
- Step 2 → **Exchange authorization code for tokens** → refresh token मिलेगा। इसे COPY करके **private** location में रखें; chat/screenshots/Git में प्रकाशित न करें।
- यदि refresh token न मिले, playground का offline access फिर confirm करें; पहले से existing grant होने पर दोबारा consent दिलाना पड़ सकता है।

## 6. Vercel private environment variables

Vercel → Project → Settings → Environment Variables:

```
MAIL_PROVIDER=gmail_api
GMAIL_ADDRESS=abhisource.india@gmail.com
NOTIFICATION_TO=abhisource.india@gmail.com
GMAIL_OAUTH_CLIENT_ID=<Google Cloud OAuth client ID>
GMAIL_OAUTH_CLIENT_SECRET=<Google Cloud OAuth client secret>
GMAIL_OAUTH_REFRESH_TOKEN=<OAuth Playground refresh token>
```

**इन tokens को chat में न भेजें।** Environments Production (और testing के समय Preview/Development) में सेट करने के बाद deploy/redeploy करें। Secret values को कभी `NEXT_PUBLIC_` नाम से न रखें।

## 7. Testing

- `npm install`, `npm run typecheck`, `npm run build` चलाएँ।
- Website के Gulf Buyers form से test RFQ submit करें। Small PDF/image upload करके जाँचें।
- Gmail `abhisource.india@gmail.com` में Inbox, Spam, और Sent check करें (sender और receiver समान हो सकते हैं)।
- Subject में `BUYER RFQ`, details, Reply-To address और attachment confirm करें। फिर Manufacturer form और Contact form test करें।
- OAuth या API error होने पर form error दिखाएगा; success केवल Gmail API की `messages.send` acceptance के बाद दिखाना चाहिए। यह inbox delivery guarantee नहीं है।

## IMPORTANT — OAuth Testing refresh token expiry

Google के अनुसार OAuth app का `External + Testing` mode, `gmail.send` scope के साथ **refresh token आम तौर पर 7 दिन में expire** करता है। Demo और short testing के लिए ठीक है, लेकिन permanent RFQ collection के लिए नहीं। Production में ले जाने से पहले Google Auth Platform → Audience में publishing status और Google की verification / sensitive-scope requirements जाँचें। Non-verified public apps पर warnings/limits हो सकती हैं। बेहतर long-term transactional email विकल्प Resend + verified sender domain है।

- Gmail.send scope: https://developers.google.com/workspace/gmail/api/auth/scopes
- OAuth 7-day rule: https://developers.google.com/identity/protocols/oauth2
- OAuth server flow: https://developers.google.com/identity/protocols/oauth2/web-server
- OAuth Playground: https://developers.google.com/oauthplayground

## SECURITY

- अपने primary Gmail password, App Password, Client Secret, access token या refresh token किसी को chat में न दें।
- Public RFQ form पर Cloudflare Turnstile + persistent shared rate limiting, attachment scanning, and privacy/retention policy जोड़ें। Existing in-memory rate limit production के लिए पर्याप्त नहीं।
- Access revoke करने के लिए Google Account → Security → Third-party access, या Google Cloud OAuth credentials; revoke करने पर refresh token काम करना बंद करेगा।
