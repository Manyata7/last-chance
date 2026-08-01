/**
 * WonderKids Academy - Complete Curriculum Data (Class 1 to Class 5)
 */
window.curriculumData = {
  classes: [
    {
      id: 1,
      name: 'Class 1',
      title: 'Class 1 - Little Explorers 🌟',
      ageGroup: 'Ages 5-6',
      icon: '🐣',
      themeClass: 'c1',
      description: 'Discovering ABCs, Numbers 1–50, Varnmala, Body Parts & Animals!'
    },
    {
      id: 2,
      name: 'Class 2',
      title: 'Class 2 - Young Achievers 🚀',
      ageGroup: 'Ages 6-7',
      icon: '🎈',
      themeClass: 'c2',
      description: 'Fun Addition, 2-Letter Hindi Words, Family & Plant Parts!'
    },
    {
      id: 3,
      name: 'Class 3',
      title: 'Class 3 - Bright Learners 💡',
      ageGroup: 'Ages 7-8',
      icon: '🎨',
      themeClass: 'c3',
      description: 'Sentence Builder, Subtraction, Food & Modes of Travel!'
    },
    {
      id: 4,
      name: 'Class 4',
      title: 'Class 4 - Knowledge Champions 🏆',
      ageGroup: 'Ages 8-9',
      icon: '🚀',
      themeClass: 'c4',
      description: 'Multiplication & Division, 3–4 Letter Hindi Words & Water Resources!'
    },
    {
      id: 5,
      name: 'Class 5',
      title: 'Class 5 - Junior Scholars 🎓',
      ageGroup: 'Ages 9-10',
      icon: '🦉',
      themeClass: 'c5',
      description: 'Fractions & Decimals, Water Cycle, Internal Organs & Grammar Master!'
    }
  ],

  subjects: [
    {
      id: 'english',
      name: 'English',
      icon: '🔤',
      colorClass: 'english',
      description: 'Phonetic ABCs, Vocabulary & Sentence Building'
    },
    {
      id: 'maths',
      name: 'Maths',
      icon: '🔢',
      colorClass: 'maths',
      description: 'Counting, Addition, Fractions & Times Tables 1-20'
    },
    {
      id: 'hindi',
      name: 'Hindi (हिंदी)',
      icon: '🕉️',
      colorClass: 'hindi',
      description: 'वर्णमाला, दो/तीन/चार अक्षर के शब्द एवं वाक्य'
    },
    {
      id: 'evs',
      name: 'EVS',
      icon: '🌿',
      colorClass: 'evs',
      description: 'Animated Video Explainers for Science & Social World'
    }
  ],

  // Specific content for each class and subject
  lessons: {
    // ------------------------------------------------------------------------
    // ENGLISH LESSONS
    // ------------------------------------------------------------------------
    english: {
      1: {
        title: 'Class 1 English: ABC Alphabet & Sounds 🅰️',
        type: 'alphabet',
        description: 'Explore the 26 letters of the English Alphabet with phonics and mascot guidance!',
        letters: [
          { letter: 'A', word: 'Apple', icon: '🍎', sound: 'A is for Apple. Yum, crisp red apple!' },
          { letter: 'B', word: 'Bear', icon: '🐻', sound: 'B is for Bear. Barnaby Bear says Hello!' },
          { letter: 'C', word: 'Cat', icon: '🐱', sound: 'C is for Cat. Meow says the kitty!' },
          { letter: 'D', word: 'Dog', icon: '🐶', sound: 'D is for Dog. Woof woof, friendly dog!' },
          { letter: 'E', word: 'Elephant', icon: '🐘', sound: 'E is for Elephant. Big trunk and gentle eyes!' },
          { letter: 'F', word: 'Fish', icon: '🐟', sound: 'F is for Fish. Swimming gracefully in water!' },
          { letter: 'G', word: 'Giraffe', icon: '🦒', sound: 'G is for Giraffe. Tall neck reaching the trees!' },
          { letter: 'H', word: 'House', icon: '🏠', sound: 'H is for House. A cozy place for family!' },
          { letter: 'I', word: 'Ice Cream', icon: '🍦', sound: 'I is for Ice Cream. Sweet and cool treat!' },
          { letter: 'J', word: 'Jungle', icon: '🌴', sound: 'J is for Jungle. Full of wild green plants!' },
          { letter: 'K', word: 'Kite', icon: '🪁', sound: 'K is for Kite. Flying high in the sky!' },
          { letter: 'L', word: 'Lion', icon: '🦁', sound: 'L is for Lion. King of the jungle!' },
          { letter: 'M', word: 'Monkey', icon: '🐒', sound: 'M is for Monkey. Playful and loves bananas!' },
          { letter: 'N', word: 'Nest', icon: '🪹', sound: 'N is for Nest. Warm home for little birds!' },
          { letter: 'O', word: 'Owl', icon: '🦉', sound: 'O is for Owl. Wise Professor Ollie!' },
          { letter: 'P', word: 'Pencil', icon: '✏️', sound: 'P is for Pencil. Great for drawing stars!' },
          { letter: 'Q', word: 'Queen', icon: '👑', sound: 'Q is for Queen. Wearing a shiny gold crown!' },
          { letter: 'R', word: 'Robot', icon: '🤖', sound: 'R is for Robot. Beep the curious robot!' },
          { letter: 'S', word: 'Sun', icon: '☀️', sound: 'S is for Sun. Bright and warm in the sky!' },
          { letter: 'T', word: 'Tree', icon: '🌳', sound: 'T is for Tree. Giving shade and fresh air!' },
          { letter: 'U', word: 'Umbrella', icon: '☂️', sound: 'U is for Umbrella. Keeping us dry in rain!' },
          { letter: 'V', word: 'Violin', icon: '🎻', sound: 'V is for Violin. Making sweet musical sounds!' },
          { letter: 'W', word: 'Watermelon', icon: '🍉', sound: 'W is for Watermelon. Juicy and delicious!' },
          { letter: 'X', word: 'Xylophone', icon: '🎼', sound: 'X is for Xylophone. Musical rainbow bars!' },
          { letter: 'Y', word: 'Yacht', icon: '⛵', sound: 'Y is for Yacht. Sailing on blue ocean waves!' },
          { letter: 'Z', word: 'Zebra', icon: '🦓', sound: 'Z is for Zebra. Beautiful black and white stripes!' }
        ]
      },
      2: {
        title: 'Class 2 English: Words & Naming 📝',
        type: 'wordMatch',
        description: 'Match naming words with their cute pictures!',
        words: [
          { word: 'Sun', icon: '☀️' },
          { word: 'Star', icon: '⭐' },
          { word: 'Book', icon: '📖' },
          { word: 'Flower', icon: '🌸' },
          { word: 'Bird', icon: '🐦' }
        ]
      },
      3: {
        title: 'Class 3 English: Sentence Formation 🧩',
        type: 'sentenceBuilder',
        description: 'Arrange the word tiles in order to build correct sentences!',
        sentences: [
          { target: 'The cat sits on the mat.', words: ['The', 'cat', 'sits', 'on', 'the', 'mat.'] },
          { target: 'Barnaby Bear loves sweet honey.', words: ['Barnaby', 'Bear', 'loves', 'sweet', 'honey.'] },
          { target: 'We play happily in the park.', words: ['We', 'play', 'happily', 'in', 'the', 'park.'] }
        ]
      },
      4: {
        title: 'Class 4 English: Advanced Sentence Building 📚',
        type: 'sentenceBuilder',
        description: 'Master subjects, predicates, and conjunctions!',
        sentences: [
          { target: 'The sun shines brightly because it is daytime.', words: ['The', 'sun', 'shines', 'brightly', 'because', 'it', 'is', 'daytime.'] },
          { target: 'Professor Ollie teaches us exciting science lessons.', words: ['Professor', 'Ollie', 'teaches', 'us', 'exciting', 'science', 'lessons.'] }
        ]
      },
      5: {
        title: 'Class 5 English: Complex Grammar & Punctuation 🏆',
        type: 'sentenceBuilder',
        description: 'Construct complex clauses and apply punctuation rules!',
        sentences: [
          { target: 'Although it rained heavily, we completed our school project.', words: ['Although', 'it', 'rained', 'heavily,', 'we', 'completed', 'our', 'school', 'project.'] },
          { target: 'Kindness and honesty build strong lifelong friendships.', words: ['Kindness', 'and', 'honesty', 'build', 'strong', 'lifelong', 'friendships.'] }
        ]
      }
    },

    // ------------------------------------------------------------------------
    // MATHS LESSONS
    // ------------------------------------------------------------------------
    maths: {
      1: {
        title: 'Class 1 Maths: Numbers 1–50 & Times Tables 1–12 🍎',
        type: 'mathsClass1',
        maxNumber: 50,
        maxTable: 12,
        description: 'Interactive visual counting with animated apples plus Times Tables 1 to 12!'
      },
      2: {
        title: 'Class 2 Maths: Addition & Times Tables 1–12 ➕',
        type: 'mathsClass2',
        maxNumber: 50,
        maxTable: 12,
        description: 'Visual block addition games plus Times Tables 1 to 12!'
      },
      3: {
        title: 'Class 3 Maths: Counting 1–100 & Subtraction 🎈',
        type: 'mathsClass3',
        maxNumber: 100,
        maxTable: 12,
        description: 'Pop floating balloons to solve subtraction problems and practice Times Tables 1–12!'
      },
      4: {
        title: 'Class 4 Maths: Multiplication & Division ✖️➗',
        type: 'mathsClass4',
        maxNumber: 500,
        maxTable: 20,
        description: 'Solve multiplication and division arrays plus Times Tables 1 to 20!'
      },
      5: {
        title: 'Class 5 Maths: Fractions, Decimals & Tables 🍕',
        type: 'mathsClass5',
        maxNumber: 1000,
        maxTable: 20,
        description: 'Interactive pizza fraction slicer, decimals & Times Tables 1 to 20!'
      }
    },

    // ------------------------------------------------------------------------
    // HINDI LESSONS (हिंदी)
    // ------------------------------------------------------------------------
    hindi: {
      1: {
        title: 'Class 1 Hindi: वर्णमाला (Varnmala) 🕉️',
        type: 'hindiVarnmala',
        description: 'स्वर (अ - अः) और व्यंजन (क - ज्ञ) बोलकर और देखकर सीखें!',
        swar: [
          { char: 'अ', word: 'अनार', icon: '🍎' },
          { char: 'आ', word: 'आम', icon: '🥭' },
          { char: 'इ', word: 'इमली', icon: '🫘' },
          { char: 'ई', word: 'ईख', icon: '🌾' },
          { char: 'उ', word: 'उल्लू', icon: '🦉' },
          { char: 'ऊ', word: 'ऊन', icon: '🧶' },
          { char: 'ऋ', word: 'ऋषि', icon: '🧘' },
          { char: 'ए', word: 'एड़ी', icon: '🦶' },
          { char: 'ऐ', word: 'ऐनक', icon: '👓' },
          { char: 'ओ', word: 'ओखली', icon: '🥣' },
          { char: 'औ', word: 'औरत', icon: '👩' },
          { char: 'अं', word: 'अंगूर', icon: '🍇' },
          { char: 'अः', word: 'अतः', icon: '✨' }
        ],
        vyanjan: [
          { char: 'क', word: 'कमल', icon: '🪷' },
          { char: 'ख', word: 'खरगोश', icon: '🐇' },
          { char: 'ग', word: 'गमला', icon: '🪴' },
          { char: 'घ', word: 'घर', icon: '🏠' },
          { char: 'च', word: 'चम्मच', icon: '🥄' },
          { char: 'छ', word: 'छाता', icon: '☂️' },
          { char: 'ज', word: 'जहाज', icon: '🚢' },
          { char: 'झ', word: 'झंडा', icon: '🇮🇳' },
          { char: 'ट', word: 'टमाटर', icon: '🍅' },
          { char: 'ठ', word: 'ठेला', icon: '🛒' },
          { char: 'ड', word: 'डमरू', icon: '🪘' },
          { char: 'ढ', word: 'ढोलक', icon: '🥁' },
          { char: 'त', word: 'तरबूज', icon: '🍉' },
          { char: 'थ', word: 'थर्मस', icon: '🍶' },
          { char: 'द', word: 'दवात', icon: '🖋️' },
          { char: 'ध', word: 'धनुष', icon: '🏹' },
          { char: 'न', word: 'नल', icon: '🚰' },
          { char: 'प', word: 'पतंग', icon: '🪁' },
          { char: 'फ', word: 'फल', icon: '🍎' },
          { char: 'ब', word: 'बस', icon: '🚌' },
          { char: 'भ', word: 'भालू', icon: '🐻' },
          { char: 'म', word: 'मछली', icon: '🐟' },
          { char: 'य', word: 'यज्ञ', icon: '🔥' },
          { char: 'र', word: 'रथ', icon: '🛷' },
          { char: 'ल', word: 'लट्टू', icon: '🪀' },
          { char: 'व', word: 'वक', icon: '🦩' },
          { char: 'श', word: 'शलजम', icon: '🧅' },
          { char: 'ष', word: 'षट्कोण', icon: '🔷' },
          { char: 'स', word: 'सपेरा', icon: '🐍' },
          { char: 'ह', word: 'हाथी', icon: '🐘' }
        ]
      },
      2: {
        title: 'Class 2 Hindi: दो अक्षर के शब्द 🏡',
        type: 'hindi2Letter',
        description: 'सरल दो अक्षर वाले शब्द सीखें (घर, फल, जल, बस, नल)!',
        words: [
          { word: 'घर', breakdown: 'घ + र = घर', meaning: 'House', icon: '🏠' },
          { word: 'फल', breakdown: 'फ + ल = फल', meaning: 'Fruit', icon: '🍎' },
          { word: 'जल', breakdown: 'ज + ल = जल', meaning: 'Water', icon: '💧' },
          { word: 'बस', breakdown: 'ब + स = बस', meaning: 'Bus', icon: '🚌' },
          { word: 'नल', breakdown: 'न + ल = नल', meaning: 'Tap', icon: '🚰' },
          { word: 'खत', breakdown: 'ख + त = खत', meaning: 'Letter', icon: '✉️' },
          { word: 'जग', breakdown: 'ज + ग = जग', meaning: 'Jug', icon: '🥛' }
        ]
      },
      3: {
        title: 'Class 3 Hindi: तीन अक्षर के शब्द 🪷',
        type: 'hindi2Letter',
        description: 'तीन अक्षर वाले शब्द समझें और बोलें!',
        words: [
          { word: 'कमल', breakdown: 'क + म + ल = कमल', meaning: 'Lotus', icon: '🪷' },
          { word: 'बटन', breakdown: 'ब + ट + न = बटन', meaning: 'Button', icon: '🔘' },
          { word: 'कलम', breakdown: 'क + ल + म = कलम', meaning: 'Pen', icon: '🖊️' },
          { word: 'सड़क', breakdown: 'स + ड़ + क = सड़क', meaning: 'Road', icon: '🛣️' }
        ]
      },
      4: {
        title: 'Class 4 Hindi: तीन-चार अक्षर के शब्द एवं वाक्य 🌳',
        type: 'hindiSentence',
        description: 'तीन-चार अक्षर के शब्द (बरगद, शर्बत) तथा सरल वाक्य बनाना!',
        words: [
          { word: 'बरगद', meaning: 'Banyan Tree', icon: '🌳' },
          { word: 'शर्बत', meaning: 'Sweet Juice', icon: '🧃' },
          { word: 'अचकन', meaning: 'Coat', icon: '🧥' },
          { word: 'सर्कस', meaning: 'Circus', icon: '🎪' }
        ],
        sentences: [
          { target: 'अमन घर चल।', breakdown: 'अमन (Aman) + घर (Home) + चल (Go)' },
          { target: 'नमन जल भर।', breakdown: 'नमन (Naman) + जल (Water) + भर (Fill)' },
          { target: 'सब मिलकर पढ़ो।', breakdown: 'सब (Everyone) + मिलकर (Together) + पढ़ो (Study)' }
        ]
      },
      5: {
        title: 'Class 5 Hindi: वाक्य रचना एवं व्याकरण 🇮🇳',
        type: 'hindiSentence',
        description: 'उन्नत वाक्य निर्माण एवं नैतिक विचार!',
        sentences: [
          { target: 'सच्चाई और ईमानदारी जीवन की पूंजी है।', breakdown: 'Truth & Honesty are key to life.' },
          { target: 'हमें सदैव गुरुजनों का आदर करना चाहिए।', breakdown: 'Always respect teachers and elders.' }
        ]
      }
    },

    // ------------------------------------------------------------------------
    // EVS (ENVIRONMENTAL STUDIES) LESSONS - Animated Video Explainer Decks
    // ------------------------------------------------------------------------
    evs: {
      1: {
        title: 'Class 1 EVS: Body Parts, Places & Animals 🐾',
        type: 'evsTheater',
        slides: [
          {
            title: 'My Body Parts 👁️👂',
            icon: '🧍',
            narrative: 'Our body is amazing! We use our eyes to see colorful rainbows, ears to hear music, hands to draw pictures, and feet to dance!'
          },
          {
            title: 'Places in Our Neighborhood 🏫🏡',
            icon: '🏙️',
            narrative: 'We live in a friendly neighborhood! We study at school, play with friends in the green park, and buy fresh apples at the market.'
          },
          {
            title: 'Types of Animals 🐶🦁🐬',
            icon: '🐾',
            narrative: 'Animals live all around us! Domestic animals like dogs and cows live with us. Wild animals like lions live in forests, and fish swim in rivers!'
          }
        ]
      },
      2: {
        title: 'Class 2 EVS: Family Relations & Plant Parts 🌿',
        type: 'evsTheater',
        slides: [
          {
            title: 'Family & Loving Relations 👨‍👩‍👧‍👦',
            icon: '❤️',
            narrative: 'Family is our loving circle! Grandparents share wonderful stories, parents care for us, and brothers and sisters share toys!'
          },
          {
            title: 'Parts of a Green Plant 🌱🌸',
            icon: '🪴',
            narrative: 'Plants have underground roots that drink water, a strong stem that stands tall, green leaves that catch sunlight, and beautiful sweet flowers!'
          }
        ]
      },
      3: {
        title: 'Class 3 EVS: Family, Healthy Food & Transport 🚚',
        type: 'evsTheater',
        slides: [
          {
            title: 'Family & Friends 🤝',
            icon: '👨‍👩‍👧',
            narrative: 'Friends and family make our lives joyful! Helping each other and working together brings happiness to everyone.'
          },
          {
            title: 'Healthy Food Groups 🍎🥕🥛',
            icon: '🥗',
            narrative: 'Food gives us energy to play and learn! Fruits and veggies protect us from falling sick, while milk makes our bones super strong.'
          },
          {
            title: 'Types of Transportation 🚗✈️🚢',
            icon: '🚦',
            narrative: 'We travel in three ways: Land transport like buses and cars, Air transport like airplanes, and Water transport like ships!'
          }
        ]
      },
      4: {
        title: 'Class 4 EVS: Water Resources, Houses & Cooking 🏡💧',
        type: 'evsTheater',
        slides: [
          {
            title: 'Food for Health & Cooking Methods 🍲',
            icon: '🍳',
            narrative: 'Cooking makes food tasty and safe to eat! We use boiling for rice, baking for bread, frying for crunchy snacks, and steaming for momos.'
          },
          {
            title: 'Precious Water Resources 💧🌧️',
            icon: '🌊',
            narrative: 'Water is life! Rivers, lakes, wells, and rain give us clean water. We must turn off taps and never waste a single drop!'
          },
          {
            title: 'Types of Houses Around the World 🏠⛺🧊',
            icon: '🏕️',
            narrative: 'People build different houses depending on weather! Pucca houses of brick, Kutcha houses of bamboo, Igloos in icy lands, and Stilt houses in rain!'
          }
        ]
      },
      5: {
        title: 'Class 5 EVS: Water Cycle, Teeth & Internal Organs 🫀🌧️',
        type: 'evsTheater',
        slides: [
          {
            title: 'The Great Water Cycle 🌧️☀️☁️',
            icon: '💧',
            narrative: 'Water moves in a endless circle! Sun warms ocean water into vapor (Evaporation), vapors cool into fluffy clouds (Condensation), and clouds rain down (Precipitation)!'
          },
          {
            title: 'Types of Human Teeth 🦷',
            icon: '😁',
            narrative: 'We have 32 adult teeth! Sharp Incisors bite food, pointed Canines tear food, and flat Molars grind food finely so we digest well.'
          },
          {
            title: 'Internal Body Organs 🧠🫀🫁',
            icon: '🫁',
            narrative: 'Inside us, our Brain thinks, Heart pumps red blood, Lungs breathe fresh oxygen, and Stomach digests delicious food!'
          },
          {
            title: 'Landforms & Protecting Our Planet ⛰️🏞️🌴',
            icon: '🌍',
            narrative: 'Earth has mountains, plains, valleys, and deserts! Planting trees and keeping rivers clean protects our beautiful home planet.'
          }
        ]
      }
    }
  }
};
