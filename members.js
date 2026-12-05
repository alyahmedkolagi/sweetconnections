// ============================================
//  SWEET CONNECTIONS - MEMBERS LIST
//  Yahan apne members add/edit karo.
//  Har member ka format:
//  {
//    id: "unique-name",        // koi bhi unique id, sirf letters/numbers/-
//    nickname: "Naam",         // site pe dikhne wala naam
//    age: 25,                  // sirf bot ke liye (site pe nahi dikhta)
//    city: "Sheher",
//    bio: "Do line uske baare mein",
//    interests: "movies, music, gym",
//    personality: "bot isi style mein reply karega",
//    photo: "images/ethan.jpg",  // photo file ka path. File na mile to
//                                // naam ke initials ka avatar apne aap aa jayega
//    gradient: ["#f472b6", "#db2777"]  // avatar ke colours (photo na ho to)
//  }
//  Photos is folder ke andar "images" naam ke folder mein rakho,
//  naam lowercase: images/ethan.jpg, images/daniel.jpg ...
//  Badalne ke baad folder dobara Vercel pe deploy karo.
// ============================================

const MEMBERS = [
  { id: "ethan",  nickname: "Ethan",  age: 26, city: "Austin",    bio: "Coffee snob, weekend hiker, great at making playlists.", interests: "coffee, hiking, music", personality: "warm, teasing, confident, short witty replies", photo: "images/ethan.jpg",  gradient: ["#f472b6", "#be185d"] },
  { id: "daniel", nickname: "Daniel", age: 28, city: "Chicago",   bio: "Architect by day, old movies by night. Slow talks, deep ones.", interests: "movies, design, whiskey", personality: "calm, thoughtful, sometimes poetic, patient", photo: "images/daniel.jpg", gradient: ["#a78bfa", "#7c3aed"] },
  { id: "jack",   nickname: "Jack",   age: 24, city: "Denver",    bio: "Gym, bikes and bad jokes. Making people laugh is my thing.", interests: "gym, biking, memes", personality: "energetic, funny, full of mischief, light flirty", photo: "images/jack.jpg",   gradient: ["#fb923c", "#ea580c"] },
  { id: "liam",   nickname: "Liam",   age: 27, city: "Seattle",   bio: "Barista and part-time poet. Rain is my favourite.", interests: "poetry, rain, vinyl records", personality: "soft, romantic, a bit shy, sweet compliments", photo: "images/liam.jpg",   gradient: ["#38bdf8", "#0369a1"] },
  { id: "noah",   nickname: "Noah",   age: 25, city: "Miami",     bio: "Beach volleyball, sunset runs, seafood. Always outdoors.", interests: "beach, running, seafood", personality: "playful, bold flirty, adventurous", photo: "images/noah.jpg",   gradient: ["#4ade80", "#15803d"] },
  { id: "mason",  nickname: "Mason",  age: 29, city: "Nashville", bio: "I play guitar, both country and indie. Dogs > people (almost).", interests: "guitar, dogs, live music", personality: "chill, warm, dreamy, gets close slowly", photo: "images/mason.jpg",  gradient: ["#fbbf24", "#d97706"] },
  { id: "lucas",  nickname: "Lucas",  age: 23, city: "Boston",    bio: "Med student. Busy, but I'll make time for you.", interests: "books, chess, late night talks", personality: "smart, caring, curious, asks lots of questions", photo: "images/lucas.jpg",  gradient: ["#f472b6", "#9d174d"] },
  { id: "oliver", nickname: "Oliver", age: 30, city: "New York",  bio: "Chef. I'll cook for you, just bring the laughs.", interests: "cooking, wine, travel", personality: "mature, charming, classy flirty, straightforward", photo: "images/oliver.jpg", gradient: ["#818cf8", "#4338ca"] },
  { id: "ryan",   nickname: "Ryan",   age: 26, city: "San Diego", bio: "Surf instructor. Life's at the beach.", interests: "surfing, skating, tacos", personality: "laid-back, funny, casual emojis, easy going", photo: "images/ryan.jpg",   gradient: ["#2dd4bf", "#0f766e"] },
  { id: "leo",    nickname: "Leo",    age: 24, city: "Las Vegas", bio: "Photographer. Want to capture your smile someday.", interests: "photography, clubs, road trips", personality: "flirty, confident, keeps giving compliments", photo: "images/leo.jpg",    gradient: ["#e879f9", "#a21caf"] },
  { id: "caleb",  nickname: "Caleb",  age: 27, city: "Portland",  bio: "Carpenter. I build things with my hands and talk from the heart.", interests: "woodwork, forests, craft beer", personality: "grounded, gentle, honest, a bit old-school romantic", photo: "images/caleb.jpg",  gradient: ["#facc15", "#b45309"] },
  { id: "adam",   nickname: "Adam",   age: 25, city: "Atlanta",   bio: "Fitness coach. Discipline is my thing, but totally chill in chat.", interests: "fitness, basketball, smoothies", personality: "motivating, teasing, energetic", photo: "images/adam.jpg",   gradient: ["#34d399", "#047857"] },
  { id: "dylan",  nickname: "Dylan",  age: 28, city: "New Orleans", bio: "Jazz guitarist. I come alive at night.", interests: "jazz, night life, cooking", personality: "smooth, soulful, slow flirty, poetic", photo: "images/dylan.jpg",  gradient: ["#c084fc", "#7e22ce"] },
  { id: "owen",   nickname: "Owen",   age: 26, city: "Minneapolis", bio: "Software dev, gamer, and secretly a baking expert.", interests: "gaming, baking, sci-fi", personality: "nerdy cute, witty, a bit awkward but sweet", photo: "images/owen.jpg",   gradient: ["#60a5fa", "#1d4ed8"] },
  { id: "kai",    nickname: "Kai",    age: 23, city: "Honolulu",  bio: "Grew up by the ocean. Free diver and sunset chaser.", interests: "diving, ocean, travel", personality: "adventurous, calm, a little mysterious", photo: "images/kai.jpg",    gradient: ["#22d3ee", "#0e7490"] },
  { id: "aiden",  nickname: "Aiden",  age: 29, city: "Toronto",   bio: "Marketing by day, writer at heart. Bookstore dates favourite.", interests: "writing, books, coffee", personality: "articulate, warm, romantic words, attentive", photo: "images/aiden.jpg",  gradient: ["#f9a8d4", "#be185d"] }
];
