const EXERCISE_DATABASE = [
  {
    id: "ex_1",
    name: "Barbell Bench Press",
    nameTr: "Barbell Bench Press",
    category: "Fitness",
    muscleGroup: "Chest",
    secondaryMuscles: ["Triceps", "Front Deltoids"],
    equipment: "Barbell, Bench",
    difficulty: "Orta",
    instructions: [
      "Bench sehpasına sırt üstü uzanın, ayaklarınızı yere sıkıca basın.",
      "Barı omuz genişliğinden biraz daha geniş bir açıyla kavrayın.",
      "Barı raftan çıkarın ve göğsünüzün ortasına doğru yavaşça indirin.",
      "Nefes vererek barı başlangıç pozisyonuna doğru güçlü bir şekilde itin."
    ],
    tips: "Kürek kemiklerinizi arkada birleştirip sehpaya sabitleyin ve dirseklerinizi 45 derecelik açıyla tutun.",
    errors: "Barı göğse çarptırmak, kalçayı sehpadan kaldırmak, bilekleri arkaya bükmek.",
    met: 6.0,
    animationType: "chest_press"
  },
  {
    id: "ex_2",
    name: "Bodyweight Squat",
    nameTr: "Vücut Ağırlığı Squat",
    category: "Calisthenics",
    muscleGroup: "Legs",
    secondaryMuscles: ["Glutes", "Core"],
    equipment: "Yok (Vücut Ağırlığı)",
    difficulty: "Başlangıç",
    instructions: [
      "Ayaklarınızı omuz genişliğinde açın, kollarınızı öne doğru uzatın.",
      "Kalçanızı geriye doğru iterek, sanki bir sandalyeye oturuyormuş gibi alçalın.",
      "Dizlerinizin ayak parmak uçlarınızı geçmemesine dikkat edin.",
      "Topuklarınızdan güç alarak başlangıç pozisyonuna dönün."
    ],
    tips: "Göğsünüzü dik tutun ve omurganızın doğal kıvrımını koruyun.",
    errors: "Dizlerin içeriye doğru bükülmesi, topukların yerden kalkması, sırtın kamburlaşması.",
    met: 5.0,
    animationType: "squat"
  },
  {
    id: "ex_3",
    name: "Push-Up",
    nameTr: "Şınav",
    category: "Calisthenics",
    muscleGroup: "Chest",
    secondaryMuscles: ["Triceps", "Core", "Shoulders"],
    equipment: "Yok (Vücut Ağırlığı)",
    difficulty: "Başlangıç",
    instructions: [
      "Plank pozisyonu alın, ellerinizi omuz genişliğinden biraz daha açık yerleştirin.",
      "Vücudunuzu başınızdan topuklarınıza kadar düz bir çizgide tutun.",
      "Dirseklerinizi bükerek göğsünüzü yere yaklaştırın.",
      "Göğüs ve triceps kaslarınızı sıkarak kendinizi yukarı itin."
    ],
    tips: "Karın ve kalça kaslarınızı antrenman boyunca sıkı tutun.",
    errors: "Kalçanın aşağı düşmesi veya yukarı kalkması, dirseklerin dışarıya çok fazla açılması.",
    met: 8.0,
    animationType: "pushup"
  },
  {
    id: "ex_4",
    name: "Dumbbell Bicep Curl",
    nameTr: "Dumbbell Bicep Curl",
    category: "Fitness",
    muscleGroup: "Arms",
    secondaryMuscles: ["Forearms"],
    equipment: "Dumbbell",
    difficulty: "Başlangıç",
    instructions: [
      "Ayakta durun, her iki elinizde birer dumbbell tutun, avuç içleri öne baksın.",
      "Dirseklerinizi vücudunuza yakın tutarak dumbbell'ları omuz hizasına bükün.",
      "Tepe noktasında biceps kasınızı 1 saniye sıkın.",
      "Yavaşça başlangıç pozisyonuna indirin."
    ],
    tips: "Vücudunuzu sallamaktan kaçının, sadece dirsek ekleminizi hareket ettirin.",
    errors: "Momentum kullanmak (vücudu sallamak), dirsekleri öne/arkaya çok fazla kaçırmak.",
    met: 3.5,
    animationType: "bicep_curl"
  },
  {
    id: "ex_5",
    name: "Pull-Up",
    nameTr: "Barfiks",
    category: "Calisthenics",
    muscleGroup: "Back",
    secondaryMuscles: ["Biceps", "Core"],
    equipment: "Barfiks Barı",
    difficulty: "İleri",
    instructions: [
      "Barfiks barını omuz genişliğinden daha geniş ve üstten tutuşla kavrayın.",
      "Vücudunuzu serbestçe sarkıtın.",
      "Kürek kemiklerinizi birbirine yaklaştırarak çeneniz barı geçene kadar kendinizi çekin.",
      "Kontrollü bir şekilde başlangıç pozisyonuna geri dönün."
    ],
    tips: "Kendinizi çekerken kollarınızdan ziyade sırt kaslarınızı kullanmaya odaklanın.",
    errors: "Yarım tekrar yapmak, sallanmak (kipping), omuzları kulaklara yaklaştırmak.",
    met: 8.0,
    animationType: "pullup"
  },
  {
    id: "ex_6",
    name: "Plank",
    nameTr: "Plank",
    category: "Mobility",
    muscleGroup: "Core",
    secondaryMuscles: ["Shoulders", "Glutes"],
    equipment: "Yok (Vücut Ağırlığı)",
    difficulty: "Başlangıç",
    instructions: [
      "Ön kollarınız ve ayak parmak uçlarınız üzerinde durarak vücudunuzu yükseltin.",
      "Dirseklerinizin tam omuzlarınızın altında olduğundan emin olun.",
      "Karın, kalça ve bacaklarınızı sıkarak vücudunuzu düz bir tahta gibi tutun.",
      "Derin nefes alarak pozisyonu koruyun."
    ],
    tips: "Bakışlarınızı ellerinizin arasındaki noktaya odaklayarak boynunuzu düz tutun.",
    errors: "Kalçanın sarkması, başın aşağıya düşmesi, nefes tutmak.",
    met: 4.0,
    animationType: "plank"
  },
  {
    id: "ex_7",
    name: "Kettlebell Swing",
    nameTr: "Kettlebell Swing",
    category: "HIIT",
    muscleGroup: "Legs",
    secondaryMuscles: ["Hamstrings", "Glutes", "Core", "Shoulders"],
    equipment: "Kettlebell",
    difficulty: "Orta",
    instructions: [
      "Ayaklarınızı omuz genişliğinden biraz daha geniş açarak durun. Kettlebell'ı iki elinizle kavrayın.",
      "Kalçanızı geriye doğru bükerek kettlebell'ı bacaklarınızın arasından geriye doğru savurun.",
      "Kalçanızı güçlü bir şekilde öne doğru iterek kettlebell'ı göğüs hizasına kadar yükseltin.",
      "Ağırlığın tekrar bacak arasına inmesine izin vererek hareketi akıcı şekilde tekrarlayın."
    ],
    tips: "Hareket bir squat değil, kalça menteşesi (hip hinge) hareketidir. Gücü kalçanızdan alın.",
    errors: "Kolları kullanarak ağırlığı çekmek, sırtı yuvarlamak, dizleri çok fazla bükmek.",
    met: 9.8,
    animationType: "kb_swing"
  },
  {
    id: "ex_8",
    name: "Sun Salutation",
    nameTr: "Güneşe Selam (Surya Namaskar)",
    category: "Yoga",
    muscleGroup: "Stretching",
    secondaryMuscles: ["Whole Body", "Spine"],
    equipment: "Mat",
    difficulty: "Başlangıç",
    instructions: [
      "Matın önünde durup ellerinizi göğsünüzde birleştirin.",
      "Nefes alarak kollarınızı yukarı ve hafifçe geriye uzatın.",
      "Nefes vererek öne doğru bükülün ve ellerinizi yere koyun.",
      "Sağ ayağı geriye atın, dizinizi yere koyup göğsünüzü açın.",
      "Plank ve ardından aşağı bakan köpek pozisyonlarına geçerek seriyi tamamlayın."
    ],
    tips: "Hareketleri nefesinizle senkronize edin. Acele etmeyin.",
    errors: "Zorlayarak esnemek, nefes akışını kesmek.",
    met: 3.3,
    animationType: "yoga_flow"
  }
];

