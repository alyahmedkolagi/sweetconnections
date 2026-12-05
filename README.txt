SWEET CONNECTIONS - NETLIFY VERSION
==================================================

Ye poori site Netlify pe chalti hai. Database ki zaroorat nahi:
members ki list members.js file mein hai, chats browser ke
localStorage mein rehti hain, aur bot ka reply Netlify Function
(netlify/functions/chat.js) deta hai jo Gemini API ko call karta hai.

IMPORTANT - DRAG-DROP SE CHAT NAHI CHALEGA
--------------------------------------------------
Netlify ka drag-and-drop (app.netlify.com/drop) SIRF static files
deploy karta hai. Functions usme deploy NAHI hote. Matlab:
- Sirf drag-drop karoge to site khulegi, cards dikhenge,
  par chat mein bot reply nahi karega.
- Chat ke liye GitHub ke through deploy karna hoga (phone
  browser se ho jayega, 10 minute ka kaam hai). Neeche steps.

STEP 1: GitHub pe files daalo (phone browser se)
--------------------------------------------------
1. https://github.com pe free account banao / login karo.
2. Upar right corner "+" -> "New repository".
3. Naam kuch bhi (jaise sweet-connections), Public ya Private
   koi bhi, "Create repository" dabao.
4. "uploading an existing file" wali link pe click karo.
5. Is zip ko unzip karke SAARI files upload karo
   (index.html, members.js, manifest.json, netlify.toml,
   netlify folder, images folder - sab, structure waise hi
   jaisa zip mein hai).
6. "Commit changes" dabao.

STEP 2: Netlify se connect karo
--------------------------------------------------
1. https://app.netlify.com pe free account banao / login karo.
2. "Add new site" -> "Import from an existing project".
3. "Deploy with GitHub" chuno, apni repository select karo.
4. Build settings waise hi chhodo (netlify.toml sab set kar
   deta hai) -> "Deploy" dabao.
5. Site ka link milega (....netlify.app).

STEP 3: API key set karo (zaroori, warna bot nahi bolega)
---------------------------------------------------------
1. https://aistudio.google.com/apikey pe jao, Google account
   se login karo, "Create API key" dabao, key copy karo.
2. Netlify mein apni site kholo -> "Site configuration" ->
   "Environment variables" -> "Add a variable".
3. Key:  GEMINI_API_KEY
   Value: (jo key copy ki thi)
4. Save karo. Phir "Deploys" tab -> "Trigger deploy" ->
   "Deploy site" dabao. Bas, chat kaam karne lagega.

Agar baad mein site ka text ya members badalne hon to GitHub
repo mein file edit karke commit karo - Netlify apne aap
dobara deploy kar dega.

FREE LIMITS
--------------------------------------------------
- Gemini free tier mein roz ki limit hoti hai. Limit khatam
  hone pe bot politely bolega ki kal baat karte hain, aur agle
  din reset ho jata hai.
- Netlify free tier mein functions ki monthly limit kaafi
  hai is test site ke liye.

NOTES
--------------------------------------------------
- API key kabhi bhi site ke code mein nahi dikhti; wo sirf
  Netlify ke server pe rehti hai.
- Site ko direct file ke roop mein khologe to chat nahi
  chalega, kyunki bot ka code Netlify ke server pe chalta hai.
- Ads (Adsterra) live deployed site pe hi dikhte hain;
  ad-blocker wale browser mein nahi dikhenge.
