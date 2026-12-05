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
   (index.html, members.js, list.html, manifest.json, netlify.toml,
   netlify folder, saari .jpg photos - sab ROOT pe,
   kisi folder ke andar nahi, siway netlify/functions/chat.js ke).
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

STEP 4 (NAYA): Real members + live chat ke liye Firebase (free)
===============================================================
Site aise bhi chalegi (sirf AI profiles ke saath) bina Firebase ke.
Real people ka signup aur live visitor chat chahiye to ye karo -
sab phone browser se ho jayega:

1. https://console.firebase.google.com kholo, Google account se
   login karo -> "Add project" -> naam kuch bhi (jaise
   sweet-connections) -> Continue (Google Analytics band kar
   sakte ho) -> Create project.
2. Left menu "Build" -> "Firestore Database" -> "Create database"
   -> "Start in production mode" -> location koi bhi near
   (jaise asia-south1) -> Enable.
3. Firestore mein "Rules" tab kholo, purana text hata ke ye
   paste karo, phir "Publish":

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /members/{uid} {
      allow read: if true;
      allow create: if request.auth != null && request.auth.uid == uid;
      allow update, delete: if request.auth != null && request.auth.uid == uid;
    }
    match /chats/{roomId} {
      allow get: if true;
      allow list: if request.auth != null;
      allow create, update: if true;
      match /messages/{mid} {
        allow read, create: if true;
      }
    }
    match /reports/{rid} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}

4. Left menu "Build" -> "Authentication" -> "Get started" ->
   "Sign-in method" -> "Email/Password" -> Enable -> Save.
5. Upar gear icon -> "Project settings" -> neeche "Your apps" ->
   Web icon (</>) -> app nickname kuch bhi -> "Register app" ->
   jo firebaseConfig dikhe uski 4 values copy karo.
6. GitHub pe apni repo mein firebase-config.js kholo -> pencil ->
   PASTE_API_KEY, PASTE_PROJECT_ID (2 jagah), PASTE_APP_ID ki
   jagah apni values paste karo -> Commit.
7. Netlify apne aap redeploy karega. Bas live!

KAAM KAISE KARTA HAI
--------------------------------------------------
- list.html: koi bhi apna profile bana sakta hai (18+ checkbox
  aur consent zaroori). Email/password sirf inbox login ke liye
  hai, publicly nahi dikhta. Photo optional hai.
- Naye real members turant site pe "Real member" (blue) badge
  ke saath dikhte hain. AI profiles pe "AI CHAT" badge rehta hai.
- Visitor jab real member se chat karta hai, messages Firebase
  mein real-time aate jaate hain.
- inbox.html: member apne email/password se login karke saare
  visitor conversations padh aur reply kar sakta hai.
- Har real chat mein Report aur Block buttons hain. Block
  visitor ke browser mein member chhupa deta hai. Reports
  Firebase console -> Firestore -> reports mein dikhte hain.
- Galat member hatana ho to: Firebase console -> Firestore ->
  members -> uski doc delete karo. Uski chats bhi delete kar do.

EK BAAT DHYAAN RAKHNA (security)
--------------------------------------------------
- Visitor chats unguessable random room IDs se protected hain.
  Test site ke liye theek hai; agar site popular ho jaye to
  rules aur tight karwani chahiye.
- Members ko kabhi bhi apna address/paise/password share karne
  ko mat kaho, aur visitors ke liye bhi FAQ mein warning hai.
