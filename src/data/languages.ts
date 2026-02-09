import { LanguageData } from '@/types';

export const languageData: LanguageData = {
  yoruba: {
    name: "Yoruba",
    greeting: "Ẹ káàbọ̀",
    flag: "🇳🇬",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ẹ káàárọ̀",
            pronunciation: "eh-KAH-ah-roh",
            options: ["Good morning", "Good night", "Thank you", "Goodbye"],
            correct: 0
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good evening' in Yoruba?",
            options: ["Ẹ káàárọ̀", "Ẹ kú alẹ́", "Ẹ káàsán", "Ó dàbọ̀"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ó dàbọ̀",
            pronunciation: "oh-DAH-boh",
            options: ["Hello", "Thank you", "Goodbye", "Please"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ẹ kú alẹ́' mean?",
            options: ["Good morning", "Good afternoon", "Good evening", "Good night"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Hello' in Yoruba?",
            options: ["Báwo ni", "Ẹ nlẹ́", "Ó dàbọ̀", "Ẹ ṣé"],
            correct: 1
          }
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What is 'one' in Yoruba?",
            options: ["Méjì", "Ọ̀kan", "Mẹ́ta", "Mẹ́rin"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Méjì' mean?",
            word: "Méjì",
            pronunciation: "MEH-jee",
            options: ["One", "Two", "Three", "Four"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'three' in Yoruba?",
            options: ["Mẹ́rin", "Mẹ́ta", "Márùn-ún", "Mẹ́fà"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What number is 'Mẹ́rin'?",
            word: "Mẹ́rin",
            pronunciation: "MEH-rin",
            options: ["Three", "Four", "Five", "Six"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'five' in Yoruba?",
            options: ["Mẹ́rin", "Márùn-ún", "Mẹ́fà", "Méje"],
            correct: 1
          }
        ]
      },
      {
        id: 3,
        title: "Family",
        icon: "👨‍👩‍👧",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Bàbá' mean?",
            word: "Bàbá",
            pronunciation: "BAH-bah",
            options: ["Mother", "Father", "Brother", "Sister"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'mother' in Yoruba?",
            options: ["Bàbá", "Màmá/Ìyá", "Ẹ̀gbọ́n", "Àbúrò"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ọmọ' mean?",
            word: "Ọmọ",
            pronunciation: "OH-moh",
            options: ["Parent", "Child", "Uncle", "Aunt"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'older sibling' in Yoruba?",
            options: ["Àbúrò", "Ẹ̀gbọ́n", "Ọmọ", "Bàbá"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Àbúrò' mean?",
            word: "Àbúrò",
            pronunciation: "ah-BOO-roh",
            options: ["Older sibling", "Younger sibling", "Parent", "Grandparent"],
            correct: 1
          }
        ]
      },
      {
        id: 4,
        title: "Common Phrases",
        icon: "💬",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Ẹ ṣé' mean?",
            word: "Ẹ ṣé",
            pronunciation: "eh-SHEH",
            options: ["Please", "Thank you", "Sorry", "You're welcome"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Please' in Yoruba?",
            options: ["Ẹ ṣé", "Ẹ jọ̀wọ́", "Pẹ̀lẹ́", "Ó dàbọ̀"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Pẹ̀lẹ́' mean?",
            word: "Pẹ̀lẹ́",
            pronunciation: "PEH-leh",
            options: ["Hello", "Thank you", "Sorry/Take it easy", "Goodbye"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you ask 'How are you?' in Yoruba?",
            options: ["Ẹ ṣé", "Báwo ni?", "Kí ni orúkọ rẹ?", "Ẹ jọ̀wọ́"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Mo wà dáadáa' mean?",
            word: "Mo wà dáadáa",
            pronunciation: "moh-WAH-dah-dah",
            options: ["I'm fine", "I'm hungry", "I'm tired", "I'm happy"],
            correct: 0
          }
        ]
      },
      {
        id: 5,
        title: "Food",
        icon: "🍲",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Oúnjẹ' mean?",
            word: "Oúnjẹ",
            pronunciation: "oh-OON-jeh",
            options: ["Water", "Food", "Rice", "Meat"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'water' in Yoruba?",
            options: ["Oúnjẹ", "Omi", "Ẹran", "Ìrẹsì"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'Ẹran' in English?",
            word: "Ẹran",
            pronunciation: "EH-rahn",
            options: ["Fish", "Chicken", "Meat", "Vegetable"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'I am hungry' in Yoruba?",
            options: ["Omi wù mí", "Ebi ń pa mí", "Mo fẹ́ jẹun", "Oúnjẹ dára"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ìrẹsì' mean?",
            word: "Ìrẹsì",
            pronunciation: "ee-REH-see",
            options: ["Beans", "Yam", "Rice", "Plantain"],
            correct: 2
          }
        ]
      }
    ]
  },
  igbo: {
    name: "Igbo",
    greeting: "Nnọọ",
    flag: "🇳🇬",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ụtụtụ ọma",
            pronunciation: "oo-TOO-too OH-mah",
            options: ["Good morning", "Good night", "Thank you", "Goodbye"],
            correct: 0
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good evening' in Igbo?",
            options: ["Ụtụtụ ọma", "Ehihie ọma", "Mgbede ọma", "Ka ọ dị"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ka ọ dị",
            pronunciation: "kah-OH-dee",
            options: ["Hello", "Thank you", "Goodbye", "Please"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Nnọọ' mean?",
            word: "Nnọọ",
            pronunciation: "NNAW-aw",
            options: ["Goodbye", "Welcome/Hello", "Thank you", "Sorry"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good afternoon' in Igbo?",
            options: ["Ụtụtụ ọma", "Ehihie ọma", "Mgbede ọma", "Anyasị ọma"],
            correct: 1
          }
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What is 'one' in Igbo?",
            options: ["Abụọ", "Otu", "Atọ", "Anọ"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Abụọ' mean?",
            word: "Abụọ",
            pronunciation: "ah-BOO-oh",
            options: ["One", "Two", "Three", "Four"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'three' in Igbo?",
            options: ["Anọ", "Atọ", "Ise", "Isii"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What number is 'Anọ'?",
            word: "Anọ",
            pronunciation: "ah-NAW",
            options: ["Three", "Four", "Five", "Six"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'five' in Igbo?",
            options: ["Anọ", "Ise", "Isii", "Asaa"],
            correct: 1
          }
        ]
      },
      {
        id: 3,
        title: "Family",
        icon: "👨‍👩‍👧",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Nna' mean?",
            word: "Nna",
            pronunciation: "NNAH",
            options: ["Mother", "Father", "Brother", "Sister"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'mother' in Igbo?",
            options: ["Nna", "Nne", "Nwanne", "Nwa"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Nwa' mean?",
            word: "Nwa",
            pronunciation: "NWAH",
            options: ["Parent", "Child", "Uncle", "Aunt"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'sibling' in Igbo?",
            options: ["Nwa", "Nwanne", "Nna", "Nne"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ezinụlọ' mean?",
            word: "Ezinụlọ",
            pronunciation: "eh-zee-NOO-law",
            options: ["Father", "Mother", "Family", "Home"],
            correct: 2
          }
        ]
      },
      {
        id: 4,
        title: "Common Phrases",
        icon: "💬",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Daalụ' mean?",
            word: "Daalụ",
            pronunciation: "DAH-loo",
            options: ["Please", "Thank you", "Sorry", "You're welcome"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Please' in Igbo?",
            options: ["Daalụ", "Biko", "Ndo", "Ọ dị mma"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ndo' mean?",
            word: "Ndo",
            pronunciation: "NDOH",
            options: ["Hello", "Thank you", "Sorry", "Goodbye"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you ask 'How are you?' in Igbo?",
            options: ["Daalụ", "Kedụ?", "Gịnị bụ aha gị?", "Biko"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ọ dị mma' mean?",
            word: "Ọ dị mma",
            pronunciation: "aw-DEE-mah",
            options: ["I'm fine/It's good", "I'm hungry", "I'm tired", "I'm happy"],
            correct: 0
          }
        ]
      },
      {
        id: 5,
        title: "Food",
        icon: "🍲",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Nri' mean?",
            word: "Nri",
            pronunciation: "NREE",
            options: ["Water", "Food", "Rice", "Meat"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'water' in Igbo?",
            options: ["Nri", "Mmiri", "Anụ", "Ọsịkapa"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'Anụ' in English?",
            word: "Anụ",
            pronunciation: "ah-NOO",
            options: ["Fish", "Chicken", "Meat", "Vegetable"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'I am hungry' in Igbo?",
            options: ["Mmiri na-agụ m", "Agụụ na-agụ m", "Achọrọ m nri", "Nri dị mma"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ji' mean?",
            word: "Ji",
            pronunciation: "JEE",
            options: ["Beans", "Yam", "Rice", "Plantain"],
            correct: 1
          }
        ]
      }
    ]
  },
  hausa: {
    name: "Hausa",
    greeting: "Sannu",
    flag: "🇳🇬",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ina kwana",
            pronunciation: "ee-NAH KWAH-nah",
            options: ["Good morning", "Good night", "Thank you", "Goodbye"],
            correct: 0
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good evening' in Hausa?",
            options: ["Ina kwana", "Ina wuni", "Barka da yamma", "Sai anjima"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Sai anjima",
            pronunciation: "sai-ahn-JEE-mah",
            options: ["Hello", "Thank you", "See you later", "Please"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Sannu' mean?",
            word: "Sannu",
            pronunciation: "SAHN-noo",
            options: ["Goodbye", "Hello/Welcome", "Thank you", "Sorry"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good afternoon' in Hausa?",
            options: ["Ina kwana", "Ina wuni", "Barka da rana", "Barka da yamma"],
            correct: 2
          }
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What is 'one' in Hausa?",
            options: ["Biyu", "Ɗaya", "Uku", "Huɗu"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Biyu' mean?",
            word: "Biyu",
            pronunciation: "BEE-yoo",
            options: ["One", "Two", "Three", "Four"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'three' in Hausa?",
            options: ["Huɗu", "Uku", "Biyar", "Shida"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What number is 'Huɗu'?",
            word: "Huɗu",
            pronunciation: "HOO-doo",
            options: ["Three", "Four", "Five", "Six"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'five' in Hausa?",
            options: ["Huɗu", "Biyar", "Shida", "Bakwai"],
            correct: 1
          }
        ]
      },
      {
        id: 3,
        title: "Family",
        icon: "👨‍👩‍👧",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Baba' mean?",
            word: "Baba",
            pronunciation: "BAH-bah",
            options: ["Mother", "Father", "Brother", "Sister"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'mother' in Hausa?",
            options: ["Baba", "Mama/Uwa", "Ɗan'uwa", "Yarinya"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ɗa' mean?",
            word: "Ɗa",
            pronunciation: "DAH",
            options: ["Parent", "Child/Son", "Uncle", "Aunt"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'brother' in Hausa?",
            options: ["Ɗa", "Ɗan'uwa", "Baba", "Mama"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Iyali' mean?",
            word: "Iyali",
            pronunciation: "ee-YAH-lee",
            options: ["Father", "Mother", "Family", "Home"],
            correct: 2
          }
        ]
      },
      {
        id: 4,
        title: "Common Phrases",
        icon: "💬",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Na gode' mean?",
            word: "Na gode",
            pronunciation: "nah-GOH-deh",
            options: ["Please", "Thank you", "Sorry", "You're welcome"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Please' in Hausa?",
            options: ["Na gode", "Don Allah", "Yi haƙuri", "Madalla"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Yi haƙuri' mean?",
            word: "Yi haƙuri",
            pronunciation: "yee-hah-KOO-ree",
            options: ["Hello", "Thank you", "Sorry/Be patient", "Goodbye"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you ask 'How are you?' in Hausa?",
            options: ["Na gode", "Yaya kake?", "Menene sunanka?", "Don Allah"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Lafiya lau' mean?",
            word: "Lafiya lau",
            pronunciation: "lah-FEE-yah LAU",
            options: ["I'm very fine", "I'm hungry", "I'm tired", "I'm happy"],
            correct: 0
          }
        ]
      },
      {
        id: 5,
        title: "Food",
        icon: "🍲",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Abinci' mean?",
            word: "Abinci",
            pronunciation: "ah-BIN-chee",
            options: ["Water", "Food", "Rice", "Meat"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'water' in Hausa?",
            options: ["Abinci", "Ruwa", "Nama", "Shinkafa"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'Nama' in English?",
            word: "Nama",
            pronunciation: "NAH-mah",
            options: ["Fish", "Chicken", "Meat", "Vegetable"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'I am hungry' in Hausa?",
            options: ["Ina jin ƙishirwa", "Ina jin yunwa", "Ina son abinci", "Abinci ya yi daɗi"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Shinkafa' mean?",
            word: "Shinkafa",
            pronunciation: "shin-KAH-fah",
            options: ["Beans", "Yam", "Rice", "Plantain"],
            correct: 2
          }
        ]
      }
    ]
  },
  bini: {
    name: "Bini (Edo)",
    greeting: "Ób'ókhían",
    flag: "🇳🇬",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ób'ówie",
            pronunciation: "oh-BOH-wee-eh",
            options: ["Good morning", "Good night", "Thank you", "Goodbye"],
            correct: 0
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good evening' in Bini?",
            options: ["Ób'ówie", "Ób'ávàn", "Ób'ótà", "Ọ̀yá dé"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ọ̀yá dé",
            pronunciation: "oh-YAH-deh",
            options: ["Hello", "Thank you", "Goodbye", "Please"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Kóyo' mean?",
            word: "Kóyo",
            pronunciation: "KOH-yoh",
            options: ["Goodbye", "Hello/Welcome", "Thank you", "Sorry"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good afternoon' in Bini?",
            options: ["Ób'ówie", "Ób'ávàn", "Ób'ótà", "Kóyo"],
            correct: 1
          }
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What is 'one' in Bini?",
            options: ["Èvá", "Ọ̀kpá", "Èhá", "Ènẹ́"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Èvá' mean?",
            word: "Èvá",
            pronunciation: "eh-VAH",
            options: ["One", "Two", "Three", "Four"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'three' in Bini?",
            options: ["Ènẹ́", "Èhá", "Isẹ̀n", "Èhàn"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What number is 'Ènẹ́'?",
            word: "Ènẹ́",
            pronunciation: "eh-NEH",
            options: ["Three", "Four", "Five", "Six"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'five' in Bini?",
            options: ["Ènẹ́", "Isẹ̀n", "Èhàn", "Íhinrọ́n"],
            correct: 1
          }
        ]
      },
      {
        id: 3,
        title: "Family",
        icon: "👨‍👩‍👧",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Erha' mean?",
            word: "Erha",
            pronunciation: "EH-rah",
            options: ["Mother", "Father", "Brother", "Sister"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'mother' in Bini?",
            options: ["Erha", "Iye", "Ọmọ", "Ẹ̀gbọn"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ọmọ' mean?",
            word: "Ọmọ",
            pronunciation: "OH-moh",
            options: ["Parent", "Child", "Uncle", "Aunt"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'sibling' in Bini?",
            options: ["Ọmọ", "Ọ̀viẹ̀n", "Erha", "Iye"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Égbé' mean?",
            word: "Égbé",
            pronunciation: "EH-gbeh",
            options: ["Father", "Mother", "Family", "Home"],
            correct: 2
          }
        ]
      },
      {
        id: 4,
        title: "Common Phrases",
        icon: "💬",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Ù rúésé' mean?",
            word: "Ù rúésé",
            pronunciation: "oo-ROO-eh-seh",
            options: ["Please", "Thank you", "Sorry", "You're welcome"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Please' in Bini?",
            options: ["Ù rúésé", "Dọ̀ mwẹ̀n", "Ò sà rẹ́n", "Ọ̀yá dé"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ò sà rẹ́n' mean?",
            word: "Ò sà rẹ́n",
            pronunciation: "oh-SAH-rehn",
            options: ["Hello", "Thank you", "Sorry", "Goodbye"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you ask 'How are you?' in Bini?",
            options: ["Ù rúésé", "Ọ̀vbékhàn?", "Dé ẹ̀rẹ̀n?", "Dọ̀ mwẹ̀n"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'I rrí' mean?",
            word: "I rrí",
            pronunciation: "ee-RREE",
            options: ["I'm fine", "I'm hungry", "I'm tired", "I'm happy"],
            correct: 0
          }
        ]
      },
      {
        id: 5,
        title: "Food",
        icon: "🍲",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Evbàré' mean?",
            word: "Evbàré",
            pronunciation: "ehv-BAH-reh",
            options: ["Water", "Food", "Rice", "Meat"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'water' in Bini?",
            options: ["Evbàré", "Àmẹ̀n", "Ẹ̀rà", "Ìzé"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'Ẹ̀rà' in English?",
            word: "Ẹ̀rà",
            pronunciation: "eh-RAH",
            options: ["Fish", "Chicken", "Meat", "Vegetable"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'I am hungry' in Bini?",
            options: ["Àmẹ̀n hía mwẹ̀n", "Ọ̀kpàn hía mwẹ̀n", "Ì ghá ré evbàré", "Evbàré mà"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ìzé' mean?",
            word: "Ìzé",
            pronunciation: "ee-ZEH",
            options: ["Beans", "Yam", "Rice", "Plantain"],
            correct: 2
          }
        ]
      }
    ]
  },
  eka: {
    name: "Agbor/Eka",
    greeting: "Ndeewo",
    flag: "🇳🇬",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Ísààchí",
            pronunciation: "ee-SAH-ah-chee",
            options: ["Good morning", "Good night", "Thank you", "Goodbye"],
            correct: 0
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good evening' in Eka?",
            options: ["Ísààchí", "Ísẹ̀ẹ̀ré", "Dáálụ́", "Ísààfịọ́n"],
            correct: 3
          },
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Nọọ̀",
            pronunciation: "NAW-aw",
            options: ["Hello", "Thank you", "Goodbye", "Welcome"],
            correct: 3
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ndeewo' mean?",
            word: "Ndeewo",
            pronunciation: "NDEH-eh-woh",
            options: ["Goodbye", "Hello/Greetings", "Thank you", "Sorry"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good afternoon' in Eka?",
            options: ["Ísààchí", "Ísẹ̀ẹ̀ré", "Ísààfịọ́n", "Ndeewo"],
            correct: 1
          }
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What is 'one' in Eka?",
            options: ["Àbụ̀ọ́", "Ótù", "Àtọ́", "Ànọ̀"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Àbụ̀ọ́' mean?",
            word: "Àbụ̀ọ́",
            pronunciation: "ah-BOO-oh",
            options: ["One", "Two", "Three", "Four"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'three' in Eka?",
            options: ["Ànọ̀", "Àtọ́", "Ísé", "Ísíì"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What number is 'Ànọ̀'?",
            word: "Ànọ̀",
            pronunciation: "ah-NAW",
            options: ["Three", "Four", "Five", "Six"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'five' in Eka?",
            options: ["Ànọ̀", "Ísé", "Ísíì", "Ásáà"],
            correct: 1
          }
        ]
      },
      {
        id: 3,
        title: "Family",
        icon: "👨‍👩‍👧",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Nnà' mean?",
            word: "Nnà",
            pronunciation: "NNAH",
            options: ["Mother", "Father", "Brother", "Sister"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'mother' in Eka?",
            options: ["Nnà", "Nnẹ̀", "Nwànnẹ́", "Nwá"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Nwá' mean?",
            word: "Nwá",
            pronunciation: "NWAH",
            options: ["Parent", "Child", "Uncle", "Aunt"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'sibling' in Eka?",
            options: ["Nwá", "Nwànnẹ́", "Nnà", "Nnẹ̀"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ézínụ́lọ̀' mean?",
            word: "Ézínụ́lọ̀",
            pronunciation: "eh-ZEE-noo-law",
            options: ["Father", "Mother", "Family", "Home"],
            correct: 2
          }
        ]
      },
      {
        id: 4,
        title: "Common Phrases",
        icon: "💬",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Dáálụ́' mean?",
            word: "Dáálụ́",
            pronunciation: "DAH-loo",
            options: ["Please", "Thank you", "Sorry", "You're welcome"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Please' in Eka?",
            options: ["Dáálụ́", "Bíkọ́", "Ndọ̀", "Ọ̀ dí ḿmà"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ndọ̀' mean?",
            word: "Ndọ̀",
            pronunciation: "NDOH",
            options: ["Hello", "Thank you", "Sorry", "Goodbye"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you ask 'How are you?' in Eka?",
            options: ["Dáálụ́", "Kédụ̀?", "Gị́nị̀ bụ́ àfà gị́?", "Bíkọ́"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ọ̀ dí ḿmà' mean?",
            word: "Ọ̀ dí ḿmà",
            pronunciation: "aw-DEE-mah",
            options: ["I'm fine/It's good", "I'm hungry", "I'm tired", "I'm happy"],
            correct: 0
          }
        ]
      },
      {
        id: 5,
        title: "Food",
        icon: "🍲",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Nrí' mean?",
            word: "Nrí",
            pronunciation: "NREE",
            options: ["Water", "Food", "Rice", "Meat"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'water' in Eka?",
            options: ["Nrí", "Mmírí", "Ànụ́", "Ọ́síkápà"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'Ànụ́' in English?",
            word: "Ànụ́",
            pronunciation: "ah-NOO",
            options: ["Fish", "Chicken", "Meat", "Vegetable"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'I am hungry' in Eka?",
            options: ["Mmírí nà-àgụ̀ ḿ", "Àgụ̀ụ́ nà-àgụ̀ ḿ", "Àchọ̀rọ̀ ḿ nrí", "Nrí dí ḿmà"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Jí' mean?",
            word: "Jí",
            pronunciation: "JEE",
            options: ["Beans", "Yam", "Rice", "Plantain"],
            correct: 1
          }
        ]
      }
    ]
  },
  esan: {
    name: "Esan",
    greeting: "Ósé",
    flag: "🇳🇬",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Óyọwẹ̀",
            pronunciation: "oh-YOH-weh",
            options: ["Good morning", "Good night", "Thank you", "Goodbye"],
            correct: 0
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good evening' in Esan?",
            options: ["Óyọwẹ̀", "Óyọhíe", "Óyọtá", "Dàá"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does this mean?",
            word: "Dàá",
            pronunciation: "DAH-ah",
            options: ["Hello", "Thank you", "Goodbye", "Please"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ósé' mean?",
            word: "Ósé",
            pronunciation: "oh-SEH",
            options: ["Goodbye", "Hello/Greetings", "Thank you", "Sorry"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Good afternoon' in Esan?",
            options: ["Óyọwẹ̀", "Óyọhíe", "Óyọtá", "Ósé"],
            correct: 1
          }
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What is 'one' in Esan?",
            options: ["Èvà", "Ọ̀khán", "Èhà", "Ènè"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Èvà' mean?",
            word: "Èvà",
            pronunciation: "eh-VAH",
            options: ["One", "Two", "Three", "Four"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'three' in Esan?",
            options: ["Ènè", "Èhà", "Ísẹ́n", "Èhàn"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What number is 'Ènè'?",
            word: "Ènè",
            pronunciation: "eh-NEH",
            options: ["Three", "Four", "Five", "Six"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'five' in Esan?",
            options: ["Ènè", "Ísẹ́n", "Èhàn", "Íhínrọ́n"],
            correct: 1
          }
        ]
      },
      {
        id: 3,
        title: "Family",
        icon: "👨‍👩‍👧",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Olẹ́' mean?",
            word: "Olẹ́",
            pronunciation: "oh-LEH",
            options: ["Mother", "Father", "Brother", "Sister"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'mother' in Esan?",
            options: ["Olẹ́", "Iyẹ́", "Ọmọ́", "Ẹ̀gbọ́n"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ọmọ́' mean?",
            word: "Ọmọ́",
            pronunciation: "oh-MOH",
            options: ["Parent", "Child", "Uncle", "Aunt"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'sibling' in Esan?",
            options: ["Ọmọ́", "Ọ̀vbíẹ̀n", "Olẹ́", "Iyẹ́"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ègbé' mean?",
            word: "Ègbé",
            pronunciation: "eh-GBEH",
            options: ["Father", "Mother", "Family", "Home"],
            correct: 2
          }
        ]
      },
      {
        id: 4,
        title: "Common Phrases",
        icon: "💬",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Làlàfíà' mean?",
            word: "Làlàfíà",
            pronunciation: "lah-lah-FEE-ah",
            options: ["Please", "Thank you", "Peace/Blessings", "You're welcome"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'Thank you' in Esan?",
            options: ["Làlàfíà", "Ú'kpọ́lọ́", "Dọ̀ọ̀mwẹ̀n", "Dàá"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Dọ̀ọ̀mwẹ̀n' mean?",
            word: "Dọ̀ọ̀mwẹ̀n",
            pronunciation: "doh-oh-MWEHN",
            options: ["Hello", "Please", "Sorry", "Goodbye"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you ask 'How are you?' in Esan?",
            options: ["Làlàfíà", "Vbọ́sẹ́?", "Dé ẹ̀rẹ̀n?", "Dọ̀ọ̀mwẹ̀n"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Mí rrí' mean?",
            word: "Mí rrí",
            pronunciation: "mee-RREE",
            options: ["I'm fine", "I'm hungry", "I'm tired", "I'm happy"],
            correct: 0
          }
        ]
      },
      {
        id: 5,
        title: "Food",
        icon: "🍲",
        questions: [
          {
            type: "multiple-choice",
            prompt: "What does 'Ẹ̀vbàlẹ̀' mean?",
            word: "Ẹ̀vbàlẹ̀",
            pronunciation: "ehv-BAH-leh",
            options: ["Water", "Food", "Rice", "Meat"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'water' in Esan?",
            options: ["Ẹ̀vbàlẹ̀", "Àmẹ̀", "Ẹ̀là", "Ízè"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What is 'Ẹ̀là' in English?",
            word: "Ẹ̀là",
            pronunciation: "eh-LAH",
            options: ["Fish", "Chicken", "Meat", "Vegetable"],
            correct: 2
          },
          {
            type: "multiple-choice",
            prompt: "How do you say 'I am hungry' in Esan?",
            options: ["Àmẹ̀ híà mwẹ̀n", "Ọ̀kpàn híà mwẹ̀n", "Mí ghá lé ẹ̀vbàlẹ̀", "Ẹ̀vbàlẹ̀ mà"],
            correct: 1
          },
          {
            type: "multiple-choice",
            prompt: "What does 'Ízè' mean?",
            word: "Ízè",
            pronunciation: "ee-ZEH",
            options: ["Beans", "Yam", "Rice", "Plantain"],
            correct: 2
          }
        ]
      }
    ]
  }
};

export const languageKeys = Object.keys(languageData);