const CHALLENGES_DATABASE = [
  {
    id: "ch_1",
    name: "30 Günlük Yağ Yakma",
    duration: 30,
    xpReward: 5000,
    badgeId: "badge_fat_loss",
    badgeName: "Shred Master",
    description: "Her gün aktif kalori hedefini tuttur ve haftada en az 4 antrenman tamamla.",
    joined: false,
    progress: 0
  },
  {
    id: "ch_2",
    name: "100 Şınav Meydan Okuması",
    duration: 14,
    xpReward: 2500,
    badgeId: "badge_pushup_hero",
    badgeName: "Iron Chest",
    description: "Her gün toplam 100 şınav tamamla (setler halinde bölünebilir).",
    joined: true,
    progress: 42
  },
  {
    id: "ch_3",
    name: "10.000 Adım Serisi",
    duration: 7,
    xpReward: 1500,
    badgeId: "badge_step_champion",
    badgeName: "Road Warrior",
    description: "7 gün boyunca aralıksız olarak günlük 10.000 adım hedefini tamamla.",
    joined: false,
    progress: 0
  },
  {
    id: "ch_4",
    name: "90 Günlük Dönüşüm",
    duration: 90,
    xpReward: 15000,
    badgeId: "badge_apex_god",
    badgeName: "Apex Version",
    description: "ApexFit AI ekosisteminin tüm limitlerini zorla. Diyetini, uykunu ve antrenmanlarını kaydet.",
    joined: false,
    progress: 0
  }
];

const LEADERBOARD_DATABASE = [
  { rank: 1, name: "Yiğit Demir", level: 42, xp: 42350, avatar: "🔥", badge: "Apex God" },
  { rank: 2, name: "Melis Kaya", level: 38, xp: 38100, avatar: "⚡", badge: "HIIT Queen" },
  { rank: 3, name: "Barış Özcan", level: 35, xp: 35600, avatar: "🧠", badge: "Mind & Body" },
  { rank: 4, name: "Can Yılmaz", level: 31, xp: 31200, avatar: "💪", badge: "Iron Beast" },
  { rank: 5, name: "Selin Şahin", level: 29, xp: 29800, avatar: "🧘", badge: "Yoga Guru" }
];
