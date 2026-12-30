// ==========================================================
//  EDIT THIS FILE TO PERSONALIZE YOUR SURPRISE WEBSITE
//  All 35 solo photos, 5 couple photos, shayari, notes & letter
// ==========================================================

window.SURPRISE_CONFIG = {
  // Names
  herName: "Anjali",
  myName: "Vijay",

  // Hero subtitle
  heroSubtitle:
    "2026 ni sauthi sundar baat tu hati, Anjali. Aa nano so corner sirf tara mate chhe — tari muskaan, apni yado, ane mara badha 2027 na sapna.",

  // New Year 2027 countdown target (IST / local time)
  targetDate: "2027-01-01T00:00:00",

  // Secret password to unlock the main romantic entry screen
  entryPassword: "betu",

  // Lock ALL popups (photos, Open When notes, and love letter) before New Year 2027!
  lockPhotosBeforeNewYear: true,

  // Full background song in assets/song.mp3
  musicTitle: "Chori Kiya Re Jiya",
  musicFile: "assets/song.mp3",
  // Set in seconds if you ever want to jump to a specific line (0 = start from beginning)
  musicStartTime: 0,

  // ----------------------------------------------------------
  //  01. HER SOLO PHOTOS (35 photos in images/solo/)
  //  Romantic shayari & heartfelt notes for Anjali
  // ----------------------------------------------------------
  soloPhotos: [
    { src: "images/solo/1.jpg",  title: "Woh Pehli Muskaan", note: "Teri ek muskaan se mera poora din roshan ho jaata hai… sach kahu toh tu meri sabse pyaari aadat ban gayi hai.", date: "Solo #01", tilt: -2.0 },
    { src: "images/solo/2.jpg",  title: "Dhoop Se Bhi Pyaari", note: "Sooraj ki roshni bhi feeki lagti hai jab tu saamne aati hai, kyunki asli chamak toh tere chehre par hai.", date: "Solo #02", tilt: 1.6 },
    { src: "images/solo/3.jpg",  title: "Sabse Alag, Sabse Khaas", note: "Hazaaron chehre dekhe hain maine, par nigahein bas tujh par hi aakar rukti hain.", date: "Solo #03", tilt: -1.3 },
    { src: "images/solo/4.jpg",  title: "Mera Sukoon", note: "Duniya ki saari thakaan ek pal mein utar jaati hai, jab teri tasveer dekh kar dil muskurata hai.", date: "Solo #04", tilt: 2.1 },
    { src: "images/solo/5.jpg",  title: "Dil Ki Baat", note: "Kuch log zindagi mein aate hain aur waqt hi khoobsurat bana dete hain — tu wahi ehsaas hai, Anjali.", date: "Solo #05", tilt: -1.8 },
    { src: "images/solo/6.jpg",  title: "Bina Filter Ki Khoobsurti", note: "Na koi makeup chahiye, na koi filter… teri saadgi hi tera sabse bada jaadu hai.", date: "Solo #06", tilt: 1.4 },
    { src: "images/solo/7.jpg",  title: "Khushiyon Ka Pata", note: "Tu jahan hoti hai, wahin sab kuch khoobsurat aur apna-apna sa lagne lagta hai.", date: "Solo #07", tilt: -2.1 },
    { src: "images/solo/8.jpg",  title: "Aankhon Ka Jaadu", note: "Teri aankhon mein kuch toh baat hai… jitna dekho, utna hi aur kho jaane ka mann karta hai.", date: "Solo #08", tilt: 1.9 },
    { src: "images/solo/9.jpg",  title: "Kisi Kavita Jaisi", note: "Agar khubsurti par koi shayari likhu, toh uska har lafz bas tera naam lekar hi poora hoga.", date: "Solo #09", tilt: -1.5 },
    { src: "images/solo/10.jpg", title: "Chaand Bhi Sharmaaye", note: "Raat ke aasmaan mein taare toh bahut hain, par mera chaand toh sirf tu hi hai.", date: "Solo #10", tilt: 1.7 },
    { src: "images/solo/11.jpg", title: "Ek Chhota Sa Jaadu", note: "Is photo ko dekh kar bas itna hi yaad aata hai — kitni kismat wala hoon main jo tu meri hai.", date: "Solo #11", tilt: -1.9 },
    { src: "images/solo/12.jpg", title: "Narm Dil, Roshni Jaisi", note: "Tera dil bhi bilkul teri muskaan jaisa hai — saaf, pyaara aur sabko sukoon dene wala.", date: "Solo #12", tilt: 1.2, focus: "55% 68%" },
    { src: "images/solo/13.jpg", title: "Bemisal Andaaz", note: "Koi kitni bhi koshish kar le, teri jagah koi nahi le sakta — na is dil mein, na meri zindagi mein.", date: "Solo #13", tilt: -1.6 },
    { src: "images/solo/14.jpg", title: "Hamesha Yunhi Hasna", note: "2027 mein meri bas ek hi dua hai — teri yeh hasi kabhi kam na ho, aur main hamesha iski wajah banun.", date: "Solo #14", tilt: 2.0 },
    { src: "images/solo/15.jpg", title: "Film Ka Khoobsurat Scene", note: "Tujhe dekh kar lagta hai jaise koi pyaara sa gaana dheere-dheere dil mein baj raha ho.", date: "Solo #15", tilt: -1.4 },
    { src: "images/solo/16.jpg", title: "Bas Woh Ek Nazar", note: "Aaj bhi dil uss ek pal par atak jaata hai jab tu yun pyaar se dekhti hai.", date: "Solo #16", tilt: 1.8 },
    { src: "images/solo/17.jpg", title: "Shaant Sa Ehsaas", note: "Shoor bhari is duniya mein, tu meri sabse shaant aur mehfooz jagah hai.", date: "Solo #17", tilt: -2.0 },
    { src: "images/solo/18.jpg", title: "Mera Pasandeeda Nazara", note: "Har baar tujhe dekhta hoon toh lagta hai jaise pehli baar dekh raha hoon… utni hi khoobsurat, utni hi apni.", date: "Solo #18", tilt: 1.5 },
    { src: "images/solo/19.jpg", title: "Yaadgaar Pal", note: "Yeh tasveer sirf ek photo nahi, mere dil ke sabse kareeb rakhi ek pyaari yaad hai.", date: "Solo #19", tilt: -1.7 },
    { src: "images/solo/20.jpg", title: "Asli Aur Anmol", note: "Tu jaisi hai, bilkul waisi hi sabse pyaari hai — bina kisi dikhawe ke, seedha dil ko chhoone wali.", date: "Solo #20", tilt: 1.9 },
    { src: "images/solo/21.jpg", title: "Noor Tera", note: "Jahan tu khadi ho jaaye, roshni khud-ba-khud wahan aur bhi khoobsurat ho jaati hai.", date: "Solo #21", tilt: -1.5 },
    { src: "images/solo/22.jpg", title: "Dil Ke Kareeb", note: "Waqt guzar jaayega, saal badal jaayenge… par yeh photo aur tera saath hamesha anmol rahega.", date: "Solo #22", tilt: 1.3 },
    { src: "images/solo/23.jpg", title: "Kamaal Ki Saadgi", note: "Har andaaz mein kuch na kuch aisa hai jo bina kahe hi dil chura leta hai.", date: "Solo #23", tilt: -2.1 },
    { src: "images/solo/24.jpg", title: "Din Ki Sabse Acchi Baat", note: "Chahe din kitna bhi bura kyun na ho, teri ek jhalak sab theek kar deti hai.", date: "Solo #24", tilt: 1.6, focus: "62% 58%" },
    { src: "images/solo/25.jpg", title: "Khamoshi Mein Bhi Pyaar", note: "Kuch baatein kehne ki zaroorat nahi hoti — teri muskaan hi sab kuch keh deti hai.", date: "Solo #25", tilt: -1.4 },
    { src: "images/solo/26.jpg", title: "Sunehri Yaadein", note: "Tera har roop, har smile, aur har pal mere liye sabse khaas hai.", date: "Solo #26", tilt: 2.0 },
    { src: "images/solo/27.jpg", title: "Meethi Subah Jaisi", note: "Tu bilkul uss pyaari subah jaisi hai jiska intezaar har roz dil ko rehta hai.", date: "Solo #27", tilt: -1.8 },
    { src: "images/solo/28.jpg", title: "Har Pal Mein Jaadu", note: "Aam se din bhi khaas ban jaate hain jab unmein tera zikr aur teri yaad shaamil ho.", date: "Solo #28", tilt: 1.4 },
    { src: "images/solo/29.jpg", title: "Muskurahat Ka Reason", note: "Log poochte hain itna khush kyun rehte ho… unhe kya pata meri wajah ka naam Anjali hai.", date: "Solo #29", tilt: -1.6 },
    { src: "images/solo/30.jpg", title: "Mera Poora Dil", note: "Har roz shukriya ada karta hoon uss upar wale ka, jisne tujhe meri zindagi mein bheja.", date: "Solo #30", tilt: 1.7, focus: "50% 62%" },
    { src: "images/solo/31.jpg", title: "Behad Khoobsurat", note: "Abhi tak samajh nahi aaya — itni pyaari ladki ko maine kaise paa liya!", date: "Solo #31", tilt: -1.9 },
    { src: "images/solo/32.jpg", title: "Pataakhon Se Bhi Chamakdar", note: "Naye saal ke pataakhe toh ek raat chamkenge, par tu meri zindagi mein roz roshni bharti hai.", date: "Solo #32", tilt: 1.5 },
    { src: "images/solo/33.jpg", title: "2026 Ka Sabse Accha Tohfa", note: "Is poore saal mein agar kuch sabse khoobsurat hua hai, toh woh bas tera saath milna hai.", date: "Solo #33", tilt: -1.3 },
    { src: "images/solo/34.jpg", title: "Har Janam Ki Pasand", note: "Agar mujhe phir se kisi ko chunna pade — har saal, har mod par mera jawab sirf tu hi hogi.", date: "Solo #34", tilt: 2.0 },
    { src: "images/solo/35.jpg", title: "Hamesha Meri Betu", note: "2027 ki shuruaat aur uske baad ka har ek din — main bas tera haath pakad kar dekhna chahta hoon.", date: "Solo #35", tilt: -1.5 }
  ],

  // ----------------------------------------------------------
  //  02. US TOGETHER PHOTOS (5 photos in images/together/)
  // ----------------------------------------------------------
  togetherPhotos: [
    {
      src: "images/together/1.jpg",
      title: "Jahan Sab Sahi Laga",
      note: "Jab tu mere paas hoti hai, toh har uljhan aasaan aur har lamha kisi khoobsurat khwab jaisa lagta hai.",
      date: "Us #01"
    },
    {
      src: "images/together/3.jpg",
      title: "Mera Sabse Pyaara Safar",
      note: "Raaste chahe kaise bhi hon, manzil ki fikr nahi rehti jab mere saath chalne wali tu ho.",
      date: "Us #02"
    },
    {
      src: "images/together/4.jpg",
      title: "Bas Hum Dono",
      note: "Na koi shor, na koi jaldi — sirf teri hansi, mera saath, aur waqt ko tham jaane ka mann.",
      date: "Us #03"
    },
    {
      src: "images/together/6.jpg",
      title: "Hamesha Tere Saath",
      note: "Is poori duniya mein meri sabse pasandeeda jagah bas tere kandhe ke paas hai.",
      date: "Us #04"
    },
    {
      src: "images/together/7.jpg",
      title: "Agli Manzil: 2027",
      note: "2026 toh bas shuruaat thi, Betu… 2027 mein abhi hazaaron aur yaadein, hansi aur photos hamara intezaar kar rahi hain.",
      date: "Us #05"
    }
  ],

  // ----------------------------------------------------------
  //  03. "OPEN WHEN..." INTERACTIVE CARDS
  // ----------------------------------------------------------
  openWhenCards: [
    {
      emoji: "🌙",
      label: "Open when you miss me",
      title: "Main Hamesha Kareeb Hoon",
      body: "Jab bhi meri yaad aaye, bas ek baar aasmaan ko dekh lena aur gehri saans lena… usi chaand ke neeche main bhi tujhe hi yaad kar raha hunga. Doori chahe jitni bhi ho, tu mere dil ke sabse kareeb hai, Betu."
    },
    {
      emoji: "☀️",
      label: "Open when you're stressed",
      title: "Thoda Ruk, Sab Theek Hoga",
      body: "Tu har cheez itni khoobsurti se sambhal leti hai, par kabhi-kabhi aaram karna bhi zaroori hai. Thoda paani pee, muskurade, aur yaad rakh — tujhe sab akele nahi karna hai. Main hamesha tere saath khada hoon, aur mujhe tujh par bahut garv hai."
    },
    {
      emoji: "✨",
      label: "Open when you need a smile",
      title: "Yaad Dila Doon: Tu Kamaal Hai",
      body: "Agar aaj kisi ne nahi kaha toh main keh deta hoon — tu behad khoobsurat hai, teri hansi sabse pyaari hai, aur tu mere 2026 ki sabse khoobsurat baat hai. Ab chalo thoda sa muskura do… mujhe wahi look sabse zyada pasand hai!"
    },
    {
      emoji: "🎆",
      label: "Open at midnight (2027)",
      title: "Happy New Year, Betu!",
      body: "Happy New Year 2027, Anjali! 2026 ke har ek pal, har hansi aur har yaad ke liye dil se shukriya. Naye saal ke liye meri dua sirf itni hai — humara pyaar yunhi badhta rahe, aur har saal hum ek-doosre ko aur bhi zyada chahein."
    }
  ],

  // ----------------------------------------------------------
  //  04. LOVE LETTER (Opens when clicking the wax seal)
  // ----------------------------------------------------------
  loveLetter: {
    greeting: "Meri Pyaari Anjali (Betu),",
    paragraphs: [
      "2026 ja raha hai, aur jab maine peeche mudkar is poore saal ko dekha… toh har khoobsurat yaad, har muskaan, aur har sukoon ke peeche mujhe sirf tera hi naam mila.",
      "Shukriya teri har hansi ke liye, teri saari pyaari baaton ke liye, mere har mood ko samajhne ke liye, aur aam se dinon ko itna khaas bana dene ke liye. Sach kahu toh tu meri zindagi mein ek blessing ki tarah aayi hai.",
      "2027 se mujhe koi bahut bade sapne nahi chahiye — bas tera haath mere haath mein ho, teri muskaan kabhi feeki na pade, aur hum dono yunhi chhote-chhote palon ko hamesha ke liye yaadgaar banate rahein.",
      "Happy New Year 2027, meri jaan! Hamesha mera saath yunhi nibhana… kyunki tere bina meri kahani adhoori hai."
    ],
    signature: "Sirf Tera, Vijay ❤"
  }
};
