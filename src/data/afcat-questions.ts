export type AfcatQuestion = {
  id: number;
  topic: string;
  source: string;
  number: number;
  kind: "PYQ" | "Practice";
  question: string;
  figure?: string;
  options: string[];
  subject?: string;
  sourcePage?: number;
};

const questionSet1: AfcatQuestion[] = [
  {
    "id": 10000,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 1,
    "kind": "PYQ",
    "question": "Idiocy",
    "options": [
      "Madness",
      "Happiness",
      "Wisdom",
      "Repentance"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10001,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 2,
    "kind": "PYQ",
    "question": "Harbinger",
    "options": [
      "Remarkable",
      "Omen",
      "Meritorious",
      "Overwhelming"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10002,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 3,
    "kind": "PYQ",
    "question": "Passe",
    "options": [
      "Out of date",
      "Forthcoming",
      "Fashionable",
      "Predictable"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10003,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 4,
    "kind": "PYQ",
    "question": "To hit the nail on head",
    "options": [
      "Findexactlythe right answer",
      "To scold someone",
      "To show correct path to someone",
      "To be harsh in behaviour"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10004,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 5,
    "kind": "PYQ",
    "question": "Halcyon days",
    "options": [
      "Bad days",
      "Sunny days",
      "Cloudy days",
      "Happy days"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10005,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 6,
    "kind": "PYQ",
    "question": "To keep the wolf from the door",
    "options": [
      "Toremainalert",
      "To question others in case of doubt",
      "To have enough moneyto avert hunger or starvation",
      "To chase others to get something"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10006,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 7,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Accreditation",
      "Acreditation",
      "Accredtation",
      "Accrediation"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10007,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 8,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Vicarrious",
      "Viccarious",
      "Vecarious",
      "Vicarious"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10008,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 9,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Abbreviate",
      "Abreviate",
      "Abrrviate",
      "Abbreviat"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10009,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 10,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Acquainttance",
      "Acqquaintance",
      "Accquaintance",
      "Acquaintance"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10010,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 11,
    "kind": "PYQ",
    "question": "According to the author, 'Mentality' of a nation is mainly product of its",
    "options": [
      "Presentcharacter",
      "Internationalposition",
      "Politics",
      "History"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10011,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 12,
    "kind": "PYQ",
    "question": "According to the author, his countrymen should",
    "options": [
      "read the story of other nations",
      "not react to other actions",
      "have a better understanding of other nations",
      "have vital contacts with other nations"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10012,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 13,
    "kind": "PYQ",
    "question": "The need for a greater understanding between nations",
    "options": [
      "is more today than ever before",
      "was always there",
      "is no longer there",
      "willalways bethere"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10013,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 14,
    "kind": "PYQ",
    "question": "Amending",
    "options": [
      "Alter",
      "Ameliorate",
      "Better",
      "Debase"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10014,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 15,
    "kind": "PYQ",
    "question": "Entangle",
    "options": [
      "Untwist",
      "Twist",
      "Hook",
      "Impede"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10015,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 16,
    "kind": "PYQ",
    "question": "What is the old name of USA?",
    "options": [
      "UnitedColonies",
      "TurtleIslands",
      "Americas",
      "GreatAmerica"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10016,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 17,
    "kind": "PYQ",
    "question": "Which religion was founded by Akbar?",
    "options": [
      "Bahai",
      "Taoism",
      "Shintoism",
      "Din-i-llahi"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10017,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 18,
    "kind": "PYQ",
    "question": "Who was the Indian Army Chief in October 2016?",
    "options": [
      "BipinRawat",
      "DalbirSingh",
      "BikramSingh",
      "VKSingh"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10018,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 19,
    "kind": "PYQ",
    "question": "Who was the Indian Navy Chief in October 2016? (a) Nirmal Kumar Verma (b) Devendra Kumar Joshi (c) Robin K Dhowan (d) Sunil Lanba 2017-I-2 Solved Paper 2017- I 20. Yarlung Zangbo is the name of which river? (a) Brahmaputra (b) Ganga (c) Narmada (d) Mahanadi 21. Which is the highest tower in the world? (a) Tokyo Skytree (b) KVLY-TV mast (c) Burj Khalifa (d) Abraj Al Bait Towers 22. Who was elected as the Prime Minister of India in the election held after the death of Rajiv Gandhi? (a) V.P.Singh (b) Chandra Shekhar (c) P.V.Narasimha Rao (d) H.D. Deve Gowda 23. Who defeated PV Sindhu in the final in Rio Olympics? (a) Carolina Marin (b) Michelle Li (c) Akane Yamaguchi (d) None of these 24. Which is the largest diamond producing country in the world? (a) Russia (b) Botswana (c) Democratic Republic of Congo (d) Australia 25. In which South Korean city the Asian Games 2014 were concluded? (a) Incheon (b) Jecheon (c) Jeongeup (d) Namwon 26. Who was the first Governor General of India after Independence? (a) C.Rajagopalachari (b) Lord Mountbatten (c) Viscount Wavell (d) Marquess of Linlithgow 27. What was the score of Dipa Kamarakar in the final round in Rio Olympics? (a) 15.253 (b) 15.966 (c) 15.066 (d) 15.216 28. On which of the following rivers the Salal project was launched? (a) Narmada (b) Godavari (c) Chenab (d) Mahanadi 29. Which port in Iran has been built by India? (a) Chabahar Port (b) Bandar Abbas (c) Bandar Anzali (d) Bandar Khomeini 30. Which port in Pakistan has been built by China? (a) Karachi Port (b) Gwadar Port (c) Port Muhammad Bin Qasim (d) None of these 31. Which of the following is a classical dance of Kerala? (a) Bharatanatyam (b) Kuchipudi (c) Sattriya (d) Mohiniyattam 32. Which Indian state is the largest producer of banana? (a) Tamil Nadu (b) Gujarat (c) Maharashtra (d) Andhra Pradesh 33. Which Indian sportsperson has been appointed as a member of the International Olympic Committee? (a) Devendra Jhajharia (b) Saina Nehwal (c) Abhinav Bindra (d) Sakshi Malik 34. Who was the first tirthankara of Jainism? (a) Rishabhanatha (b) Mahavira (c) Parshvanatha (d) Sambhavanatha 35. Who was the 23rd tirthankara of Jainism? (a) Mahavira (b) Neminatha (c) Sambhavanatha (d) Parshvanatha 36. Who wrote the epic poem 'Padmavat '? (a) Malik Muhammad Jayasi (b) Tulsidas (c) Kalidas (d) Asaga 37. Who was the first governor general of India? (a) Warren Hastings (b) John Macpherson (c) John Shore (d) Alured Clarke 38. Which is the oldest active volcano of the world? (a) Chimborazo (b) Mount Kilimanjaro (c) Mt. Etna (d) Mount Buninyong 39. Which of the following is not an inert gas? (a) Argon (b) Helium (c) Hydrogen (d) Xenon 40. Which is the oldest refinery in India? (a) Guwahati Refinery (b) Vishakhapatnam Refinery (c) Digboi Refinery (d) Barauni Refinery 41. What was the old name of Myanmar? (a) Burma (b) Newar (c) Nippon (d) Sarawak 42. Aladdin is the character of which of the following books? (a) The One Thousand and One Arabian Nights (b) Cinderella (c) Snow White (d) The Frog Prince 43. Where is the office of the International Court of Justice located? (a) Hague (b) Washington (c) Moscow (d) Venice 44. What is sin bin in ice hockey game? (a) Penaltybox (b) Hockey sticks (c) Dust bin (d) Restroom 45. Which is the deepest trench in the world? (a) Tonga Trench (b) Mariana Trench (c) Romanche Trench (d) Kermadec Trench 46. Who was the first cricket player to be declared out in a test cricket match by third umpire? (a) Rahul Dravid (b) Saurabh Ganguly (c) Sachin Tendulkar (d) VVS Laxman 47. Who was the first NSA of India? (a) Brajesh Mishra (b) JN Dixit (c) M.K.Narayanan (d) Shivshankar Menon 48. Satyajit Ray was a",
    "options": [
      "Politician",
      "Dancer",
      "Filmmaker",
      "Tablaplayer GP_4201"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10019,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 20,
    "kind": "PYQ",
    "question": "Yarlung Zangbo is the name of which river?",
    "options": [
      "Brahmaputra",
      "Ganga",
      "Narmada",
      "Mahanadi"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10020,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 21,
    "kind": "PYQ",
    "question": "Which is the highest tower in the world?",
    "options": [
      "Tokyo Skytree",
      "KVLY-TVmast",
      "BurjKhalifa",
      "AbrajAl BaitTowers"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10021,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 22,
    "kind": "PYQ",
    "question": "Who was elected as the Prime Minister of India in the election held after the death of Rajiv Gandhi?",
    "options": [
      "V.P.Singh",
      "ChandraShekhar",
      "P.V.NarasimhaRao",
      "H.D. DeveGowda"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10022,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 23,
    "kind": "PYQ",
    "question": "Who defeated PV Sindhu in the final in Rio Olympics?",
    "options": [
      "CarolinaMarin",
      "MichelleLi",
      "AkaneYamaguchi",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10023,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 24,
    "kind": "PYQ",
    "question": "Which is the largest diamond producing country in the world?",
    "options": [
      "Russia",
      "Botswana",
      "DemocraticRepublic ofCongo",
      "Australia"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10024,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 25,
    "kind": "PYQ",
    "question": "In which South Korean city the Asian Games 2014 were concluded?",
    "options": [
      "Incheon",
      "Jecheon",
      "Jeongeup",
      "Namwon"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10025,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 26,
    "kind": "PYQ",
    "question": "Who was the first Governor General of India after Independence?",
    "options": [
      "C.Rajagopalachari",
      "Lord Mountbatten",
      "ViscountWavell",
      "Marquess ofLinlithgow"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10026,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 27,
    "kind": "PYQ",
    "question": "What was the score of Dipa Kamarakar in the final round in Rio Olympics?",
    "options": [
      "15.253",
      "15.966",
      "15.066",
      "15.216"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10027,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 28,
    "kind": "PYQ",
    "question": "On which of the following rivers the Salal project was launched?",
    "options": [
      "Narmada",
      "Godavari",
      "Chenab",
      "Mahanadi"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10028,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 29,
    "kind": "PYQ",
    "question": "Which port in Iran has been built by India?",
    "options": [
      "ChabaharPort",
      "Bandar Abbas",
      "BandarAnzali",
      "BandarKhomeini"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10029,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 30,
    "kind": "PYQ",
    "question": "Which port in Pakistan has been built by China?",
    "options": [
      "KarachiPort",
      "GwadarPort",
      "PortMuhammadBinQasim",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10030,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 31,
    "kind": "PYQ",
    "question": "Which of the following is a classical dance of Kerala?",
    "options": [
      "Bharatanatyam",
      "Kuchipudi",
      "Sattriya",
      "Mohiniyattam"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10031,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 32,
    "kind": "PYQ",
    "question": "Which Indian state is the largest producer of banana?",
    "options": [
      "TamilNadu",
      "Gujarat",
      "Maharashtra",
      "Andhra Pradesh"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10032,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 33,
    "kind": "PYQ",
    "question": "Which Indian sportsperson has been appointed as a member of the International Olympic Committee?",
    "options": [
      "DevendraJhajharia",
      "SainaNehwal",
      "AbhinavBindra",
      "SakshiMalik"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10033,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 34,
    "kind": "PYQ",
    "question": "Who was the first tirthankara of Jainism?",
    "options": [
      "Rishabhanatha",
      "Mahavira",
      "Parshvanatha",
      "Sambhavanatha"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10034,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 35,
    "kind": "PYQ",
    "question": "Who was the 23rd tirthankara of Jainism?",
    "options": [
      "Mahavira",
      "Neminatha",
      "Sambhavanatha",
      "Parshvanatha"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10035,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 36,
    "kind": "PYQ",
    "question": "Who wrote the epic poem 'Padmavat '?",
    "options": [
      "MalikMuhammadJayasi",
      "Tulsidas",
      "Kalidas",
      "Asaga"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10036,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 37,
    "kind": "PYQ",
    "question": "Who was the first governor general of India?",
    "options": [
      "Warren Hastings",
      "John Macpherson",
      "John Shore",
      "AluredClarke"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10037,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 38,
    "kind": "PYQ",
    "question": "Which is the oldest active volcano of the world?",
    "options": [
      "Chimborazo",
      "MountKilimanjaro",
      "Mt.Etna",
      "Mount Buninyong"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10038,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 39,
    "kind": "PYQ",
    "question": "Which of the following is not an inert gas?",
    "options": [
      "Argon",
      "Helium",
      "Hydrogen",
      "Xenon"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10039,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 40,
    "kind": "PYQ",
    "question": "Which is the oldest refinery in India?",
    "options": [
      "GuwahatiRefinery",
      "VishakhapatnamRefinery",
      "DigboiRefinery",
      "BarauniRefinery"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10040,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 41,
    "kind": "PYQ",
    "question": "What was the old name of Myanmar?",
    "options": [
      "Burma",
      "Newar",
      "Nippon",
      "Sarawak"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10041,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 42,
    "kind": "PYQ",
    "question": "Aladdin is the character of which of the following books?",
    "options": [
      "TheOneThousand and OneArabian Nights",
      "Cinderella",
      "SnowWhite",
      "TheFrogPrince"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10042,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 43,
    "kind": "PYQ",
    "question": "Where is the office of the International Court of Justice located?",
    "options": [
      "Hague",
      "Washington",
      "Moscow",
      "Venice"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10043,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 44,
    "kind": "PYQ",
    "question": "What is sin bin in ice hockey game?",
    "options": [
      "Penaltybox",
      "Hockey sticks",
      "Dust bin",
      "Restroom"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10044,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 45,
    "kind": "PYQ",
    "question": "Which is the deepest trench in the world?",
    "options": [
      "Tonga Trench",
      "MarianaTrench",
      "RomancheTrench",
      "KermadecTrench"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10045,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 46,
    "kind": "PYQ",
    "question": "Who was the first cricket player to be declared out in a test cricket match by third umpire?",
    "options": [
      "RahulDravid",
      "SaurabhGanguly",
      "SachinTendulkar",
      "VVSLaxman"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10046,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 47,
    "kind": "PYQ",
    "question": "Who was the first NSA of India?",
    "options": [
      "Brajesh Mishra",
      "JNDixit",
      "M.K.Narayanan",
      "Shivshankar Menon"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10047,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 48,
    "kind": "PYQ",
    "question": "Satyajit Ray was a (a) Politician (b) Dancer (c) Filmmaker (d) Tablaplayer GP_4201 Solved Paper 2017- I 2017-I-3 49. Mandal Commission was established by which of the following Prime Ministersof India? (a) Jawahar Lal Nehru (b) Morarji Desai (c) Rajiv Gandhi (d) VP Singh 50. Which Cuban athlete is called'horse'? (a) Dayron Robles (b) Iván García (c) Alberto Juantorena (d) Héctor Herrera 51. A man rows 1 km in 10 minutes, along the stream and 1 km in 20 minutes against the stream. The speed of the stream is (a) 1 km/hr (b) 1.5 km/hr (c) 3 km/hr (d) 2.5 km/hr 52. 10 years ago the average age of a family of 4 members was 24 years. Now two more babies were born with age difference of 2 years and average age of the family is still 24. What is the present age of the youngest child? (a) 4 years (b) 6 years (c) 3 years (d) 5 years 53. 3 years back the average age of a family of 4 members was 24 years. A baby having been born, the average age of the family is still same. What is the present age of the baby? (a) 14 years (b) 16 years (c) 12 years (d) 10 years 54. If A/B=4/3 then what is the value of (9A–3B)/(9A+3B)is (a) 3/5 (b) 5/3 (c) 2/5 (d) 3/7 55. The speed of a boat in standing water is 8 km/hr and the speed of the stream is 2 km/hr. If boat takes 3 hr 12 minutes to a place and come back, then what is the distance? (a) 14 km (b) 10 km (c) 24 km (d) 12 km 56. A train 110 m long running at the speed of 60 km/hr, how long it will take to cross a man running in the opposite direction at the speed if 10 km/hr. (a) 6 seconds (b) 8 seconds (c) 12 seconds (d) 10 seconds 57. If a sum of money placed at compound interest doubles itself in 4 years, In how many years will it amount to 4 times? (a) 6 (b) 8 (c) 10 (d) 12 58. A man bought 240 chocolates at 9 per dozen. If he sold all of them at ` 1 each, what was his loss or gain percent? (a) 1 33 % 3 (b) 25% (c) 20% (d) 15% 59. A shopkeeper sold two articles at `12000 each. One sold at a loss of 25% and another one at a gain 20%. What is net total loss and gain? (a) 4% (b) 8.5% (c) 6.5% (d) 7.6% 60. If one student got 77/100, 96/150 and 103/350 in various subjects, what is the percentage average? (a) 15.33% (b) 12.25% (c) 16.33% (d) 18.15% 61. In an election between two candidates, Biku got 55% votes of the total valid votes, 25% of the votes were declared invalid. If total populations of the village were 6000. Find the valid votes that Mahtre got, was (a) 1575 (b) 2025 (c) 2075 (d) 2175 62. If 30% of a number is subtracted from 91 gives the same number, find the number. (a) 80 (b) 90 (c) 70 (d) 60 63. If 50% of a number is added to 84 gives the same number, what is the number? (a) 178 (b) 174 (c) 158 (d) 168 64. If 381 A is divisible by 9, what is the least natural number A? (a) 6 (b) 1 (c) 9 (d) 4 65. A shopkeeper sell a T.V for ` 3000 and makes a profit of 15%, he sells a different T.V at a loss of 10%. Over all, he neither gains nor loses. What is cost price of the second T.V?",
    "options": [
      "3913",
      "3923",
      "3833",
      "3723"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10048,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 49,
    "kind": "PYQ",
    "question": "Mandal Commission was established by which of the following Prime Ministersof India?",
    "options": [
      "JawaharLalNehru",
      "MorarjiDesai",
      "RajivGandhi",
      "VPSingh"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10049,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 50,
    "kind": "PYQ",
    "question": "Which Cuban athlete is called'horse'?",
    "options": [
      "Dayron Robles",
      "IvánGarcía",
      "Alberto Juantorena",
      "HéctorHerrera"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 191,
    "topic": "Boats and Streams",
    "source": "2017 I",
    "number": 51,
    "kind": "PYQ",
    "question": "A man rows 1 km in 10 minutes, along the stream and 1 km in 20 minutes against the stream. The speed of the stream is",
    "options": [
      "1km/hr",
      "1.5km/hr",
      "3km/hr",
      "2.5km/hr"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 192,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 52,
    "kind": "PYQ",
    "question": "10 years ago the average age of a family of 4 members was 24 years. Now two more babies were born with age difference of 2 years and average age of the family is still 24. What is the present age of the youngest child?",
    "options": [
      "4 years",
      "6 years",
      "3 years",
      "5 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 193,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 53,
    "kind": "PYQ",
    "question": "3 years back the average age of a family of 4 members was 24 years. A baby having been born, the average age of the family is still same. What is the present age of the baby?",
    "options": [
      "14 years",
      "16 years",
      "12 years",
      "10 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 194,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2017 I",
    "number": 54,
    "kind": "PYQ",
    "question": "If A/B=4/3 then what is the value of (9A–3B)/(9A+3B)is",
    "options": [
      "3/5",
      "5/3",
      "2/5",
      "3/7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 195,
    "topic": "Boats and Streams",
    "source": "2017 I",
    "number": 55,
    "kind": "PYQ",
    "question": "The speed of a boat in standing water is 8 km/hr and the speed of the stream is 2 km/hr. If boat takes 3 hr 12 minutes to a place and come back, then what is the distance?",
    "options": [
      "14km",
      "10km",
      "24km",
      "12km"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 196,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2017 I",
    "number": 56,
    "kind": "PYQ",
    "question": "A train 110 m long running at the speed of 60 km/hr, how long it will take to cross a man running in the opposite direction at the speed if 10 km/hr.",
    "options": [
      "6 seconds",
      "8 seconds",
      "12 seconds",
      "10 seconds"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 197,
    "topic": "Simple and Compound Interest",
    "source": "2017 I",
    "number": 57,
    "kind": "PYQ",
    "question": "If a sum of money placed at compound interest doubles itself in 4 years, In how many years will it amount to 4 times?",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 198,
    "topic": "Profit, Loss and Discount",
    "source": "2017 I",
    "number": 58,
    "kind": "PYQ",
    "question": "A man bought 240 chocolates at 9 per dozen. If he sold all of them at ` 1 each, what was his loss or gain percent?",
    "options": [
      "1 33 % 3",
      "25%",
      "20%",
      "15%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 199,
    "topic": "Profit, Loss and Discount",
    "source": "2017 I",
    "number": 59,
    "kind": "PYQ",
    "question": "A shopkeeper sold two articles at `12000 each. One sold at a loss of 25% and another one at a gain 20%. What is net total loss and gain?",
    "options": [
      "4%",
      "8.5%",
      "6.5%",
      "7.6%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 200,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 60,
    "kind": "PYQ",
    "question": "If one student got 77/100, 96/150 and 103/350 in various subjects, what is the percentage average?",
    "options": [
      "15.33%",
      "12.25%",
      "16.33%",
      "18.15%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 201,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 61,
    "kind": "PYQ",
    "question": "In an election between two candidates, Biku got 55% votes of the total valid votes, 25% of the votes were declared invalid. If total populations of the village were 6000. Find the valid votes that Mahtre got, was",
    "options": [
      "1575",
      "2025",
      "2075",
      "2175"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 202,
    "topic": "Percentage",
    "source": "2017 I",
    "number": 62,
    "kind": "PYQ",
    "question": "If 30% of a number is subtracted from 91 gives the same number, find the number.",
    "options": [
      "80",
      "90",
      "70",
      "60"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 203,
    "topic": "Percentage",
    "source": "2017 I",
    "number": 63,
    "kind": "PYQ",
    "question": "If 50% of a number is added to 84 gives the same number, what is the number?",
    "options": [
      "178",
      "174",
      "158",
      "168"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 204,
    "topic": "Number System and Divisibility",
    "source": "2017 I",
    "number": 64,
    "kind": "PYQ",
    "question": "If 381 A is divisible by 9, what is the least natural number A?",
    "options": [
      "6",
      "1",
      "9",
      "4"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 205,
    "topic": "Profit, Loss and Discount",
    "source": "2017 I",
    "number": 65,
    "kind": "PYQ",
    "question": "A shopkeeper sell a T.V for ` 3000 and makes a profit of 15%, he sells a different T.V at a loss of 10%. Over all, he neither gains nor loses. What is cost price of the second T.V?",
    "options": [
      "3913",
      "3923",
      "3833",
      "3723"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 10050,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 66,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Cow",
      "Hen",
      "Lioness",
      "Horse"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10051,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 67,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Chennai",
      "Hyderabad",
      "Mohali",
      "Kolkata"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10052,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 68,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Red",
      "Yellow",
      "Blue",
      "Green"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10053,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 69,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Australia",
      "Asia",
      "Africa",
      "USA"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10054,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 70,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Assam",
      "Mizoram",
      "West Bengal",
      "Nagaland"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10055,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 71,
    "kind": "PYQ",
    "question": "Coconut: Shell: Letter :?",
    "options": [
      "Envelope",
      "Post",
      "PostalStamp",
      "LetterBox"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10056,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 72,
    "kind": "PYQ",
    "question": "Bismilla Khan: Clarinetist:: Birju Maharaj:?",
    "options": [
      "Kathak",
      "Bharatnatayam",
      "Music",
      "Sitar"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10057,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 73,
    "kind": "PYQ",
    "question": "678: U::456:?",
    "options": [
      "P",
      "O",
      "Q",
      "R"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10058,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 74,
    "kind": "PYQ",
    "question": "CALL: ACLL:: COOL:?",
    "options": [
      "LOOC",
      "LCOO",
      "OOLC",
      "OCLO"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10059,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 75,
    "kind": "PYQ",
    "question": "Punjab: Chandigarh :: Assam",
    "options": [
      "Dispur",
      "Guwahati",
      "Shillong",
      "Imphal"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10060,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 76,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures: (1) (2) (3) (4) (5)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10061,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 77,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures: (1) (2) (3) (4) (5)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10062,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 78,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures: (1) (2) (3) (4) (5)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10063,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 79,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures: (1) (2) (3) (4) (5)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10064,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 80,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures: (1) (2) (3) (4) (5)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10065,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 81,
    "kind": "PYQ",
    "question": "Select a suitable figure from the four alternatives that would complete the figure matrix.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10066,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 82,
    "kind": "PYQ",
    "question": "Select a suitable figure from the four alternatives that would complete the figure matrix.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10067,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 83,
    "kind": "PYQ",
    "question": "Select a suitable figure from the four alternatives that would complete the figure matrix.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10068,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 84,
    "kind": "PYQ",
    "question": "Select a suitable figure from the four alternatives that would complete the figure matrix. (a) (b) (c) (d) GP_4201 Solved Paper 2017- I 2017-I-5 85. Select a suitable figure from the four alternatives that would complete the figure matrix.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10069,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 85,
    "kind": "PYQ",
    "question": "Select a suitable figure from the four alternatives that would complete the figure matrix.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10070,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 86,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10071,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 87,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10072,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 88,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10073,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 89,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10074,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 90,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10075,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 91,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Travelers, Train and Bus?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10076,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 92,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Profit, Dividend and Bonus?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10077,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 93,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Women, Mothers and Engineers?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10078,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 94,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Author, Lawyer and Singer?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10079,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 95,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Judge, Thievesand Criminals?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10080,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 96,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10081,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 97,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4) (a) (b) (c) (d) 2017-I-6 Solved Paper 2017- I 1. (a) Idiocy is a noun which means madness or extremely unusual behaviour. 3. (a) Passe is an adjective which means no longer fashionable or out of date. 2. (b) Harbingerisapersonorthingthatannouncesorsignals the approach of something. Omen also means a phenomenon that is believed to foretell the future. 4. (a) The idiom \"To hit the nail on head\" means to find the correct answer of something. 5. (d) The idiom \"Halycon days\" means a period of peace and happiness. 6. (c) The idiom \"To keep the wolf from the door\" means to have enough money to prevent hunger. 7. (a) Accreditation is a process of validation in which colleges, universities and other institutions of higher learning a reevaluated. 8. (d) Vicariousmeansexperiencedintheimaginationthrough the feelings or actions of another person. 9. (a) Abbreviate is a verb which means to put shorten a word, phrase or text. 10. (d) Acquaintance is a noun which means to have knowledge or experience of something. 11. (d) Mentality of a nation is reflected by the historical experience of that nation. For better relation, countries should understand one another'shistoricalexperience and resulting mentality. ANSWERS & SOLUTIONS 1 (a) 11 (d) 21 (c) 31 (d) 41 (a) 51 (b) 61 (b) 71 (a) 81 (d) 91 (c) 2 (a) 12 (c) 22 (c) 32 (a) 42 (a) 52 (c) 62 (c) 72 (a) 82 (b) 92 (b) 3 (b) 13 (d) 23 (a) 33 (b) 43 (a) 53 (c) 63 (c) 73 (b) 83 (c) 93 (a) 4 (a) 14 (d) 24 (a) 34 (a) 44 (a) 54 (a) 64 (a) 74 (d) 84 (c) 94 (b) 5 (d) 15 (a) 25 (a) 35 (d) 45 (b) 55 (d) 65 (a) 75 (a) 85 (b) 95 (b) 6 (c) 16 (a) 26 (b) 36 (a) 46 (c) 56 (a) 66 (d) 76 (c) 86 (a) 96 (c) 7 (a) 17 (d) 27 (c) 37 (a) 47 (a) 57 (b) 67 (c) 77 (d) 87 (c) 97 (a) 8 (d) 18 (b) 28 (c) 38 (c) 48 (c) 58 (a) 68 (b) 78 (d) 88 (d) 98 (b) 9 (a) 19 (d) 29 (a) 39 (c) 49 (b) 59 (d) 69 (d) 79 (c) 89 (b) 99 (c) 10 (d) 20 (a) 30 (b) 40 (c) 50 (c) 60 (a) 70 (c) 80 (b) 90 (a) 100 (a) ANSWER KEY 12. (c) According to the author, his countrymen should have a better understanding of other nations. Better understandingavertspoliticaltensionbetweennations and promotepeaceful atmosphere. 13. (d) There will always be need for understanding between nations for better relations. 14. (d) Amending means to make changes for improvement and debasemeans degrade in value or quality. 15. (a) Entanglemeans twisted, opposite to the word untwist. 16. (a) In 1776, the Continental Congress formally declared the name of the new nation to be the \"United States\" of America, replacing the term\"United Colonies,\"which had been in general use. Americas is the term used for the continents of North and South America. Turtle Islands is a group of seven islands in the province of Tawi-Tawiinthe Southern Philippines. 17. (d) Din-i-Ilahiwas founded by Mughal emperor Akbar in 1582 AD, intending to merge the best elements of the religions of his empire. Bahaullah was the founder of the Bahai faith. There is no known founder of Shintoism. Lao-Tzuwasa Chinesephilosophercredited with founding the philosophical system of Taoism. 18. (b) Dalbir Singh served as the Chief of the Indian Army from 1 August 2014 to 31 December 2016.Current Army Chief is Bipin Rawat (31 December 2016-present).Other former chiefs were Bikram Singh (1 June 2012-31 July 2014)and VK Singh (1 April 2010-31 May 2012). 98. Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4) (a) (b) (c) (d) 99. Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4) (a) (b) (c) (d) 100. Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10082,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 98,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10083,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 99,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10084,
    "topic": "Other sections",
    "source": "2017 I",
    "number": 100,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  }
];
const questionSet2: AfcatQuestion[] = [
  {
    "id": 10085,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 1,
    "kind": "PYQ",
    "question": "Ameliorate",
    "options": [
      "Improve",
      "Disapprove",
      "Appreciate",
      "Discourage"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10086,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 2,
    "kind": "PYQ",
    "question": "Haggle",
    "options": [
      "Struggle",
      "Bargain",
      "Advise",
      "Acknowledge"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10087,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 3,
    "kind": "PYQ",
    "question": "Morose",
    "options": [
      "Ill-tampered",
      "Well-behaved",
      "Kind-hearted",
      "Cunning"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10088,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 4,
    "kind": "PYQ",
    "question": "Taciturn",
    "options": [
      "Talkative",
      "Uncommunicative",
      "Clever",
      "Bad-tampered"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10089,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 5,
    "kind": "PYQ",
    "question": "Cajole",
    "options": [
      "Deceive",
      "Kind",
      "Suspect",
      "Humor"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10090,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 6,
    "kind": "PYQ",
    "question": "A man of straw",
    "options": [
      "Aman with nomeans",
      "Agenerous man",
      "Aman ofcharacter",
      "A man of no substance"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10091,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 7,
    "kind": "PYQ",
    "question": "To catch a tartar",
    "options": [
      "To catch a dangerous person",
      "Tomeet with disaster",
      "Tomakeadeal",
      "To hurryup"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10092,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 8,
    "kind": "PYQ",
    "question": "To have an axe to grind",
    "options": [
      "To have a strong personal opinion",
      "To fail to arouse interest",
      "To have no result",
      "To work for both sides"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10093,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 9,
    "kind": "PYQ",
    "question": "To play second fiddle",
    "options": [
      "To be happy, cheerful and healthy",
      "To reduce importance of one's senior",
      "To support the role and view of another person",
      "To do back seat driving"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10094,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Togo to the wall",
    "options": [
      "Tobe ruined",
      "To be idle",
      "To be in grave trouble",
      "To go for a holiday Instructionsforcandidates TIMEALLOTTED– 2HRS. 1. Total No. of Questions–100. Each Question is of three marks. 2. Onemarkwillbe deductedfor everywronganswer. 3. Donotwrite ormarkontheQuestionPaper. 4. QuestionPapertobereturned beforeleavingtheExamHall. AIR FORCE COMMON ADMISSION TEST (AFCAT) II/2017 (Based on Memory)"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10095,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 11,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Varmillion",
      "Vermillion",
      "Varmilion",
      "Vermilion"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10096,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 12,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Scraptorium",
      "Scriptorium",
      "Screptorium",
      "Scriptoreum"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10097,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 13,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Thisaurus",
      "Thaesaurus",
      "Thesaurus",
      "Thesaeurus"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10098,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 14,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Ultterior",
      "Ultereor",
      "Ultarior",
      "Ulterior"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10099,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 15,
    "kind": "PYQ",
    "question": "Choose the correctly spelt word:",
    "options": [
      "Reconnaissence",
      "Reconnaisance",
      "Reconnaissance",
      "Reconaissance"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10100,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 16,
    "kind": "PYQ",
    "question": "Which of the following statements is correct according to the passage?",
    "options": [
      "India focused on the weak faults of Russian policies and system.",
      "IndiaseriouslycommendedtheachievementofRussia, i.e.,100%percentliteracyandrapidindustrialization.",
      "The process of industrialization had already started whenRussian revolution tookplacein1917.",
      "Theliterature,art andmusicreceivedasetbackduring thecommunistregimeinRussia."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10101,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 17,
    "kind": "PYQ",
    "question": "The West did not pay heed to:",
    "options": [
      "Rapid growth ofnuclear weapons in Russia",
      "Massive human rights violation by the Soviet state on its people",
      "Planneduprootingandmassmigrationofethnicpeople inthenameofindustrialization.",
      "Both b and c"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10102,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 18,
    "kind": "PYQ",
    "question": "India's perception towards USS Rwas always",
    "options": [
      "Negative",
      "Counter-reactionary",
      "Applauding",
      "Neutral"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10103,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 19,
    "kind": "PYQ",
    "question": "The passage given above is",
    "options": [
      "Descriptive",
      "Paradoxical",
      "Analytical",
      "Thought provoking"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10104,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 20,
    "kind": "PYQ",
    "question": "Relinquish",
    "options": [
      "Abdicate",
      "Renounce",
      "Deny",
      "Possess"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10105,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 21,
    "kind": "PYQ",
    "question": "Quiescent",
    "options": [
      "Active",
      "Dormant",
      "Weak",
      "Unconcerned"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10106,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 22,
    "kind": "PYQ",
    "question": "Flagitious",
    "options": [
      "Innocent",
      "Clever",
      "Ignorant",
      "Frivolous"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10107,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 23,
    "kind": "PYQ",
    "question": "Gregarious",
    "options": [
      "Antisocial",
      "Glorious",
      "Horrendous",
      "Similar"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10108,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 24,
    "kind": "PYQ",
    "question": "Hirsute",
    "options": [
      "Scaly",
      "Bald",
      "Erudite",
      "Quiet"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10109,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 25,
    "kind": "PYQ",
    "question": "Urbane",
    "options": [
      "Illiterate",
      "Backward",
      "Discourteous",
      "Orthodox"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10110,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 26,
    "kind": "PYQ",
    "question": "Where is Lothal, a prominent city of the ancient Ind us Valley Civilization, located?",
    "options": [
      "Gujarat",
      "Rajasthan",
      "Punjab",
      "Madhya Pradesh"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10111,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 27,
    "kind": "PYQ",
    "question": "Which of the following films won Oscar in the best film category in 2017?",
    "options": [
      "Moonlight",
      "CaptainFantastic",
      "Loving",
      "NocturnalAnimals"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10112,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 28,
    "kind": "PYQ",
    "question": "Which navy ship was decommissioned in 2017?",
    "options": [
      "INSTarangini",
      "INSVMhadei",
      "INSViraat",
      "INSTir"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10113,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 29,
    "kind": "PYQ",
    "question": "Which of the following places was chosen by Gandhiji to start his first Satyagrah?",
    "options": [
      "Ahmedabad",
      "Champaran",
      "Gaya",
      "Porbandar"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10114,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 30,
    "kind": "PYQ",
    "question": "Who won the Nobel Prize for the novel \"Old Man and the Sea\"?",
    "options": [
      "AliceMunro",
      "MoYan",
      "BobDylan",
      "ErnestHemingway"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10115,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 31,
    "kind": "PYQ",
    "question": "Which city is the capital of Uzbekistan?",
    "options": [
      "Hanoi",
      "Ankara",
      "Tashkent",
      "Tehran"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10116,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 32,
    "kind": "PYQ",
    "question": "Thomas cup is associated with which game?",
    "options": [
      "Football",
      "Cricket",
      "Badminton",
      "Chess"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10117,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 33,
    "kind": "PYQ",
    "question": "Who was the Defence Minister of India during the Indo- China War of 1962?",
    "options": [
      "RNThapar",
      "GovindBallabh Pant",
      "VKKrishnaMenon",
      "JagjivanRam"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10118,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 34,
    "kind": "PYQ",
    "question": "The International Date Line runs through which of the following oceans?",
    "options": [
      "Pacificocean",
      "IndianOcean",
      "AtlanticOcean",
      "none of these"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10119,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 35,
    "kind": "PYQ",
    "question": "The longest ship canal in the world is the",
    "options": [
      "St.LaurenceSeaway(USAandCanada)",
      "Suez canal, Egypt",
      "Kielcanal,Germany",
      "Panamacanal,CentralAmerica"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10120,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 36,
    "kind": "PYQ",
    "question": "Indiawon its first Olympichockeygold in-",
    "options": [
      "1928",
      "1932",
      "1936",
      "1948"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10121,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 37,
    "kind": "PYQ",
    "question": "Guwahati High Court is the judicature of",
    "options": [
      "Nagaland",
      "ArunachalPradesh",
      "Assam",
      "All of the above"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10122,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 38,
    "kind": "PYQ",
    "question": "Filmand T Vinstituteof Indiaislocatedat",
    "options": [
      "Pune",
      "Rajkot",
      "Pimpri",
      "Perambur"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10123,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 39,
    "kind": "PYQ",
    "question": "The power to decide an election petition is vested in the -",
    "options": [
      "Parliament",
      "SupremeCourt",
      "High courts",
      "ElectionCommission"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10124,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 40,
    "kind": "PYQ",
    "question": "Jeev Milkha Singh is associated with which sports?",
    "options": [
      "Volleyball",
      "Golf",
      "Athletics",
      "Hockey"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10125,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Michael Ferreira is related to which sports?",
    "options": [
      "Carracing",
      "Badminton",
      "Hockey",
      "Billiards"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10126,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 42,
    "kind": "PYQ",
    "question": "Where is headquarter of World Health Organization (WHO) located?",
    "options": [
      "Hague",
      "Washington",
      "Geneva",
      "Beijing"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10127,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 43,
    "kind": "PYQ",
    "question": "Who was named ice cricketer of the year 2016?",
    "options": [
      "ViraatKohli",
      "RavichandranAshwin",
      "SteveSmith",
      "Mitchell Johnson"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10128,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 44,
    "kind": "PYQ",
    "question": "Which of the following states won Vijay Hazare Trophy 2016-17? (a) Tamil Nadu (b) West Bengal (c) Kerala (d) Delhi GP_4201 Solved Paper 2017- II 2017-II -3 45. Bharatanatyam is the classical dance of which state? (a) Kerala (b) Andhra Pradesh (c) Tamil Nadu (d) Karnataka 46. Who was the Indian Air Chief in November 2016? (a) Birender Singh Dhanoa (b) Arup Raha (c) Anil Kumar Browne (d) Pradeep Vasant Naik 47. Keoladeo National Park is located in which state? (a) Punjab (b) Tamil Nadu (c) Rajasthan (d) Karnataka 48. Who won the Nobel Peace Prizein 2016? (a) Juan Manuel Santos (b) International Campaign to Abolish Nuclear Weapons (c) Tunisian National Dialogue Quartet (d) Malala Yousafzai 49. On which river the Baglihar Damisbuilt? (a) Brahmaputra (b) Ganga (c) Chenab (d) Godavari 50. The first meeting of Indian National Congress was held at which place? (a) Bombay (b) Delhi (c) Nagpur (d) Ahemdabad 51. A man whose speed is 4.5 kmph in still water rows to a certain upstream point and back to the starting point in a river which flows at 1.5 kmph, find his average speed for the total journey? (a) 8 kmph (b) 4 kmph (c) 2 kmph (d) 10 kmph 52. The ratio of the number of boys and girls in a school is 3:2. If 20% of the boys and 30% of the girls are scholarship holders, the percentage of the students who are not scholarship holders is: (a) 80 (b) 72 (c) 58 (d) 76 53. A is thrice as efficient as workman as Bandthereforeisable to finish a job in 40 days less than B to complete a work. Working together, they can doit in: (a) 15 days (b) 18 days (c) 24 days (d) 12 days 54. A train moving at a cover a rate of 90 kmph. Crossesatunnel in 36 seconds. and other train which is 100 metres shorter moving at a cover a rate of 45 kmph. How much time will it take to go through the tunnel? (a) 54 seconds (b) 64 seconds (c) 50 seconds (d) 58 seconds 55. A and Btogethercan complete apiece of work in 12 days, B and Ccan doit in 15 days and A and Ccan doit in 20 days. A, Band C together can complete it in (a) 12 days (b) 16 days (c) 10 days (d) 8 days 56. If a number exceeds 40% of itself by 56, then what is the number? (a) 150 (b) 130 (c) 160 (d) 140 57. Average weight of 15 students increased by 1.5 kg when one person of 40 kgisreplaced by anew man. Then weight of the new man is (a) 62.5 kg (b) 58.5 kg (c) 72.5 kg (d) 54.5 kg 58. Average temperature of Tuesdayto Thursdaywas 38 degree celsiusandthat Wednesdayto Fridaywas 37 degreecelsius. If the temperature on Friday was 39 degree celsius. The temperature on Tuesday was? (a) 38 degreecelsius (b) 36 degreecelsius (c) 42 degreecelsius (d) 39 degreecelsius 59. A shopkeeper sell a watch for Rs. 575 and makes a profit of 15%, he sells a different watch at a loss of 10%. Over all, he neither gains nor loses. What is cost price of the second watch? (a) 550 (b) 625 (c) 650 (d) 675 60. A men spend 1/3 of his income on food,1/4 of the rest on rent and 1/5 ofthereston clothes. Hestill has Rs.1760 left with him. Find his income? (a) 4400 (b) 4200 (c) 4800 (d) 5200 61. A cloth merchant says that due to slump in the market, he sells the cloth at 10% loss but he uses a false meter scale and actuallygains 15%.Find the actuallength of the scale. (a) 78.25 cm (b) 75 cm (c) 85 cm (d) 72.25 cm 62. Twonumber a rein the ratio 12:13. If 20 is subtracted from each, the new numbers are in the ratio 2 : 3. The smaller number is: (a) 26 (b) 24 (c) 32 (d) 28 63. A train passes a man standing on a platform in 10 sec. and passes the platform in 22 sec. completely. If the platform is 150 meters long, how long is the train? (a) 125 m (b) 115 m (c) 135 m (d) 145 m 64. If 1/5 th tank is full and if 22 lit res fuel poured in it, then 3/4 th tank is full. Find the capacity of tank? (a) 40 litres (b) 35 litres (c) 50 litres (d) 45 litres 65. A person distributes his pens among four friends A, B, C and Din the ratio 1/3:1/4: 1/5:1/6.What is the minimum number of pens that the person should have ? (a) 57 (b) 48 (c) 62 (d) 38 66. A sum is lent at simple interest at a certain rate for 4 years. Had it been put at 3% more rate, it would have earned `78 more. Find the sum?",
    "options": [
      "750",
      "650",
      "575",
      "350"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10129,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 45,
    "kind": "PYQ",
    "question": "Bharatanatyam is the classical dance of which state?",
    "options": [
      "Kerala",
      "Andhra Pradesh",
      "TamilNadu",
      "Karnataka"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10130,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 46,
    "kind": "PYQ",
    "question": "Who was the Indian Air Chief in November 2016?",
    "options": [
      "BirenderSingh Dhanoa",
      "ArupRaha",
      "AnilKumarBrowne",
      "PradeepVasant Naik"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10131,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 47,
    "kind": "PYQ",
    "question": "Keoladeo National Park is located in which state?",
    "options": [
      "Punjab",
      "TamilNadu",
      "Rajasthan",
      "Karnataka"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10132,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 48,
    "kind": "PYQ",
    "question": "Who won the Nobel Peace Prizein 2016?",
    "options": [
      "Juan Manuel Santos",
      "InternationalCampaign toAbolish NuclearWeapons",
      "TunisianNationalDialogueQuartet",
      "MalalaYousafzai"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10133,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 49,
    "kind": "PYQ",
    "question": "On which river the Baglihar Damisbuilt?",
    "options": [
      "Brahmaputra",
      "Ganga",
      "Chenab",
      "Godavari"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10134,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 50,
    "kind": "PYQ",
    "question": "The first meeting of Indian National Congress was held at which place?",
    "options": [
      "Bombay",
      "Delhi",
      "Nagpur",
      "Ahemdabad"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 206,
    "topic": "Boats and Streams",
    "source": "2017 II",
    "number": 51,
    "kind": "PYQ",
    "question": "A man whose speed is 4.5 kmph in still water rows to a certain upstream point and back to the starting point in a river which flows at 1.5 kmph, find his average speed for the total journey?",
    "options": [
      "8kmph",
      "4kmph",
      "2kmph",
      "10kmph"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 207,
    "topic": "Problems on Ages",
    "source": "2017 II",
    "number": 52,
    "kind": "PYQ",
    "question": "The ratio of the number of boys and girls in a school is 3:2. If 20% of the boys and 30% of the girls are scholarship holders, the percentage of the students who are not scholarship holders is:",
    "options": [
      "80",
      "72",
      "58",
      "76"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 208,
    "topic": "Time and Work",
    "source": "2017 II",
    "number": 53,
    "kind": "PYQ",
    "question": "A is thrice as efficient as workman as Bandthereforeisable to finish a job in 40 days less than B to complete a work. Working together, they can doit in:",
    "options": [
      "15 days",
      "18 days",
      "24 days",
      "12 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 209,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2017 II",
    "number": 54,
    "kind": "PYQ",
    "question": "A train moving at a cover a rate of 90 kmph. Crossesatunnel in 36 seconds. and other train which is 100 metres shorter moving at a cover a rate of 45 kmph. How much time will it take to go through the tunnel?",
    "options": [
      "54 seconds",
      "64 seconds",
      "50 seconds",
      "58 seconds"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 210,
    "topic": "Time and Work",
    "source": "2017 II",
    "number": 55,
    "kind": "PYQ",
    "question": "A and Btogethercan complete apiece of work in 12 days, B and Ccan doit in 15 days and A and Ccan doit in 20 days. A, Band C together can complete it in",
    "options": [
      "12 days",
      "16 days",
      "10 days",
      "8 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 211,
    "topic": "Percentage",
    "source": "2017 II",
    "number": 56,
    "kind": "PYQ",
    "question": "If a number exceeds 40% of itself by 56, then what is the number?",
    "options": [
      "150",
      "130",
      "160",
      "140"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 212,
    "topic": "Problems on Ages",
    "source": "2017 II",
    "number": 57,
    "kind": "PYQ",
    "question": "Average weight of 15 students increased by 1.5 kg when one person of 40 kgisreplaced by anew man. Then weight of the new man is",
    "options": [
      "62.5kg",
      "58.5kg",
      "72.5kg",
      "54.5kg"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 213,
    "topic": "Problems on Ages",
    "source": "2017 II",
    "number": 58,
    "kind": "PYQ",
    "question": "Average temperature of Tuesdayto Thursdaywas 38 degree celsiusandthat Wednesdayto Fridaywas 37 degreecelsius. If the temperature on Friday was 39 degree celsius. The temperature on Tuesday was?",
    "options": [
      "38 degreecelsius",
      "36 degreecelsius",
      "42 degreecelsius",
      "39 degreecelsius"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 214,
    "topic": "Profit, Loss and Discount",
    "source": "2017 II",
    "number": 59,
    "kind": "PYQ",
    "question": "A shopkeeper sell a watch for Rs. 575 and makes a profit of 15%, he sells a different watch at a loss of 10%. Over all, he neither gains nor loses. What is cost price of the second watch?",
    "options": [
      "550",
      "625",
      "650",
      "675"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 215,
    "topic": "Percentage",
    "source": "2017 II",
    "number": 60,
    "kind": "PYQ",
    "question": "A men spend 1/3 of his income on food,1/4 of the rest on rent and 1/5 ofthereston clothes. Hestill has Rs.1760 left with him. Find his income?",
    "options": [
      "4400",
      "4200",
      "4800",
      "5200"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 216,
    "topic": "Profit, Loss and Discount",
    "source": "2017 II",
    "number": 61,
    "kind": "PYQ",
    "question": "A cloth merchant says that due to slump in the market, he sells the cloth at 10% loss but he uses a false meter scale and actuallygains 15%.Find the actuallength of the scale.",
    "options": [
      "78.25cm",
      "75cm",
      "85cm",
      "72.25cm"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 217,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2017 II",
    "number": 62,
    "kind": "PYQ",
    "question": "Twonumber a rein the ratio 12:13. If 20 is subtracted from each, the new numbers are in the ratio 2 : 3. The smaller number is:",
    "options": [
      "26",
      "24",
      "32",
      "28"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 218,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2017 II",
    "number": 63,
    "kind": "PYQ",
    "question": "A train passes a man standing on a platform in 10 sec. and passes the platform in 22 sec. completely. If the platform is 150 meters long, how long is the train?",
    "options": [
      "125m",
      "115m",
      "135m",
      "145m"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 219,
    "topic": "Pipes and Cisterns",
    "source": "2017 II",
    "number": 64,
    "kind": "PYQ",
    "question": "If 1/5 th tank is full and if 22 lit res fuel poured in it, then 3/4 th tank is full. Find the capacity of tank?",
    "options": [
      "40litres",
      "35litres",
      "50litres",
      "45litres"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 220,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2017 II",
    "number": 65,
    "kind": "PYQ",
    "question": "A person distributes his pens among four friends A, B, C and Din the ratio 1/3:1/4: 1/5:1/6.What is the minimum number of pens that the person should have ?",
    "options": [
      "57",
      "48",
      "62",
      "38"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 221,
    "topic": "Simple and Compound Interest",
    "source": "2017 II",
    "number": 66,
    "kind": "PYQ",
    "question": "A sum is lent at simple interest at a certain rate for 4 years. Had it been put at 3% more rate, it would have earned `78 more. Find the sum?",
    "options": [
      "750",
      "650",
      "575",
      "350"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 10135,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 67,
    "kind": "PYQ",
    "question": "(a) intimacy (b) attachment, (c) Friendship (d) Enmity 2017-II -4 Solved Paper 2017- II 68. (a) Parrot (b) Bat (c) Crow (d) Sparrow 69. (a) Grapes (b) Pomegranate (c) Cardamom (d) Mango 70. (a) water (b) pool (c) lake (d) pond 71.",
    "options": [
      "Eye",
      "Hand",
      "Nose",
      "Ear"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10136,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 68,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Parrot",
      "Bat",
      "Crow",
      "Sparrow"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10137,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 69,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Grapes",
      "Pomegranate",
      "Cardamom",
      "Mango"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10138,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 70,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "water",
      "pool",
      "lake",
      "pond"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10139,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 71,
    "kind": "PYQ",
    "question": "In each of the following questions, find the odd word /number/letters from the given alternatives.",
    "options": [
      "Eye",
      "Hand",
      "Nose",
      "Ear"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10140,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 72,
    "kind": "PYQ",
    "question": "Editor: Magazine:?:?",
    "options": [
      "Novel:Writer",
      "Poem: Poet",
      "Chair:Carpenter",
      "Director:Film"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10141,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 73,
    "kind": "PYQ",
    "question": "Taste : Tongue : : Walk : ?",
    "options": [
      "Pavement",
      "Crutch",
      "Legs",
      "Walkingsticky"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10142,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 74,
    "kind": "PYQ",
    "question": "Chimney: Smoke::_____:____",
    "options": [
      "Gun:Bullet",
      "House : Roof",
      "Clay:Ceramic",
      "Tea:Kettle"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10143,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 75,
    "kind": "PYQ",
    "question": "DCGH: LKQP:: FEJI:?",
    "options": [
      "MLSR",
      "NMRQ",
      "ONTS",
      "QPUT"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10144,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 76,
    "kind": "PYQ",
    "question": "Paw: Cat:: Hoof:?",
    "options": [
      "Lamb",
      "Elephant",
      "Lion",
      "Horse"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10145,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 77,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10146,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 78,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10147,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 79,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10148,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 80,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10149,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 81,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhichwill continue the same series as established by the five Problem Figures. Problem Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10150,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 82,
    "kind": "PYQ",
    "question": "Identifythefigurethat completes the pattern.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10151,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 83,
    "kind": "PYQ",
    "question": "Identifythefigurethat completes the pattern.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10152,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 84,
    "kind": "PYQ",
    "question": "Identifythefigurethat completes the pattern.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10153,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 85,
    "kind": "PYQ",
    "question": "Identifythefigurethat completes the pattern.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10154,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 86,
    "kind": "PYQ",
    "question": "Identifythefigurethat completes the pattern.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10155,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 87,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest. (a) (b) (c) (d) GP_4201 Solved Paper 2017- II 2017-II -5 88. Choose the figure which is different from the rest. (a) (b) (c) (d) 89. Choose the figure which is different from the rest. (a) (b) (c) (d) 90. Choose the figure which is different from the rest. (a) (b) (c) (d) 91. Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10156,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 88,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10157,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 89,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10158,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 90,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10159,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 91,
    "kind": "PYQ",
    "question": "Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10160,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 92,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between India, Haryana and World ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10161,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 93,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Pigeon, Bird and Dog?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10162,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 94,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Earth, Sea and Sun ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10163,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 95,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Hockey, Footballand Cricket ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10164,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 96,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Iron, Leadand Nitrogen?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10165,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 97,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10166,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 98,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10167,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 99,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10168,
    "topic": "Other sections",
    "source": "2017 II",
    "number": 100,
    "kind": "PYQ",
    "question": "Select a suitable figure from the Answer Figuresthatwould replace the question mark (?). Problem Figures: Answer Figures: (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  }
];
const questionSet3: AfcatQuestion[] = [
  {
    "id": 10169,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 1,
    "kind": "PYQ",
    "question": "When was Indian National Congress founded?",
    "options": [
      "18December,1885",
      "28,December,1885",
      "11,September,1901",
      "11,September,1903"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10170,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 2,
    "kind": "PYQ",
    "question": "Pugilist is a term used for player of a game. Identify the game.",
    "options": [
      "Hockey",
      "Badminton",
      "Boxing",
      "Billiards"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10171,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 3,
    "kind": "PYQ",
    "question": "They yam is a tradition of which state?",
    "options": [
      "TamilNadu",
      "Karnataka",
      "Andhra Pradesh",
      "Kerala"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10172,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 4,
    "kind": "PYQ",
    "question": "How many hurdles are therein 400 mrace?",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10173,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 5,
    "kind": "PYQ",
    "question": "In which two years were Asian games held in India?",
    "options": [
      "1951,1982",
      "1982,2011",
      "1951,1983",
      "1954,1981"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10174,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 6,
    "kind": "PYQ",
    "question": "Who won 4 back to back titles in badminton?",
    "options": [
      "PankajAdwani",
      "PrannoyKumar",
      "K.Srikanth",
      "Mahesh Bhupti"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10175,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 7,
    "kind": "PYQ",
    "question": "When was modern Olympicstarted?",
    "options": [
      "6thApril,1986",
      "6thApril,1896",
      "11th July, 1807",
      "4th June, 1907"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10176,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 8,
    "kind": "PYQ",
    "question": "How many countries are therein Asia?",
    "options": [
      "26",
      "39",
      "42",
      "48"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10177,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 9,
    "kind": "PYQ",
    "question": "What is the name of first artificial satellite of USA?",
    "options": [
      "Explorer1",
      "Discovery",
      "Titan",
      "Atlantis"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10178,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 10,
    "kind": "PYQ",
    "question": "How many states does tropic of cancer pass through?",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10179,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 11,
    "kind": "PYQ",
    "question": "Who is the author of 'India divided'?",
    "options": [
      "JawaharLalNehru",
      "ShashiTharoor",
      "RajendraPrasad",
      "KapilSibbal"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10180,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 12,
    "kind": "PYQ",
    "question": "Speed of wind measured by __________.",
    "options": [
      "Speedometer",
      "Spectrometer",
      "Hydrometer",
      "Anemometer"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10181,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 13,
    "kind": "PYQ",
    "question": "Which Indian made the national record in long jump?",
    "options": [
      "AnkitSharma",
      "DevendraJhajharia",
      "Anju Bobby George",
      "Nayana James"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10182,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 14,
    "kind": "PYQ",
    "question": "Where is NATO headquarter located?",
    "options": [
      "Ottawa, Canada",
      "Maxicocity, Mexico",
      "Brussels,Belgium",
      "NewYork, USA"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10183,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 15,
    "kind": "PYQ",
    "question": "Tashkent agreement was signed by _______.",
    "options": [
      "Sardar Patel and John Mathai",
      "LalBahadurShahstri andAyubKhan",
      "MaulanaAbul KalamAzadandRajendraPrasad",
      "RajendraPrasadand JawaharLalNehru"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10184,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 16,
    "kind": "PYQ",
    "question": "Who has written Panchtantra?",
    "options": [
      "VaishnuSharma",
      "MunshiPrem Chand",
      "SubhadraKumari Chauhan",
      "MaithaliSaran Gupt Instructionsforcandidates TIMEALLOTTED– 2HRS. 1. Total No. of Questions–100. Each Question is of three marks. 2. Onemarkwillbe deductedfor everywronganswer. 3. Donotwrite ormarkontheQuestionPaper. 4. QuestionPapertobereturned beforeleavingtheExamHall. AIR FORCE COMMONADMISSION TEST (AFCAT)I/2018 (Based on Memory)"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10185,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 17,
    "kind": "PYQ",
    "question": "Ruyder cup is associated with which sport?",
    "options": [
      "Men's golf",
      "Soccer",
      "Badminton",
      "Basketball"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10186,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 18,
    "kind": "PYQ",
    "question": "Salal project is on the river_________.",
    "options": [
      "Godavri",
      "Ganga",
      "Chenab",
      "Mahanadi"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10187,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 19,
    "kind": "PYQ",
    "question": "In which city was the first British factory established in India.",
    "options": [
      "Kedarpuram",
      "Machhilipatnam",
      "Agra",
      "Panji"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10188,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 20,
    "kind": "PYQ",
    "question": "In which year was the first FIF A world cup held?",
    "options": [
      "1931",
      "1930",
      "1940",
      "1935"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10189,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 21,
    "kind": "PYQ",
    "question": "Guwahati is on the bank of which river?",
    "options": [
      "Ganga",
      "Barak",
      "Brahmaputra",
      "Teesta"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10190,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 22,
    "kind": "PYQ",
    "question": "Who was the Governor Generalof Indiaduringformationof Indian National Congress?",
    "options": [
      "Lord Dufferin",
      "Lord Mountbattern",
      "LordMinto",
      "LordWilliamBentinck"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10191,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 23,
    "kind": "PYQ",
    "question": "Who is the author of'Sleeping of Jupiter'?",
    "options": [
      "JhumpaLahiri",
      "Anuradha Roy",
      "ShushmaSwaraj",
      "VikramSeth"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10192,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 24,
    "kind": "PYQ",
    "question": "Find the odd one out:",
    "options": [
      "Plassey",
      "Sarnath",
      "Haldighati",
      "Panipat"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10193,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 25,
    "kind": "PYQ",
    "question": "In 1954 which French settlements joined to India?",
    "options": [
      "Pondicherry",
      "Dutch",
      "Goa",
      "Chennai"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 222,
    "topic": "HCF and LCM",
    "source": "2018 I",
    "number": 26,
    "kind": "PYQ",
    "question": "The sum of two numbers is 36 and their H.C.Fand L.C.M.are 3 and 105 respectively. The sum of the reciprocals of two numbers is",
    "options": [
      "2 35",
      "3 25",
      "4 35",
      "2 25"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 223,
    "topic": "Number System and Divisibility",
    "source": "2018 I",
    "number": 27,
    "kind": "PYQ",
    "question": "A teacher wants to arrange his students in an equal number of rows and columns. If there are 1369 students, the number of students in the last row are",
    "options": [
      "37",
      "33",
      "63",
      "47"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 224,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2018 I",
    "number": 28,
    "kind": "PYQ",
    "question": "A farmer divides hisherdofn cows among his four sons, so that the first son gets one–half the herd, the second one– fourth, the third son 1 5 and the fourth son 7 cows. Then the value of n is",
    "options": [
      "240",
      "100",
      "180",
      "140"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 225,
    "topic": "Algebra, Indices and Surds",
    "source": "2018 I",
    "number": 29,
    "kind": "PYQ",
    "question": "If 2 x – 1 6, 2 x = then the value of 2 2 1 x 16 x + is",
    "options": [
      "19 2",
      "17 2",
      "18 3",
      "15 2 2018-I -2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 226,
    "topic": "Problems on Ages",
    "source": "2018 I",
    "number": 30,
    "kind": "PYQ",
    "question": "On a journey across Kolkata, a taxiaverages 50 km per hour for 50% of the distance.40 kmper hour for 40% of it and 20 km per hour for the remaining. The average speed in km/ hour, for the whole journey is :",
    "options": [
      "42",
      "40",
      "35",
      "45"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 227,
    "topic": "Problems on Ages",
    "source": "2018 I",
    "number": 31,
    "kind": "PYQ",
    "question": "The average salary of all the workers in a workshop is ` 8,000. The average salary of 7 technicians is`12,000 and the average salary of the rest is `6,000. The total number of workers in the workshop is",
    "options": [
      "20",
      "21",
      "22",
      "23"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 228,
    "topic": "Percentage",
    "source": "2018 I",
    "number": 32,
    "kind": "PYQ",
    "question": "The monthly salaries of A and Btogetheramountto`40,000. A spends 85% of his salary and B,95% of his salary. If now their savings are the same, then the salary (in `) of A is",
    "options": [
      "10,000",
      "12,000",
      "16,000",
      "18,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 229,
    "topic": "Percentage",
    "source": "2018 I",
    "number": 33,
    "kind": "PYQ",
    "question": "The price of table depreciates every year by 20%. If the value of the table after 2 years will be`32000, then what is the present price (in `) of the table?",
    "options": [
      "48000",
      "44000",
      "50000",
      "51000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 230,
    "topic": "Profit, Loss and Discount",
    "source": "2018 I",
    "number": 34,
    "kind": "PYQ",
    "question": "Krishna purchased a number of articles at `10 for each and the same number for `14 each. Hemixedthemtogether and sold them for `13 each. Then his gain or loss percent is",
    "options": [
      "Loss 1 8 % 3",
      "Gain 2 8 % 3",
      "Loss 2 8 % 3",
      "Gain 1 8 % 3"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 231,
    "topic": "Percentage",
    "source": "2018 I",
    "number": 35,
    "kind": "PYQ",
    "question": "The price of an article is first decreased by 20% and then increased by 30%.if the resulting price is `416, the original price of the article is.",
    "options": [
      "`350",
      "`405",
      "`400",
      "`450"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 232,
    "topic": "Simple and Compound Interest",
    "source": "2018 I",
    "number": 36,
    "kind": "PYQ",
    "question": "A sum of`12,000, deposited at compound interest becomes double after 5 years. How much will it be after 20 years?",
    "options": [
      "`1,44,000",
      "`1,20,000",
      "`1,50,000",
      "`1,92,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 233,
    "topic": "Simple and Compound Interest",
    "source": "2018 I",
    "number": 37,
    "kind": "PYQ",
    "question": "A sum becomes`2,916 in 2 years at 8% perannumcompound interest. The simple interest at 9% per annumfor 3 years on the same amount will be",
    "options": [
      "`625",
      "`600",
      "`675",
      "`650"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 234,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2018 I",
    "number": 38,
    "kind": "PYQ",
    "question": "`700 is divided among A, B, Cinsuch away that the ratio of the amount of A and Bis 2:3 and that of Band Cis 4:5.Find the amounts in `each received, in the order A, B, C.",
    "options": [
      "150,250,300",
      "160,240,300",
      "150,250,290",
      "150,240,310"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 235,
    "topic": "Time and Work",
    "source": "2018 I",
    "number": 39,
    "kind": "PYQ",
    "question": "A and Bcan complete apiece of work in 8 days, Band Ccan do it in 12 days, C and A can do it in 8 days. A, B and C together can complete it in",
    "options": [
      "4 days",
      "5 days",
      "6 days",
      "7 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 236,
    "topic": "Pipes and Cisterns",
    "source": "2018 I",
    "number": 40,
    "kind": "PYQ",
    "question": "Pipe A alone can fill a tank in 8 hours. Pipe Balonecan fill it in 6 hours. If both the pipes are opened and after 2 hours pipe A is closed, then the other pipe will fill the tank in",
    "options": [
      "6 hours",
      "1 3 2 hours",
      "4 hours",
      "1 2 2 hours"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 237,
    "topic": "Time and Work",
    "source": "2018 I",
    "number": 41,
    "kind": "PYQ",
    "question": "Pisfour times as efficient as Q.Pcan complete a work in 45 days less than Q. If both of them work together, then in how many days the work will be completed?",
    "options": [
      "10",
      "12",
      "15",
      "30"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 238,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2018 I",
    "number": 42,
    "kind": "PYQ",
    "question": "Twotrains 108 m and 112 m in length a rerunning towards each other on the parallel lines at a speed of 45 km/hr and 54 km/hr respectively. To cross each other after they meet, it will take",
    "options": [
      "10 sec",
      "12 sec",
      "9 sec",
      "8 sec"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 239,
    "topic": "Boats and Streams",
    "source": "2018 I",
    "number": 43,
    "kind": "PYQ",
    "question": "A boat goes 15 km upstream and 1 10 km 2 downstream in 3 hours 15 minutes. It goes 12 km upstream and 14 km downstream in 3 hours. What is the speed of the boat in still water?",
    "options": [
      "4",
      "6",
      "10",
      "14"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 10194,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 44,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10195,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 45,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10196,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 46,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures (d) (a) (b) (c)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10197,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 47,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures : (a) (b) (c) (d) GP_4201 Solved Paper 2018- I 2018-I -3 48. Find out which of the diagrams given in the alternatives correctly represents the relationship stated in the question. Sharks, Whales, Turtles (a) (b) (c) (d) 49. Indicate which figure will best represent the relationship amongst the three: Legumes Seeds, Peas, Kidney Beans (a) (b) (c) (d) 50. Find out the figure which best represents the relationship among Garden, Roseand Jasmine. (a) (b) (c) (d) 51. Identify the diagram that best represents the relationship among classes given below: Christians, Catholics, Pope",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10198,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 48,
    "kind": "PYQ",
    "question": "Find out which of the diagrams given in the alternatives correctly represents the relationship stated in the question. Sharks, Whales, Turtles",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10199,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 49,
    "kind": "PYQ",
    "question": "Indicate which figure will best represent the relationship amongst the three: Legumes Seeds, Peas, Kidney Beans",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10200,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 50,
    "kind": "PYQ",
    "question": "Find out the figure which best represents the relationship among Garden, Roseand Jasmine.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10201,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 51,
    "kind": "PYQ",
    "question": "Identify the diagram that best represents the relationship among classes given below: Christians, Catholics, Pope",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10202,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 52,
    "kind": "PYQ",
    "question": "Flexible: Rigid:: Confidence:?",
    "options": [
      "Diffidence",
      "Indifference",
      "Cowardice",
      "Scare"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10203,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 53,
    "kind": "PYQ",
    "question": "Mirage: Desert ::?",
    "options": [
      "Sky: Illusion",
      "Rainbow:Sky",
      "Rain:Rainbow",
      "Image:Mirror"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10204,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 54,
    "kind": "PYQ",
    "question": "Anaemia: Blood:: Anarchy:?",
    "options": [
      "Disorder",
      "Monarchy",
      "Government",
      "Lawlessness"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10205,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 55,
    "kind": "PYQ",
    "question": "Symphony: Composer :: Painter :?",
    "options": [
      "Fresco",
      "Colours",
      "Art",
      "Leonardo"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10206,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 56,
    "kind": "PYQ",
    "question": "Influenza: Virus:: Ringworm:?",
    "options": [
      "Bacteria",
      "Fungi",
      "parasite",
      "Protozoa"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10207,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 57,
    "kind": "PYQ",
    "question": "In question, find the odd number/ letters/ number pair from the given alternatives.",
    "options": [
      "Annoy",
      "Distress",
      "Harass",
      "Ravage"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10208,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 58,
    "kind": "PYQ",
    "question": "In question, find the odd number/ letters/ number pair from the given alternatives.",
    "options": [
      "Hurdle",
      "Disease",
      "Barrier",
      "Obstacle"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10209,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 59,
    "kind": "PYQ",
    "question": "In question, find the odd number/ letters/ number pair from the given alternatives.",
    "options": [
      "Rooster",
      "Buck",
      "Gander",
      "Peahen"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10210,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 60,
    "kind": "PYQ",
    "question": "In question, find the odd number/ letters/ number pair from the given alternatives.",
    "options": [
      "fastidious",
      "firm",
      "grave",
      "agreeable"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10211,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 61,
    "kind": "PYQ",
    "question": "In question, find the odd number/ letters/ number pair from the given alternatives.",
    "options": [
      "Soldier–Barrack",
      "Principal–School",
      "Artist – Troupe",
      "Singer – Chorous"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10212,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 62,
    "kind": "PYQ",
    "question": "Find the missing figure of the series from the given responses. Question Figures: ? Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10213,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 63,
    "kind": "PYQ",
    "question": "What comes next in the series? Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10214,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 64,
    "kind": "PYQ",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10215,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 65,
    "kind": "PYQ",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10216,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 66,
    "kind": "PYQ",
    "question": "(X) (a) (b) (c) (d) 2018-I -4 Solved Paper 2018- I 67. (X) (a) (b) (c) (d) 68. (X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10217,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 67,
    "kind": "PYQ",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10218,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 68,
    "kind": "PYQ",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10219,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 69,
    "kind": "PYQ",
    "question": "Each of the questions , out of the four figures marked (a), (b), (c) and (d). three are similar in a certain manner. However, one figure is not like the other three. Choose the figure which is different from the rest:-",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10220,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 70,
    "kind": "PYQ",
    "question": "Each of the questions , out of the four figures marked (a), (b), (c) and (d). three are similar in a certain manner. However, one figure is not like the other three. Choose the figure which is different from the rest:-",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10221,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 71,
    "kind": "PYQ",
    "question": "Each of the questions , out of the four figures marked (a), (b), (c) and (d). three are similar in a certain manner. However, one figure is not like the other three. Choose the figure which is different from the rest:-",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10222,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 72,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhich will continue the same series as established by the five Problem Figures. Problem Figures: (A) (B) (C) (D) (E) Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10223,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 73,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhich will continue the same series as established by the five Problem Figures. Problem Figures: (A) (B) (C) (D) (E) Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10224,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 74,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhich will continue the same series as established by the five Problem Figures. Problem Figures: (A) (B) (C) (D) (E) Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10225,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 75,
    "kind": "PYQ",
    "question": "Select a figure from amongst the Answer Figureswhich will continue the same series as established by the five Problem Figures. Problem Figures: (A) (B) (C) (D) (E) Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10226,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 76,
    "kind": "PYQ",
    "question": "What can you say about the early life of Dr. Carver?",
    "options": [
      "Hewas born with silver spoon in his mouth.",
      "He was brought up in an orphanage.",
      "He had to struggle a lot as his parents were poor.",
      "He was brought up and educated bywealthy parents."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10227,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 77,
    "kind": "PYQ",
    "question": "Which of the following statements show that he was a great lover of mankind?",
    "options": [
      "He offered charitable services to the poor.",
      "He desired to do the greatest good to the greatest number ofpeople.",
      "He opened several colleges and institutes.",
      "Hedonated allhis lifesavings."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10228,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 78,
    "kind": "PYQ",
    "question": "Find out the statement showing that he was humble.",
    "options": [
      "He never felt proud of his discoveries.",
      "He always respected the women.",
      "He was verypolite in his attitudes.",
      "Headmiredhis own achievements."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10229,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 79,
    "kind": "PYQ",
    "question": "What was of Dr. Carver by profession?",
    "options": [
      "Doctor",
      "Politician",
      "Scientist",
      "Professor"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10230,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 80,
    "kind": "PYQ",
    "question": "PROFANE",
    "options": [
      "Sacred",
      "Artless",
      "Rigid",
      "Aspersion"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10231,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 81,
    "kind": "PYQ",
    "question": "OBLIGATORY",
    "options": [
      "Doubtful",
      "Voluntary",
      "Sincerely",
      "Faithfully"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10232,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 82,
    "kind": "PYQ",
    "question": "OBSCURE",
    "options": [
      "Suitable",
      "Apt",
      "Thalamus",
      "Clear"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10233,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 83,
    "kind": "PYQ",
    "question": "MUTUAL",
    "options": [
      "Reciprocal",
      "Agreed",
      "Common",
      "Conjugal"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10234,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 84,
    "kind": "PYQ",
    "question": "EVIDENT",
    "options": [
      "Prominent",
      "Seen",
      "Observed",
      "Quiteclear"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10235,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 85,
    "kind": "PYQ",
    "question": "In the following passage there are some numbered blanks. Fill in the blanks by selecting the most appropriate word for each blank from the given options. In tropical countries, certain crops a regrown ............(85)............ the year. These countries have............(86)............rainfall for the crops. They also have plenty of sunshine that ............(87)............ the crops. Morefoodthan is ............(88)............can be grown in these places. But there are other countries in the world where itis ............(89)............to grow crops.",
    "options": [
      "Along",
      "Over",
      "Through out",
      "Across"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10236,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 86,
    "kind": "PYQ",
    "question": "In the following passage there are some numbered blanks. Fill in the blanks by selecting the most appropriate word for each blank from the given options. In tropical countries, certain crops a regrown ............(85)............ the year. These countries have............(86)............rainfall for the crops. They also have plenty of sunshine that ............(87)............ the crops. Morefoodthan is ............(88)............can be grown in these places. But there are other countries in the world where itis ............(89)............to grow crops.",
    "options": [
      "Sufficient",
      "Little",
      "Plenty",
      "Inadequate"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10237,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 87,
    "kind": "PYQ",
    "question": "In the following passage there are some numbered blanks. Fill in the blanks by selecting the most appropriate word for each blank from the given options. In tropical countries, certain crops a regrown ............(85)............ the year. These countries have............(86)............rainfall for the crops. They also have plenty of sunshine that ............(87)............ the crops. Morefoodthan is ............(88)............can be grown in these places. But there are other countries in the world where itis ............(89)............to grow crops.",
    "options": [
      "Opens",
      "Gathers",
      "Destroys",
      "Ripens"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10238,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 88,
    "kind": "PYQ",
    "question": "In the following passage there are some numbered blanks. Fill in the blanks by selecting the most appropriate word for each blank from the given options. In tropical countries, certain crops a regrown ............(85)............ the year. These countries have............(86)............rainfall for the crops. They also have plenty of sunshine that ............(87)............ the crops. Morefoodthan is ............(88)............can be grown in these places. But there are other countries in the world where itis ............(89)............to grow crops.",
    "options": [
      "Cooked",
      "Required",
      "Planted",
      "Used"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10239,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 89,
    "kind": "PYQ",
    "question": "In the following passage there are some numbered blanks. Fill in the blanks by selecting the most appropriate word for each blank from the given options. In tropical countries, certain crops a regrown ............(85)............ the year. These countries have............(86)............rainfall for the crops. They also have plenty of sunshine that ............(87)............ the crops. Morefoodthan is ............(88)............can be grown in these places. But there are other countries in the world where itis ............(89)............to grow crops.",
    "options": [
      "Difficult",
      "Rough",
      "Smooth",
      "Impossible"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10240,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 90,
    "kind": "PYQ",
    "question": "Man of letters",
    "options": [
      "a person who writes letters",
      "a person who receives letters",
      "anilliterate person",
      "a learned person"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10241,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 91,
    "kind": "PYQ",
    "question": "All Greek",
    "options": [
      "totallyclassical",
      "totallyunintelligible",
      "totallyimpressive",
      "totallyoriginal"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10242,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 92,
    "kind": "PYQ",
    "question": "Alivewire",
    "options": [
      "a person who is full of energy",
      "an eminent person",
      "an unruly person",
      "a critical person"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10243,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 93,
    "kind": "PYQ",
    "question": "Writingon the wall",
    "options": [
      "graffiti",
      "an eventindicating impendingdanger",
      "announcement of an event",
      "a political slogan"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10244,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 94,
    "kind": "PYQ",
    "question": "A fool's paradise",
    "options": [
      "paradise of idiots",
      "a state of illusory happiness",
      "to live in the past",
      "to have happy dreams"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10245,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 95,
    "kind": "PYQ",
    "question": "Nip in the bud",
    "options": [
      "destroy in the beginning",
      "extremelygood start",
      "strivingfrom thebeginning",
      "nurturethe bud togrowintoflower"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10246,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 96,
    "kind": "PYQ",
    "question": "In each of the following questions, choose the correctly spelt word.",
    "options": [
      "Properetry",
      "Propriatory",
      "Proprietary",
      "Proprietory"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10247,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 97,
    "kind": "PYQ",
    "question": "In each of the following questions, choose the correctly spelt word.",
    "options": [
      "Reharsal",
      "Rehersal",
      "Rehearsal",
      "Rehearsel"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10248,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 98,
    "kind": "PYQ",
    "question": "In each of the following questions, choose the correctly spelt word.",
    "options": [
      "Millionare",
      "Millionaire",
      "Milionaire",
      "Millunaire"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10249,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 99,
    "kind": "PYQ",
    "question": "In each of the following questions, choose the correctly spelt word.",
    "options": [
      "Fasist",
      "Facicl",
      "Facist",
      "Fascist"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10250,
    "topic": "Other sections",
    "source": "2018 I",
    "number": 100,
    "kind": "PYQ",
    "question": "In each of the following questions, choose the correctly spelt word.",
    "options": [
      "Legendry",
      "Legendary",
      "Legendery",
      "Legandery"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  }
];
const questionSet4: AfcatQuestion[] = [
  {
    "id": 1,
    "topic": "Simple and Compound Interest",
    "source": "2018 II",
    "number": 1,
    "kind": "PYQ",
    "question": "The difference between compound interest and simple interest accrued on an amount at the end of 3rd year at a rate of 10% is 77.5 rupees. What is amount?",
    "options": [
      "2600",
      "2500",
      "2800",
      "2950"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 2,
    "topic": "Profit, Loss and Discount",
    "source": "2018 II",
    "number": 2,
    "kind": "PYQ",
    "question": "A person sells two horses for rupees 1200/each. On the first at a profit of 20% and second at a loss of 20%. The overall profit/loss in percentage is__ ?",
    "options": [
      "4% loss",
      "4%profit",
      "5% loss",
      "5%profit"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 3,
    "topic": "Average",
    "source": "2018 II",
    "number": 3,
    "kind": "PYQ",
    "question": "The average of 5/16 and 3/8 is__?",
    "options": [
      "0.5425",
      "0.2585",
      "0.3475",
      "0.4385"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 4,
    "topic": "Time and Work",
    "source": "2018 II",
    "number": 4,
    "kind": "PYQ",
    "question": "Efficiencyof A, Band Cisintheratio 4:5:6.What is the ratio of the time in which they complete the work?",
    "options": [
      "5:4:3",
      "15:12:10",
      "15:10:12",
      "10:12:15"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 5,
    "topic": "Profit, Loss and Discount",
    "source": "2018 II",
    "number": 5,
    "kind": "PYQ",
    "question": "Someone purchase 5 dozen of egg in ` 100. Out of which 20% eggs were found broken. At what rate he should sell eggsso that he gets 10% profit?",
    "options": [
      "2.29",
      "3.25",
      "2.75",
      "3.75"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 6,
    "topic": "Simple and Compound Interest",
    "source": "2018 II",
    "number": 6,
    "kind": "PYQ",
    "question": "A bank give 16% interest per annum compounded semi annually. What interest a man get on amount of ` 10000 in 2 years?",
    "options": [
      "12665",
      "13205",
      "14515",
      "13605"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 7,
    "topic": "Number System and Divisibility",
    "source": "2018 II",
    "number": 7,
    "kind": "PYQ",
    "question": "Find the value of 0.0081 + 0.0064 ?",
    "options": [
      "0.27",
      "0.7",
      "0.17",
      "0.4"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 8,
    "topic": "Number System and Divisibility",
    "source": "2018 II",
    "number": 8,
    "kind": "PYQ",
    "question": "Find the value of 2160.16 ×160.18 ?",
    "options": [
      "4",
      "6",
      "8",
      "2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 9,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 9,
    "kind": "PYQ",
    "question": "If there is 25% increase in the cost of sugar by what % consumption should be decreased in order to maintain expenditure?",
    "options": [
      "25%",
      "20%",
      "32.5%",
      "15%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 10,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Average marks of a class are 70. If average marks of fail students are 40 and pass students are 80 marks. Find percentage of pass students?",
    "options": [
      "25%",
      "50%",
      "65%",
      "75%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 11,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 11,
    "kind": "PYQ",
    "question": "The population of a village increase 5% per annum. It's population at the end of 2016 was 1852200. What was its population in 2014?",
    "options": [
      "1680000",
      "1640000",
      "1720000",
      "1560000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 12,
    "topic": "Mixture and Alligation",
    "source": "2018 II",
    "number": 12,
    "kind": "PYQ",
    "question": "250 mlofmixturecontainsmilkandwaterintheratioof 7:2. How much more milk must be added to get a new mixture containing milk and water in the ratio of 4:1?",
    "options": [
      "50ml",
      "42ml",
      "28ml",
      "32ml"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 13,
    "topic": "Problems on Ages",
    "source": "2018 II",
    "number": 13,
    "kind": "PYQ",
    "question": "The average age of 25 students is 16 years. If a teacher is added the average age becomes 18 years. What is the age of teacher?",
    "options": [
      "68years",
      "62years",
      "64years",
      "70years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 14,
    "topic": "Time and Work",
    "source": "2018 II",
    "number": 14,
    "kind": "PYQ",
    "question": "A and Bcan doa piece of work in 10 days. Band C can doit in 12 days. A and Ccan doit in 15 days. How long will A take to do it alone?",
    "options": [
      "20 days",
      "24 days",
      "30 days",
      "40 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 15,
    "topic": "Algebra, Indices and Surds",
    "source": "2018 II",
    "number": 15,
    "kind": "PYQ",
    "question": "If (a 8) (2 a 1) 3 27 + + = , then find'a'?",
    "options": [
      "1",
      "0",
      "–1",
      "0.5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 16,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2018 II",
    "number": 16,
    "kind": "PYQ",
    "question": "A bus started its journey from Puneand reached Mumbai in 44 minutes at its average speed of 50 km/hr. If the average speed of the bus is increased by 5 km/hour, how much time will it take to cover the same distance?",
    "options": [
      "40minutes",
      "38minutes",
      "36minutes",
      "31minutes"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 17,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 17,
    "kind": "PYQ",
    "question": "The price of onions has been increased by 50% in order to keep the expenditure on onions the same, the percentage of reduction in consumption has to be.",
    "options": [
      "50%",
      "1 33 3",
      "33%",
      "30% 2018-II -2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 240,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2018 II",
    "number": 18,
    "kind": "PYQ",
    "question": "The ratio of the numbers of males and females in a club is 5:6. If 22 females leave the club, the ratio becomes reversed. The number of males in the club is",
    "options": [
      "40",
      "50",
      "55",
      "60"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 10251,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 19,
    "kind": "PYQ",
    "question": "Brick, House, Bridge",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10252,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 20,
    "kind": "PYQ",
    "question": "Student of law, Student of science, Men",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10253,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 21,
    "kind": "PYQ",
    "question": "Antisocial, Pickpockets, Kidnappers",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10254,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 22,
    "kind": "PYQ",
    "question": "The following diagram represents the students who are singers, dancers and poets. B C D Q M R X Singer Dancer Poets Studythediagram and identify the region which represents the students who are both poets and singers but not dancers.",
    "options": [
      "B+C +D",
      "M",
      "Q+R",
      "R+X"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10255,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 23,
    "kind": "PYQ",
    "question": "Sheep: Lamb:: Insect : ?",
    "options": [
      "Cub",
      "Larva",
      "Bull",
      "Tadpole"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10256,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 24,
    "kind": "PYQ",
    "question": "Monk: Nun :: Bachelor :?",
    "options": [
      "Spinster",
      "Woman",
      "Lady",
      "Man"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10257,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 25,
    "kind": "PYQ",
    "question": "Dark: Fear :: Honesty:?",
    "options": [
      "Personality",
      "Money",
      "Treachery",
      "Trust"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10258,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 26,
    "kind": "PYQ",
    "question": "Food : Hungry",
    "options": [
      "Thought : Politics",
      "Water : River",
      "Rest : Weary",
      "Wine : Intoseication"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10259,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 27,
    "kind": "PYQ",
    "question": "Ampere: Current",
    "options": [
      "Sound : Waves",
      "Newton : Force",
      "Speed: Time",
      "Distance:Mile"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10260,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 28,
    "kind": "PYQ",
    "question": "Choose the odd man from the words given below in the question.",
    "options": [
      "APRIL",
      "JUNE",
      "JULY",
      "SEPTEMBER"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10261,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 29,
    "kind": "PYQ",
    "question": "Choose the odd man from the words given below in the question.",
    "options": [
      "HillMyna",
      "House Sparrow",
      "EmeraldDove",
      "ImperialEagle"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10262,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 30,
    "kind": "PYQ",
    "question": "Choose the odd man from the words given below in the question.",
    "options": [
      "Anther",
      "Retina",
      "Ovary",
      "Petal"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10263,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 31,
    "kind": "PYQ",
    "question": "In the following question, select the one which is different from the other three responses.",
    "options": [
      "Mason : Wall",
      "Cobbler : Shoe",
      "Farmer:Crop",
      "Chef: Cook"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10264,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 32,
    "kind": "PYQ",
    "question": "In the following question, select the one which is different from the other three responses.",
    "options": [
      "Bottle :Wine",
      "Cup: Tea",
      "Pitcher:Water",
      "Ball:Bat"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10265,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 33,
    "kind": "PYQ",
    "question": "Identifythe figure that will complete the pattern. Question Figure",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10266,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 34,
    "kind": "PYQ",
    "question": "In a row of 64 girls, Anuis 17 th from the left. Jagratiis 11 th to the right of Anu. What is Jagrati'sposition from the right end of the row? (a) 36 th (b) 37 th (c) 38 th (d) 40 th GP_4201 Solved Paper 2018- II 2018-II -3 35.Considerthefollowingfigure: Which of the following alternatives should replace the question mark ? (a) (b) (c) (d) 36. Which figure completes the statement? (a) 1 (b) 3 (c) 4 (d) 5 37. Find the missing figure from the given responses. Question Figures: Answer Figures: (a) (b) (c) (d) 38. Which one of the Answer Figures shall complete the given question figure? Question Figures: Answer Figures: (a) (b) (c) (d) 39. Which answer figure will complete the pattern in the question figure? Question Figure: Answer Figure: (a) (b) (c) (d) 40. Which answer figure will complete the pattern in the question figure? Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10267,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 35,
    "kind": "PYQ",
    "question": "Considerthefollowingfigure: Which of the following alternatives should replace the question mark ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10268,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 36,
    "kind": "PYQ",
    "question": "Which figure completes the statement?",
    "options": [
      "1",
      "3",
      "4",
      "5"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10269,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 37,
    "kind": "PYQ",
    "question": "Find the missing figure from the given responses. Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10270,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 38,
    "kind": "PYQ",
    "question": "Which one of the Answer Figures shall complete the given question figure? Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10271,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 39,
    "kind": "PYQ",
    "question": "Which answer figure will complete the pattern in the question figure? Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10272,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 40,
    "kind": "PYQ",
    "question": "Which answer figure will complete the pattern in the question figure? Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10273,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figure: (a) (b) (c) (d) 2018-II -4 Solved Paper 2018- II 42. Question Figure: Answer Figure: (a) (b) (c) (d) 43. Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10274,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 42,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10275,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 43,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10276,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 44,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10277,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 45,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10278,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 46,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figure:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10279,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 47,
    "kind": "PYQ",
    "question": "Statement: Noright is a left. All up are left. Somedown are up. Conclusions: I. Noup is a right. II. At least some down are left.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10280,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 48,
    "kind": "PYQ",
    "question": "Statements: Somecricketers are footballers Allfootballers are boxers. Someboxers are players. Conclusions: I. At least some boxers are cricketers. II. Noplayer is a cricketer.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10281,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 49,
    "kind": "PYQ",
    "question": "Find out the alternative figure which contains figure (X)as its part. . (X) (1) (2) (3) (4) (a) 1 (b) 2 (c) 3 (d) 4 GP_4201 Solved Paper 2018- II 2018-II -5 50. Find out the alternative figure which contains figure (X)as its part. (X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4 VERBAL ABILITY"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10282,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 50,
    "kind": "PYQ",
    "question": "Find out the alternative figure which contains figure (X)as its part. (X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4 VERBAL ABILITY"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10283,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 51,
    "kind": "PYQ",
    "question": "The steady expansion of judicial intervention is the result of",
    "options": [
      "excessive laws",
      "publicinterest litigation",
      "Supreme Court's newmethods ofdispensing justice",
      "newcommitmentsofSupremeCourt"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10284,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 52,
    "kind": "PYQ",
    "question": "According to the author, judiciary has become the center of controversy because of",
    "options": [
      "problemsarisingin dispensingjusticeintherecentpast",
      "publicinterest litigation",
      "sudden 'Me' in thelevel of judicial intervention",
      "SupremeCourt's supremacy"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10285,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 53,
    "kind": "PYQ",
    "question": "According to Justice PN. Bhagwat, Supreme Court has developed",
    "options": [
      "judicialintervention",
      "variousnewcommitments",
      "participativejudicial approach to dispense justice",
      "publicinterest litigation"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10286,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 54,
    "kind": "PYQ",
    "question": "In the same amount of time it would take me to correct all the ________________ in your report, I could write a better report myself.",
    "options": [
      "mistakes",
      "problems",
      "accuracies",
      "obstacles"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10287,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 55,
    "kind": "PYQ",
    "question": "I have recently used the services of his ______________ agency to book a cruise in the Mediterranean.",
    "options": [
      "progress",
      "deportation",
      "travel",
      "transfer"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10288,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 56,
    "kind": "PYQ",
    "question": "They would like local authorities to be given greater ________________ as to how the money is spent.",
    "options": [
      "affairs",
      "function",
      "omission",
      "discretion"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10289,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 57,
    "kind": "PYQ",
    "question": "In a 10-billion-year-old galaxy there should have been ample ________________ for at least one species to escape its ownmess, and to spread across the stars, filling everyniche.",
    "options": [
      "negligence",
      "opportunity",
      "surveillance",
      "supply"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10290,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 58,
    "kind": "PYQ",
    "question": "A true ________________ of the resources involved in sport would include the unpaid labour services.",
    "options": [
      "growth",
      "consideration",
      "guidance",
      "estimation"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10291,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 59,
    "kind": "PYQ",
    "question": "In the following passage some of the words have been left out. Read the passage carefully and select the correct answer for the given blank out of the four alternatives. Tibet (59)_________upimagesofamysticland. Snow-capped mountain peaks pierce the blue sky and fierce chilly winds sweep the rolling grasslands. Maroon-robed Buddhist monks pray in remote monasteries and (60) ________ horsemen pound the ruggedearth. Peopleinthishighplateauperformpunishingrituals like prostrating hundreds of miles in tattered clothes on pilgrimage. Spirits, spells and flying apparitions are part of the Tibetanworld. In short, Tibet remains an (61).",
    "options": [
      "molds",
      "conjures",
      "puts",
      "toil"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10292,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 60,
    "kind": "PYQ",
    "question": "In the following passage some of the words have been left out. Read the passage carefully and select the correct answer for the given blank out of the four alternatives. Tibet (59)_________upimagesofamysticland. Snow-capped mountain peaks pierce the blue sky and fierce chilly winds sweep the rolling grasslands. Maroon-robed Buddhist monks pray in remote monasteries and (60) ________ horsemen pound the ruggedearth. Peopleinthishighplateauperformpunishingrituals like prostrating hundreds of miles in tattered clothes on pilgrimage. Spirits, spells and flying apparitions are part of the Tibetanworld. In short, Tibet remains an (61).",
    "options": [
      "sturdy",
      "wobbly",
      "devilish",
      "drained"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10293,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 61,
    "kind": "PYQ",
    "question": "In the following passage some of the words have been left out. Read the passage carefully and select the correct answer for the given blank out of the four alternatives. Tibet (59)_________upimagesofamysticland. Snow-capped mountain peaks pierce the blue sky and fierce chilly winds sweep the rolling grasslands. Maroon-robed Buddhist monks pray in remote monasteries and (60) ________ horsemen pound the ruggedearth. Peopleinthishighplateauperformpunishingrituals like prostrating hundreds of miles in tattered clothes on pilgrimage. Spirits, spells and flying apparitions are part of the Tibetanworld. In short, Tibet remains an (61).",
    "options": [
      "inspiration",
      "abhorrent",
      "exotica",
      "heaven"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10294,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 62,
    "kind": "PYQ",
    "question": "The Allahabad High Court on Monday dismissed a plea from private power producersseeking relieve from (A)/ an RBI diktat to banks to take cognizance of a stressed loan (B)/if repayments were missed even by a day. (C)/No Error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10295,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 63,
    "kind": "PYQ",
    "question": "The Turkish lira, which has lost (A)/ almost half its value this year, is (B)/another currency in doldrums.(C)/No Error (D) (a) A (b) B (c) C (d) D 2018-II -6 Solved Paper 2018- II 64. The mandate of emerging market central banks in (A)/the current scenario should be to let their currencies find (B)/ their true value in a smooth manner. (C)/No Error (D) (a) A (b) B (c) C (d) D 65. Developmental activities of the (A)/ government come to a standstill (B)/ due to paucity of funds (C)/ No Error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10296,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 64,
    "kind": "PYQ",
    "question": "The mandate of emerging market central banks in (A)/the current scenario should be to let their currencies find (B)/ their true value in a smooth manner. (C)/No Error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10297,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 65,
    "kind": "PYQ",
    "question": "Developmental activities of the (A)/ government come to a standstill (B)/ due to paucity of funds (C)/ No Error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10298,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 66,
    "kind": "PYQ",
    "question": "Take the spear",
    "options": [
      "To drink in thecompanyof others",
      "Tomakean exaggeratedstatement",
      "Tofight fiercelytill theend",
      "Toacceptfull blamefor something"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10299,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 67,
    "kind": "PYQ",
    "question": "Gristtoone'smill",
    "options": [
      "Harmful tosomebody",
      "Useful to somebody",
      "Useless to somebody",
      "Dreadful to somebody"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10300,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 68,
    "kind": "PYQ",
    "question": "In a lather",
    "options": [
      "Encouraged",
      "Tired",
      "Distressed",
      "Refreshed"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10301,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 69,
    "kind": "PYQ",
    "question": "Mop down",
    "options": [
      "Toclean something",
      "Tomisinterpret a statement",
      "To be dejected",
      "To be uncertain"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10302,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 70,
    "kind": "PYQ",
    "question": "UPEND",
    "options": [
      "Overbear",
      "Subdue",
      "Flourish",
      "Lose"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10303,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 71,
    "kind": "PYQ",
    "question": "TURF",
    "options": [
      "Shelter",
      "Oust",
      "Injure",
      "Evict"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10304,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 72,
    "kind": "PYQ",
    "question": "SPLEEN",
    "options": [
      "Caprice",
      "Cheer",
      "Sway",
      "Boisterous"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10305,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 73,
    "kind": "PYQ",
    "question": "BARGE",
    "options": [
      "Shove",
      "Shout",
      "Interpret",
      "Plead"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10306,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 74,
    "kind": "PYQ",
    "question": "CHERUBIC",
    "options": [
      "Elderly",
      "Lowness",
      "Adorable",
      "Hardheaded"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10307,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 75,
    "kind": "PYQ",
    "question": "HUMMOCK",
    "options": [
      "Tranquility",
      "Slab",
      "Hammer",
      "Knoll GENERALAWARENESS"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10308,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 76,
    "kind": "PYQ",
    "question": "What is the maximum Numberoftimeoutsin Volleyballthat a team can take?",
    "options": [
      "Maximumof1",
      "Maximumof2",
      "Maximumof3",
      "Maximumof4"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10309,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 77,
    "kind": "PYQ",
    "question": "Who was the captain Indian hockey team in 1928?",
    "options": [
      "Lalshah Bokhari",
      "Dhyan Chand",
      "KishanLal",
      "JaipalSingh"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10310,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 78,
    "kind": "PYQ",
    "question": "What is the Radcliffe Line?",
    "options": [
      "BoundarydemarcationlinebetweenIndia andPakistan.",
      "Boundarydemarcation line between India andNepal.",
      "Boundarydemarcation linebetween India andChina.",
      "Boundary demarcation line between Indian and Afghanistan."
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10311,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 79,
    "kind": "PYQ",
    "question": "Who among the following was the first posthumous recipient of Bharat Ratna?",
    "options": [
      "B.R.Ambedkar",
      "LalBahadur Shastri",
      "K.Kamraj",
      "M.G.Ramachandran"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10312,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 80,
    "kind": "PYQ",
    "question": "In which year Goa is taken by India?",
    "options": [
      "November 1949",
      "December 1961",
      "August 1962",
      "July1963"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10313,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 81,
    "kind": "PYQ",
    "question": "Baltic cup is related to which game?",
    "options": [
      "Football",
      "Hockey",
      "Volleyball",
      "Badminton"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10314,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 82,
    "kind": "PYQ",
    "question": "Hook pass is related to which of the following game?",
    "options": [
      "Football",
      "Hockey",
      "Volleyball",
      "Basketball"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10315,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 83,
    "kind": "PYQ",
    "question": "Who wrote Hindu Sanskrit Book Natya Shastra?",
    "options": [
      "BharataMuni",
      "Manu Rishi",
      "Yagyawalak",
      "Ashwagosh"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10316,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 84,
    "kind": "PYQ",
    "question": "When did the Jallianwala Bagh Massacretakeplace?",
    "options": [
      "24February1919",
      "10March1919",
      "13April1919",
      "24July1927"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10317,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 85,
    "kind": "PYQ",
    "question": "What was the term used for measurement of land in the Delhi Sultanate period?",
    "options": [
      "Kismat-i-Ghalla",
      "GhallaBakshi",
      "Masahat",
      "Ghazi"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10318,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 86,
    "kind": "PYQ",
    "question": "Riga is the capital of which country?",
    "options": [
      "Latavia",
      "Estonia",
      "Lithuania",
      "Belarus"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10319,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 87,
    "kind": "PYQ",
    "question": "Who was the founder of Brahmo Samaj? (a) Debendranath Tagor (b) Rammohan Roy (c) Keshab Chandra Sen (d) Dayanand Saraswati GP_4201 Solved Paper 2018- II 2018-II -7 88. Where is In dir a Point located? (a) Nicobar Islands (b) Lakshadweep (c) Kerala Coast (d) Tamil Nadu Coast 89. JAXA is an aerospace agency of which of the following country? (a) Russia (b) China (c) United Kingdom (d) Japan 90. When did India become a member of Asian Development Bank? (a) 1966 (b) 1972 (c) 1978 (d) 1982 91. Which of the given Vitaminisresponsibleforbloodclotting? (a) Vitamin K (b) Vitamin A (c) Vitamin E (d) Vitamin C 92. Which of the following act is known as the Black Act? (a) Regulating Act of 1773 (b) Charter Act of 1813 (c) Vernacular Press Act 1878 (d) Rowlatt Act 1919 93. Taseometer is an instrument to measure? (a) Intensity (b) Strains (c) Sea waves (d) Speedof Storm 94. Which island is located between Russia and Japan? (a) Kuril Islands (b) St Helena Island (c) Ascension Island (d) Curieuse Island 95. \"Double fault\" is related to which of the following sport? (a) Rugby (b) Tennis (c) Basketball (d) Football 96. 'Lona' is the term associated with which sports? (a) Kho Kho (b) Kabaddi (c) Lawn Tennis (d) Badminton 97. Which is the capital of Estonia? (a) Tallinn (b) Vilnius (c) Minsk (d) Riga 98. Which war was foughtbetween Sher Shah and Humayun in the year 1540 AD? (a) Battleof Chausa (b) Battleof Bhojpur (c) Battleof Guzargh (d) Battleof Kannauj 99. Women who won first medal in Olympicin India was? (a) Mary Kom (b) Jwala Gutta (c) Karnam Malleswari (d) Sakshi Malik 100. Who is the author of the book \"Underground\"?",
    "options": [
      "Colson Whitehead",
      "KhaledHosseini",
      "Nora Roberts",
      "Dean Koontz"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10320,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 88,
    "kind": "PYQ",
    "question": "Where is In dir a Point located?",
    "options": [
      "Nicobar Islands",
      "Lakshadweep",
      "KeralaCoast",
      "TamilNaduCoast"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10321,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 89,
    "kind": "PYQ",
    "question": "JAXA is an aerospace agency of which of the following country?",
    "options": [
      "Russia",
      "China",
      "UnitedKingdom",
      "Japan"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10322,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 90,
    "kind": "PYQ",
    "question": "When did India become a member of Asian Development Bank?",
    "options": [
      "1966",
      "1972",
      "1978",
      "1982"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10323,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 91,
    "kind": "PYQ",
    "question": "Which of the given Vitaminisresponsibleforbloodclotting?",
    "options": [
      "VitaminK",
      "VitaminA",
      "VitaminE",
      "VitaminC"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10324,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 92,
    "kind": "PYQ",
    "question": "Which of the following act is known as the Black Act?",
    "options": [
      "RegulatingActof1773",
      "CharterActof1813",
      "Vernacular PressAct1878",
      "RowlattAct1919"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10325,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 93,
    "kind": "PYQ",
    "question": "Taseometer is an instrument to measure?",
    "options": [
      "Intensity",
      "Strains",
      "Sea waves",
      "Speedof Storm"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10326,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 94,
    "kind": "PYQ",
    "question": "Which island is located between Russia and Japan?",
    "options": [
      "KurilIslands",
      "St Helena Island",
      "Ascension Island",
      "CurieuseIsland"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10327,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 95,
    "kind": "PYQ",
    "question": "\"Double fault\" is related to which of the following sport?",
    "options": [
      "Rugby",
      "Tennis",
      "Basketball",
      "Football"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10328,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 96,
    "kind": "PYQ",
    "question": "'Lona' is the term associated with which sports?",
    "options": [
      "KhoKho",
      "Kabaddi",
      "LawnTennis",
      "Badminton"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10329,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 97,
    "kind": "PYQ",
    "question": "Which is the capital of Estonia?",
    "options": [
      "Tallinn",
      "Vilnius",
      "Minsk",
      "Riga"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10330,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 98,
    "kind": "PYQ",
    "question": "Which war was foughtbetween Sher Shah and Humayun in the year 1540 AD?",
    "options": [
      "Battleof Chausa",
      "Battleof Bhojpur",
      "BattleofGuzargh",
      "BattleofKannauj"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10331,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 99,
    "kind": "PYQ",
    "question": "Women who won first medal in Olympicin India was?",
    "options": [
      "MaryKom",
      "JwalaGutta",
      "KarnamMalleswari",
      "SakshiMalik"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10332,
    "topic": "Other sections",
    "source": "2018 II",
    "number": 100,
    "kind": "PYQ",
    "question": "Who is the author of the book \"Underground\"?",
    "options": [
      "Colson Whitehead",
      "KhaledHosseini",
      "Nora Roberts",
      "Dean Koontz"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  }
];
const questionSet5: AfcatQuestion[] = [
  {
    "id": 33,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 I",
    "number": 1,
    "kind": "PYQ",
    "question": "Car A is travelling at 60 kmphtowardsnorthwestcreatingan angle 420 to north and Car B is travelling towards South Westat 80 kmph creating an angle 480 degree to South. Both a restarted from same point. Find distance between A and B after one hour?",
    "options": [
      "100km",
      "120km",
      "150km",
      "90km"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 34,
    "topic": "Problems on Ages",
    "source": "2019 I",
    "number": 2,
    "kind": "PYQ",
    "question": "Average age of n students who promoted in class VIII is Y years. Three more students included in class whose ages are Y-1, Y-2 and Y+3 years. Find their average age when they promoted in class Xth.",
    "options": [
      "Y",
      "Y -3",
      "Y+2",
      "Y+5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 35,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 I",
    "number": 3,
    "kind": "PYQ",
    "question": "Differencebetween twostations Xand Yis 500 kmonetrain starting from X move toward Y with 20 km/h and another train move toward Xfrom Ywiththespeed 30 km/h. What is the distance of the point where both train cross each other from point X.",
    "options": [
      "400km",
      "200km",
      "300km",
      "100km"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 36,
    "topic": "Average",
    "source": "2019 I",
    "number": 4,
    "kind": "PYQ",
    "question": "The average monthly rainfall is 2.7 inches. The average rainfall for the first 7 months is 1.1 inches less than the yearly average, and the rainfall for the other four months is 20.3 inches. What is the average rainfall for the last month?",
    "options": [
      "0.9",
      "10",
      "2.1",
      "1.3"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 37,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2019 I",
    "number": 5,
    "kind": "PYQ",
    "question": "X, Yand Zhavesomemonkeyin the ratio 4:3:8. If 2 monkey run away from X and 4 monkeyrun away Z than the ratio become 3:3:8 how many monkey they initially had?",
    "options": [
      "10",
      "20",
      "40",
      "30"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 38,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 6,
    "kind": "PYQ",
    "question": "A is 5 timesefficient as of B.A completes a piece of work in 60 days less than B, how many time will they take individually?",
    "options": [
      "15 days,75 days",
      "13 days, 65 days",
      "15 days, 60 days",
      "17 days, 85 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 39,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 7,
    "kind": "PYQ",
    "question": "A man bought watch and pen-drive at 1564 each. And one sold for 23% profit and other sold for 23% loss. What is overall profit or loss?",
    "options": [
      "0%",
      "23%",
      "46%",
      "0%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 251,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2019 I",
    "number": 8,
    "kind": "PYQ",
    "question": "A and Bearn in the ratio 2:1.They spend in the ratio 5:3 and save in the ratio 4:1. If the total monthly savings of both A and Bare Rs.5000, the monthly income of Bis",
    "options": [
      "Rs.7,000",
      "Rs.14,000",
      "Rs.5,000",
      "Rs.10,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 252,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 9,
    "kind": "PYQ",
    "question": "240 men can finish a work in 20 days working 5 hours a day. To finish the work within 10 days working 8 hours a day, the minimum number of men required is",
    "options": [
      "310",
      "300",
      "315",
      "312"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 40,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 10,
    "kind": "PYQ",
    "question": "While selling, a businessman allows 40% discount on the marked price and there is a loss of 30%. If it is sold at the marked price, profit per cent will be–",
    "options": [
      "10%",
      "20%",
      "16.68%",
      "16.25%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 41,
    "topic": "Average",
    "source": "2019 I",
    "number": 11,
    "kind": "PYQ",
    "question": "The average salary of all the staff in an office of a corporate house is Rs. 5,000. The average salary of the officers is Rs. 14,000 and that oft heres tis Rs.4,000.If the total number of staff is 500, the number of officers is–",
    "options": [
      "10",
      "15",
      "25",
      "50"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 42,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 12,
    "kind": "PYQ",
    "question": "60% of the cost price of an article is equal to 50% of its selling price. Then the percentage of profit or loss on the cost price is",
    "options": [
      "20% loss",
      "16 2 3 %profit",
      "20%profit",
      "10% loss"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 43,
    "topic": "Average",
    "source": "2019 I",
    "number": 13,
    "kind": "PYQ",
    "question": "There a rein all,10 balls; some of the mare red and the others white. The average cost of all balls is Rs. 28. If the average cost of red balls is Rs. 25 and that of white balls is Rs. 30, the number of white balls is:",
    "options": [
      "3",
      "5",
      "6",
      "7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 44,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 14,
    "kind": "PYQ",
    "question": "Either 8 men or 17 women can paint a house in 33 days. The number of days required to paint three such houses by 12 men and 24 women working at the same rate is:",
    "options": [
      "44",
      "43",
      "34",
      "66 2019-I -2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 253,
    "topic": "Simple and Compound Interest",
    "source": "2019 I",
    "number": 15,
    "kind": "PYQ",
    "question": "The difference between simple and compound interest on a sum of money at 5% p.a. for 2 years. is Rs. 100. The sum of money must be.",
    "options": [
      "Rs.35,000",
      "Rs.41,000",
      "Rs.40,000",
      "Rs.45,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 254,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2019 I",
    "number": 16,
    "kind": "PYQ",
    "question": "If 2 =1.4142, find the value of 1 1 2 2 2 2 2 2 2 + + + +",
    "options": [
      "1.4144",
      "2.8284",
      "28.284",
      "2.4142"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 46,
    "topic": "Mixture and Alligation",
    "source": "2019 I",
    "number": 17,
    "kind": "PYQ",
    "question": "An alloy contains copper, zinc and nickel in the ratio of 5:3:2. The quantity of nickel in kg that must be added to 100 kg of this alloy to have the new ratio 5 : 3 :3 is",
    "options": [
      "8",
      "10",
      "12",
      "15"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 47,
    "topic": "Problems on Ages",
    "source": "2019 I",
    "number": 18,
    "kind": "PYQ",
    "question": "The ratio of the ages of Ramand Rahim 10 years ago was 1:3. The ratio of their ages five years hence will be 2:3. Then the ratio of their present ages is",
    "options": [
      "1:2",
      "3:5",
      "3:4",
      "2:5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 10333,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 19,
    "kind": "PYQ",
    "question": "Microphone: Loud :: Microscope : ?",
    "options": [
      "Elongate",
      "Investigate",
      "Magnify",
      "Examine"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10334,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 20,
    "kind": "PYQ",
    "question": "Sound : Medium : : Light : ?",
    "options": [
      "Air",
      "Vacuum",
      "Water",
      "Glass"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10335,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 21,
    "kind": "PYQ",
    "question": "Democracy: India:: Communism :?",
    "options": [
      "France",
      "China",
      "Britain",
      "America"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10336,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 22,
    "kind": "PYQ",
    "question": "In the following figure, rectangle represents Opticians, circle represents Art critics, triangle represents Riders and square represents Boxes. Which set of letters represents Art critics who are not Riders?",
    "options": [
      "BLEF",
      "IJ",
      "CHDG",
      "EDGJ"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10337,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 23,
    "kind": "PYQ",
    "question": "School: Education : : ? : ?",
    "options": [
      "Scalpel: Teacher",
      "Hospital: Treatment",
      "Teacher : School",
      "Class: College"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10338,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 24,
    "kind": "PYQ",
    "question": "5:125::7:?",
    "options": [
      "343",
      "512",
      "243",
      "729"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10339,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 25,
    "kind": "PYQ",
    "question": "In the following question, select the one which is different from the other three responses.",
    "options": [
      "Daring:Timid",
      "Beautiful: Pretty",
      "Clear: Vague",
      "Youth :Adult"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10340,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 26,
    "kind": "PYQ",
    "question": "In the following question, select the one which is different from the other three responses.",
    "options": [
      "Fish :Shoal",
      "Cow:Herd",
      "Sheep: Flock",
      "Man : Mob"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10341,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 27,
    "kind": "PYQ",
    "question": "For the following questions Find the odd word / letter / number from the given alternative.",
    "options": [
      "Rival",
      "Opponent",
      "Foe",
      "Ally"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10342,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 28,
    "kind": "PYQ",
    "question": "For the following questions Find the odd word / letter / number from the given alternative.",
    "options": [
      "POCG",
      "KLIZ",
      "BUDX",
      "FQMV"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10343,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 29,
    "kind": "PYQ",
    "question": "For the following questions Find the odd word / letter / number from the given alternative.",
    "options": [
      "Farmer",
      "Blacksmith",
      "Cobbler",
      "Helper"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10344,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 30,
    "kind": "PYQ",
    "question": "Which one of the following diagram represents the correct relationship among Professor, Maleand Female.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10345,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 31,
    "kind": "PYQ",
    "question": "A’s birthday is on Friday 30 th June. Find the day of the week on which B’s birthday in the same year if Bwasborn 15 th November ?",
    "options": [
      "Tuesday",
      "Wednesday",
      "Monday",
      "Sunday"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10346,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 32,
    "kind": "PYQ",
    "question": "A piece of paper is folded and cut. From the figures given, indicate how it will appear when opened (a) (b) (c) (d) GP_4201 Solved Paper 2019- I 2019-I -3 33. Which answer figure will complete the pattern in the following question figure? (a) (b) (c) (d) 34. Which one of the following diagram represents the correct relationship among Pink, Blue and Fruit. (a) (b) (c) (d) 35. Which one of the following diagram represents the correct relationship among Brain, Cerebrum, Liver and Humanbody. (a) (b) (c) (d) 36. Which figure completes the statement? Is to as is to (a) (b) (c) (d) 37. Look at the patterns in the squares and understand their relationship to one another so as to fill in the square with missing symbols. (a) (b) (c) (d) 38. Replace‘?’by the appropriate figure from the given options. (a) (b) (c) (d) 39. Which answer figure will complete the question figure? (a) (b) (c) (d) 40. Which answer figure will complete the question figure?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10347,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 33,
    "kind": "PYQ",
    "question": "Which answer figure will complete the pattern in the following question figure?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10348,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 34,
    "kind": "PYQ",
    "question": "Which one of the following diagram represents the correct relationship among Pink, Blue and Fruit.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10349,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 35,
    "kind": "PYQ",
    "question": "Which one of the following diagram represents the correct relationship among Brain, Cerebrum, Liver and Humanbody.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10350,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 36,
    "kind": "PYQ",
    "question": "Which figure completes the statement? Is to as is to",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10351,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 37,
    "kind": "PYQ",
    "question": "Look at the patterns in the squares and understand their relationship to one another so as to fill in the square with missing symbols.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10352,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 38,
    "kind": "PYQ",
    "question": "Replace‘?’by the appropriate figure from the given options.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10353,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 39,
    "kind": "PYQ",
    "question": "Which answer figure will complete the question figure?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10354,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 40,
    "kind": "PYQ",
    "question": "Which answer figure will complete the question figure?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10355,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 41,
    "kind": "PYQ",
    "question": "Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10356,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 42,
    "kind": "PYQ",
    "question": "Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10357,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 43,
    "kind": "PYQ",
    "question": "Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10358,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 44,
    "kind": "PYQ",
    "question": "Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10359,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 45,
    "kind": "PYQ",
    "question": "Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10360,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 46,
    "kind": "PYQ",
    "question": "Question Figures: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10361,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 47,
    "kind": "PYQ",
    "question": "Statements: All shirts are skirts. No skirt is top. All tops are kurta. Conclusions: I. All shirts are kurta II. Somekurta are skirts.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10362,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 48,
    "kind": "PYQ",
    "question": "Statements: All September are October. No October is November. No November is December. Conclusions: I. Some September are not Novembers II. No October is December.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10363,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 49,
    "kind": "PYQ",
    "question": "Find out the alternative figure which contains figure (X)as its part. (X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10364,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 50,
    "kind": "PYQ",
    "question": "Find out the alternative figure which contains figure (X)as its part. (X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4 GP_4201 Solved Paper 2019- I 2019-I -5 VERBALABILITY"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10365,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 51,
    "kind": "PYQ",
    "question": "POLTROON",
    "options": [
      "Pusillanimous",
      "Gallant",
      "Gutsy",
      "Wearied"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10366,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 52,
    "kind": "PYQ",
    "question": "ROSTRUM",
    "options": [
      "Guardian",
      "Podium",
      "Device",
      "Scheme"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10367,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 53,
    "kind": "PYQ",
    "question": "PROROGUE",
    "options": [
      "Adjourn",
      "Convene",
      "Rally",
      "Continue"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10368,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 54,
    "kind": "PYQ",
    "question": "LUCRE",
    "options": [
      "Debt",
      "Elegance",
      "Outlaw",
      "Sissy"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10369,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 55,
    "kind": "PYQ",
    "question": "RABBLE",
    "options": [
      "Rag",
      "Nobility",
      "Scanty",
      "Sanction"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10370,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 56,
    "kind": "PYQ",
    "question": "COTERIE",
    "options": [
      "Loner",
      "Socialize",
      "Elite",
      "Indecent"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10371,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 57,
    "kind": "PYQ",
    "question": "It was being hard to believe (A)/that my brother could be (B)/involved in anythingsosinister. (C)/Noerror (D)",
    "options": [
      "A",
      "C",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10372,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 58,
    "kind": "PYQ",
    "question": "The average age at which (A)/people die of heart diseases (B)/are decreasing.(C)/Noerror (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10373,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 59,
    "kind": "PYQ",
    "question": "Hardly had I stepped (A)/out of my house when (B)/I saw them coming towards my house. (C)/Noerror (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10374,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 60,
    "kind": "PYQ",
    "question": "The last Mughal emperor was (A)/send into exile (B)/by the British.(C)/Noerror (D).",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10375,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 61,
    "kind": "PYQ",
    "question": "Modern medicine is primarily concerned with:",
    "options": [
      "promotion of good health",
      "peoplesuffering from imaginaryillnesses",
      "people suffering from real illnesses",
      "increasedefficiencyin work"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10376,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 62,
    "kind": "PYQ",
    "question": "A healthy man should be concerned with:",
    "options": [
      "his work which good health makes possible",
      "looking after hishealth",
      "his health which makeswork possible",
      "talking about health"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10377,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 63,
    "kind": "PYQ",
    "question": "Our great concern with health is shown by?",
    "options": [
      "freemedicinedistribution in hospitals",
      "free education to medical students",
      "taking yoga classes",
      "thehealth articles in popular magazines"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10378,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 64,
    "kind": "PYQ",
    "question": "Brain sauce",
    "options": [
      "Foolish",
      "Wisdom",
      "Mentallyill",
      "Head full of thoughts"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10379,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 65,
    "kind": "PYQ",
    "question": "Lynch law",
    "options": [
      "Law imposed bythe government",
      "Lawof themob",
      "A law that is supposed to be useless",
      "A rule that no one follows"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10380,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 66,
    "kind": "PYQ",
    "question": "Globetrotters",
    "options": [
      "Travellersaround theworld",
      "Sickpeople in hospital",
      "The peopleliving in asylum",
      "Worldchampions"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10381,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 67,
    "kind": "PYQ",
    "question": "Dole out",
    "options": [
      "Allocate",
      "Be effective",
      "Turn up",
      "Mismanage 2019-I -6 Solved Paper 2019- I"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10382,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 68,
    "kind": "PYQ",
    "question": "Some scholars, while exploring the forests of America, discovered some buildings that were in ruins. These buildings were (68) ______ ruined by encroaching forest. They were remnants of a (69) ______ civilization. The scholars got interested. They excavated more and discovered (70) ______ their utmost surprise the remains of a flourishing civilization—the Mayas as they named it. Choose the word for blank (68).",
    "options": [
      "reasonably",
      "surely",
      "apparently",
      "perfectly"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10383,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 69,
    "kind": "PYQ",
    "question": "Some scholars, while exploring the forests of America, discovered some buildings that were in ruins. These buildings were (68) ______ ruined by encroaching forest. They were remnants of a (69) ______ civilization. The scholars got interested. They excavated more and discovered (70) ______ their utmost surprise the remains of a flourishing civilization—the Mayas as they named it. Choose the word for blank (69).",
    "options": [
      "great",
      "invisible",
      "static",
      "ordinary"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10384,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 70,
    "kind": "PYQ",
    "question": "Some scholars, while exploring the forests of America, discovered some buildings that were in ruins. These buildings were (68) ______ ruined by encroaching forest. They were remnants of a (69) ______ civilization. The scholars got interested. They excavated more and discovered (70) ______ their utmost surprise the remains of a flourishing civilization—the Mayas as they named it. Choose the word for blank (70).",
    "options": [
      "at",
      "for",
      "by",
      "to"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10385,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 71,
    "kind": "PYQ",
    "question": "Grandmotherhasa good memory; she can rememberthings which __________ many years ago.",
    "options": [
      "had happened",
      "have happened",
      "happened",
      "happens to be"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10386,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 72,
    "kind": "PYQ",
    "question": "I _________ her among the crowd just now.",
    "options": [
      "haveglimpsed",
      "hadglimpsed",
      "havebeen glimpsing",
      "glimpsed"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10387,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 73,
    "kind": "PYQ",
    "question": "Losttimeis________again, and what we call time enough always proves little enough.",
    "options": [
      "found never",
      "find never",
      "never found",
      "never been found"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10388,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 74,
    "kind": "PYQ",
    "question": "To such a degree ____________ that people rebuked him.",
    "options": [
      "he made a noise",
      "did hemake anoise",
      "he had made a noise",
      "didhe makenoise"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10389,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 75,
    "kind": "PYQ",
    "question": "I’m going to adopt her as ________ as Julie and I get married.",
    "options": [
      "sooner",
      "quickly",
      "earlier",
      "soon GENERALAWARENESS"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10390,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 76,
    "kind": "PYQ",
    "question": "In 4 ×100 mrace, which nation holds the record?",
    "options": [
      "Nigeria",
      "USA",
      "Kenya",
      "Jamaica"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10391,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 77,
    "kind": "PYQ",
    "question": "Which Continent has the largest coastline?",
    "options": [
      "Asia",
      "NorthAmerica",
      "SouthAmerica",
      "Africa"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10392,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 78,
    "kind": "PYQ",
    "question": "Which game is Geet Sethi associated with?",
    "options": [
      "Squash",
      "TableTennis",
      "Billiards",
      "Golf"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10393,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 79,
    "kind": "PYQ",
    "question": "In which state of India“Than Ta Dance” is related?",
    "options": [
      "Meghalaya",
      "Manipur",
      "Assam",
      "Sikkim"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10394,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 80,
    "kind": "PYQ",
    "question": "When our Constitution was adopted?",
    "options": [
      "26November1949",
      "26January1949",
      "26January1950",
      "26November1950"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10395,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 81,
    "kind": "PYQ",
    "question": "The Hardest substance on the Earth?",
    "options": [
      "Iron",
      "Silver",
      "Diamond",
      "Lead"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10396,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 82,
    "kind": "PYQ",
    "question": "The language of Ashoka’s Inscription?",
    "options": [
      "Sanskrit",
      "Tamil",
      "Prakrit",
      "Parthian"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10397,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 83,
    "kind": "PYQ",
    "question": "Who was awarded first Bharat Ratana?",
    "options": [
      "M. Visvesvaraya",
      "SarvepalliRadhakrishnan",
      "GovindBallabh Pant",
      "RajendraPrasad"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10398,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 84,
    "kind": "PYQ",
    "question": "The first Modern Olympicheld where and which city?",
    "options": [
      "France",
      "Britain",
      "Cuba",
      "Greece"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10399,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 85,
    "kind": "PYQ",
    "question": "Oldest Mountain range in India?",
    "options": [
      "Himalaya",
      "Aravali",
      "Satpura",
      "Nilgiri"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10400,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 86,
    "kind": "PYQ",
    "question": "Number of Players in Basket Ball?",
    "options": [
      "11",
      "9",
      "7",
      "5"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10401,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 87,
    "kind": "PYQ",
    "question": "Shuddhi Movement was run by?",
    "options": [
      "AryaSamaj",
      "BrahmoSamaj",
      "PrarthanaSamaj",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10402,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 88,
    "kind": "PYQ",
    "question": "ISRO’s Satish Bahwan Space Center is located at which place?",
    "options": [
      "Andhra Pradesh",
      "Telangana",
      "TamilNadu",
      "Odisha"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10403,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 89,
    "kind": "PYQ",
    "question": "The Author of the book “The Golden Threshold”?",
    "options": [
      "R.KNarayan",
      "SarojiniNaidu",
      "JhumpaLahiri",
      "Arundhati Roy"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10404,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 90,
    "kind": "PYQ",
    "question": "The founder of Stavahana Dynasty?",
    "options": [
      "Satakarni",
      "Simuka",
      "Pulumavi",
      "Kanha"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10405,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 91,
    "kind": "PYQ",
    "question": "Who is the Father of the Indian Space Program? (a) Vikram Ambalal Sarabhai (b) A.P. J.Abdul Kalam (c) Homi Jehangir Bhabha (d) Satyendra Nath Bose GP_4201 Solved Paper 2019- I 2019-I -7 92. Uber cup is related to which sport? (a) Cricket (b) Badminton (c) Football (d) Tennis 93. Who is the youngest grandmaster in India? (a) Parimarjan Negi (b) D.Gukesh (c) Krishnan Sasikiran (d) Surya Shekhar 94. Fromwhich country Indiabought C-17 transport aircraft? (a) Iran (b) France (c) USA (d) Germany 95. Asian games maximum number of times? (a) Japan (b) China (c) Thailand (d) India 96. Agra city was founded by - (a) Sikandar Lodhi (b) Babar (c) Akbar (d) Shah Jahan 97. The visible part of the sun is called – (a) Chromosphere (b) Photosphere (c) Corona (d) Core 98. Ozonelayer located in which layer - (a) Stratosphere (b) Troposphere (c) Mesosphere (d) Exosphere 99. Who is the chairman of the constitution draftingcommittee– (a) Alladi Krishnaswami Ayyar (b) N.Gopalaswami (c) B.R.Ambedkar (d) K.M Munshi 100. UN was established on?",
    "options": [
      "1944",
      "1945",
      "1942",
      "1946"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10406,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 92,
    "kind": "PYQ",
    "question": "Uber cup is related to which sport?",
    "options": [
      "Cricket",
      "Badminton",
      "Football",
      "Tennis"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10407,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 93,
    "kind": "PYQ",
    "question": "Who is the youngest grandmaster in India?",
    "options": [
      "ParimarjanNegi",
      "D.Gukesh",
      "KrishnanSasikiran",
      "SuryaShekhar"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10408,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 94,
    "kind": "PYQ",
    "question": "Fromwhich country Indiabought C-17 transport aircraft?",
    "options": [
      "Iran",
      "France",
      "USA",
      "Germany"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10409,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 95,
    "kind": "PYQ",
    "question": "Asian games maximum number of times?",
    "options": [
      "Japan",
      "China",
      "Thailand",
      "India"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10410,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 96,
    "kind": "PYQ",
    "question": "Agra city was founded by -",
    "options": [
      "SikandarLodhi",
      "Babar",
      "Akbar",
      "Shah Jahan"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10411,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 97,
    "kind": "PYQ",
    "question": "The visible part of the sun is called –",
    "options": [
      "Chromosphere",
      "Photosphere",
      "Corona",
      "Core"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10412,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 98,
    "kind": "PYQ",
    "question": "Ozonelayer located in which layer -",
    "options": [
      "Stratosphere",
      "Troposphere",
      "Mesosphere",
      "Exosphere"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10413,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 99,
    "kind": "PYQ",
    "question": "Who is the chairman of the constitution draftingcommittee–",
    "options": [
      "AlladiKrishnaswamiAyyar",
      "N.Gopalaswami",
      "B.R.Ambedkar",
      "K.M Munshi"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10414,
    "topic": "Other sections",
    "source": "2019 I",
    "number": 100,
    "kind": "PYQ",
    "question": "UN was established on?",
    "options": [
      "1944",
      "1945",
      "1942",
      "1946"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  }
];
const questionSet6: AfcatQuestion[] = [
  {
    "id": 18,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2019 II",
    "number": 1,
    "kind": "PYQ",
    "question": "In an examination, a student was asked to find 3 14 of a certain number. Bymistake, he found 3 4 of it. His answer was 150 more than the correct answer. Find the number.",
    "options": [
      "180",
      "280",
      "380",
      "480"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 241,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2019 II",
    "number": 2,
    "kind": "PYQ",
    "question": "5 6 8 3 3 1 7 ? 1 3 2 6 7 9 5 4 3 9 ¸ ´ - ¸ + ´ =",
    "options": [
      "7 6",
      "6 7",
      "1",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 19,
    "topic": "Number System and Divisibility",
    "source": "2019 II",
    "number": 3,
    "kind": "PYQ",
    "question": "The whole number which is a multiple of every number is",
    "options": [
      "0",
      "1",
      "There is nosuch number",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 20,
    "topic": "HCF and LCM",
    "source": "2019 II",
    "number": 4,
    "kind": "PYQ",
    "question": "Highestcommon factor of 42 and 162 is___.",
    "options": [
      "6",
      "4",
      "12",
      "2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 21,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 5,
    "kind": "PYQ",
    "question": "The ratio between two numbers is 3:4.If each number is increased by 6th eratiobecomes 4:5.The difference between the numbers is",
    "options": [
      "1",
      "3",
      "6",
      "8"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 22,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 6,
    "kind": "PYQ",
    "question": "The population of a town is 145530.If it increases at the rate of 5% per annum, what was it 2 yr ago?",
    "options": [
      "132000",
      "142000",
      "136000",
      "139000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 23,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 7,
    "kind": "PYQ",
    "question": "Gabbar kidnapped Basanti and placed him a tunnel which has a length of 500 m. He tied her from 200 mdistancefrom rarer side. Veeru heroicallysaved Basanti and at the same time a train was approaching the tunnel. They ran at a speed of 10 m/s to the nearer end and missed the collision very closely. Find the speed of the train (in km/hr).",
    "options": [
      "25",
      "70",
      "90",
      "80"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 24,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2019 II",
    "number": 8,
    "kind": "PYQ",
    "question": "Marshall, Randyand Roger have some coins. Marshall’s 5 times coin is equal with Randy’s 8 times coin. Marshall’s 8 times coin is equal with Roger’s 5 times coin. Find the minimum coin the three have in total.",
    "options": [
      "21",
      "129",
      "90",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 242,
    "topic": "Profit, Loss and Discount",
    "source": "2019 II",
    "number": 9,
    "kind": "PYQ",
    "question": "A seller says he sells goods at 10% loss , but he actually uses the wrongmeasuring scale and gains 15%.what is the length of a meter scale?",
    "options": [
      "0.7628",
      "0.6728",
      "0.8762",
      "0.7826"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 25,
    "topic": "Simple and Compound Interest",
    "source": "2019 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Someone borrowed 7000 at some interest rate for 3 years and after 3 years he again borrowed 3000 with same rate. If he end up giving simple interest of 4615 after 8 years then what was his interest rate?",
    "options": [
      "6.5%",
      "7.2%",
      "7.8%",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 26,
    "topic": "Boats and Streams",
    "source": "2019 II",
    "number": 11,
    "kind": "PYQ",
    "question": "A boat takes 22 hours to go downstream from point A to point Bthen to point C (which is midway between A and B), find the distance between A and B if speed of boat in still water is 16 km/hr and that of stream is 4 km/hr ?",
    "options": [
      "200km",
      "120km",
      "240km",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 27,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 12,
    "kind": "PYQ",
    "question": "A man earns a commission at 10%. When he sells product of value more than 20 k, he earns bonus of extra 5% on the excess of sales above 20000, if he earned 2600 total commission, find bonus amount?",
    "options": [
      "400",
      "200",
      "600",
      "800"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 28,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 13,
    "kind": "PYQ",
    "question": "Alok’soffice is 100 km from his home. Once he started late from his home by 1 hour. He increased his speed by 5 kph and reached office on time, find his changed speed.",
    "options": [
      "18kmph",
      "20kmph",
      "24kmph",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 29,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 14,
    "kind": "PYQ",
    "question": "A man daily goes to temple which is 4 km away from his home at a speed of 4 kph. Once he decided to take his dog with him. The dog reached the temple and returned back to his owner then turn back again and ran towards temple, this goes on and on. Find the distance covered by dog in the direction of temple if the speed of dog is 8 kph.",
    "options": [
      "5.5km",
      "6km",
      "6.5km",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 30,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 15,
    "kind": "PYQ",
    "question": "A train has 7 compartments and two compartments have not same number of passengers. Average number of passengers is 15. And no compartment has number of passengers more than the average number of passenger. except compartments 7 th. Find the least number of passengers in 7 th compartment.",
    "options": [
      "30",
      "32",
      "35",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 243,
    "topic": "Problems on Ages",
    "source": "2019 II",
    "number": 16,
    "kind": "PYQ",
    "question": "A family consists of grandparents, parents and 4 grandchildren. If average age of grandparents is 67, average age of parents is 35 and average age of grandchildren is 6, then what is the average age of the family?",
    "options": [
      "25",
      "26",
      "28",
      "30"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 31,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 17,
    "kind": "PYQ",
    "question": "6 boys and 3 men can do 5 times the work done by 1 man and 1 boy in an hour. Calculate the ratio of work done by men and boy?",
    "options": [
      "2:1",
      "1:2",
      "2:3",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 32,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 18,
    "kind": "PYQ",
    "question": "A can finish a work in 20 days. A works for 5 days and leave, then Bfinishtheremainingworkin 10 days. How much time will be required to dot he work if both A and Bworktogether?",
    "options": [
      "7 days",
      "8 days",
      "8.5 days",
      "9 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 244,
    "topic": "Simple and Compound Interest",
    "source": "2019 II",
    "number": 19,
    "kind": "PYQ",
    "question": "If on P, R% rate per annum is compounded half yearly then after an year we get an amount Q. If on P simple interest of S! perannumifapplied, we get amount Q.What is the relation between R and S?",
    "options": [
      "S=R R 1 400 æ ö + ç ÷ è ø",
      "S=R R 1– 400 æ ö ç ÷ è ø",
      "S=R 2 R 1 400 æ ö + ç ÷ ç ÷ è ø",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 245,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 20,
    "kind": "PYQ",
    "question": "If the cost of rice increases by 25 percent then expenditure of family increase by 10 percent. If family was consuming 40 kgricebeforehowmuchfamilyis consumingnow?",
    "options": [
      "32.2kg",
      "28.6kg",
      "35.2kg",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 246,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 21,
    "kind": "PYQ",
    "question": "Twotrains start towards each other at same time with speeds 50 kmph and 60 kmph, a bird perched first train and starting from first train it went to second train and came back to first train it went back to second train. The distance between trains was 220 kmandspeedofbirdwas 80 kmph what is the total distance travelled by bird?",
    "options": [
      "160km",
      "180km",
      "140km",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 247,
    "topic": "Problems on Ages",
    "source": "2019 II",
    "number": 22,
    "kind": "PYQ",
    "question": "The age of captain of a cricket team is 30 yrs and wicketkeeper is 1 year older. The average of the team excluding captain and wicketkeeper is 1 less than the average of the whole team. What is average of whole team?",
    "options": [
      "25",
      "26",
      "30.5",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 248,
    "topic": "Boats and Streams",
    "source": "2019 II",
    "number": 23,
    "kind": "PYQ",
    "question": "If a person rows a boat at the speed of 8 kmph and the speed of stream is 1.4 kmph then it takes 2 hrs to reach somewhere and coming back. If he increased his speed by 25 percent how will time be affected?",
    "options": [
      "21% increase",
      "21 % decrease",
      "18 % increase",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 249,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 24,
    "kind": "PYQ",
    "question": "A can do a job in 20 days. He works for 5 days and finishes 1/4 of the total work. Then B comes and finishes the remaining work in 15 days. How many days A and Btogether will take to finish the job?",
    "options": [
      "17.5days",
      "15 days",
      "10 days",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 250,
    "topic": "Algebra, Indices and Surds",
    "source": "2019 II",
    "number": 25,
    "kind": "PYQ",
    "question": "x 4 +4 is equal to:",
    "options": [
      "(x2 +2)(x2 –2)",
      "(x2 +2x+2)(x2 –2x+2)",
      "(x–1)(x+1)(x+2)(x–2)",
      "(x2+2)2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 10415,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 26,
    "kind": "PYQ",
    "question": "In the following four figures (a),(b), (c) and (d) are given, three are similar in a certain manner. However, one figure is not like the other three. Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10416,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 27,
    "kind": "PYQ",
    "question": "In the following four figures (a),(b), (c) and (d) are given, three are similar in a certain manner. However, one figure is not like the other three. Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10417,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 28,
    "kind": "PYQ",
    "question": "In the following four figures (a),(b), (c) and (d) are given, three are similar in a certain manner. However, one figure is not like the other three. Choose the figure which is different from the rest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10418,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 29,
    "kind": "PYQ",
    "question": "? (a) (b) (c) (d) GP_4201 Solved Paper 2019- II 2019-II -3 30. ? (a) (b) (c) (d) 31. ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10419,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 30,
    "kind": "PYQ",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10420,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 31,
    "kind": "PYQ",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10421,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 32,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10422,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 33,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10423,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 34,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10424,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 35,
    "kind": "PYQ",
    "question": "Question Figure ? Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10425,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 36,
    "kind": "PYQ",
    "question": "Question Figure ? Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10426,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 37,
    "kind": "PYQ",
    "question": "? (a) (b) (c) (d) 2019-II -4 Solved Paper 2019- II 38. ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10427,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 38,
    "kind": "PYQ",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10428,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 39,
    "kind": "PYQ",
    "question": "14,19,29,49,89, ?",
    "options": [
      "139",
      "149",
      "159",
      "169"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10429,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 40,
    "kind": "PYQ",
    "question": "5,21,69,213,645, ? .",
    "options": [
      "1670",
      "1941",
      "720",
      "1320"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10430,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Nithya is Sam’s Sister. Mogan is Sam’s Father. Selvan is Rajan’s Son. Rajan is Mogan’s Brother. How is Nithyarelated to Selvan?",
    "options": [
      "Daughter",
      "Sister",
      "Cousin",
      "Wife"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10431,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 42,
    "kind": "PYQ",
    "question": "A boy running towards South, turns to his right and runs. Then he turns to his right and finally turns to his left. Towards which direction is he running now?",
    "options": [
      "East",
      "West",
      "South",
      "North"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10432,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 43,
    "kind": "PYQ",
    "question": "Roshan is taller than Hardik who is shorter than Susheel. Nizaistallerthan Harrybutshorter than Hardik. Susheelis shorter than Roshan. Who is the tallest ?",
    "options": [
      "Roshan",
      "Susheel",
      "Hardik",
      "Harry"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10433,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 44,
    "kind": "PYQ",
    "question": "Priyankranks 6 th from the bottom and 28th from the top in a class. How many students are there in the class?",
    "options": [
      "31",
      "32",
      "33",
      "34"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10434,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 45,
    "kind": "PYQ",
    "question": "Select the missing numbers from the given responses 43 25 ? 21 40 35 35 34 28",
    "options": [
      "36",
      "46",
      "40",
      "26"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10435,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 46,
    "kind": "PYQ",
    "question": "Which of the following diagrams represents the correct relationship between Doctors, Specialist Doctors and Patients?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10436,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 47,
    "kind": "PYQ",
    "question": "In the given figure, how many are musical toys? 33 17 14 28 11 36 25 18 Toys Electronic Musical",
    "options": [
      "53",
      "61",
      "42",
      "45"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10437,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 48,
    "kind": "PYQ",
    "question": "In the given figure, how many players are quick and fat? 68 36 81 32 31 33 30 Players Fat Quick",
    "options": [
      "31",
      "30",
      "32",
      "33"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10438,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 49,
    "kind": "PYQ",
    "question": "Pituitary: brain :: thymus:?",
    "options": [
      "Throat",
      "Chest",
      "Spinalcord",
      "Larynx"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10439,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 50,
    "kind": "PYQ",
    "question": "Forecast : Future: : Regret : ?",
    "options": [
      "Present",
      "Atone",
      "Past",
      "Sins"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10440,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 51,
    "kind": "PYQ",
    "question": "Family: Home:: Colleagues:?",
    "options": [
      "Work",
      "Office",
      "Building",
      "Friends"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10441,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 52,
    "kind": "PYQ",
    "question": "INDIA: PEACOCK:: USA:?",
    "options": [
      "RedKite",
      "BaldEagle",
      "Mute swan",
      "Robin"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10442,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 53,
    "kind": "PYQ",
    "question": "Find the odd word/letters/number pair/number from the given alternatives.",
    "options": [
      "Albatross",
      "Ostrich",
      "Pelican",
      "Penguin"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10443,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 54,
    "kind": "PYQ",
    "question": "Find the odd word/letters/number pair/number from the given alternatives.",
    "options": [
      "InternetBanking",
      "MobileBanking",
      "AutomatedTeller Machine",
      "PersonalBanking"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10444,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 55,
    "kind": "PYQ",
    "question": "Find the odd word/letters/number pair/number from the given alternatives.",
    "options": [
      "Cathedral",
      "Mosque",
      "Temple",
      "Monastery ENGLISH LANGUAGE"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10445,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 56,
    "kind": "PYQ",
    "question": "Allegiance",
    "options": [
      "Loyalty",
      "Violence",
      "Disloyalty",
      "Treachery"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10446,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 57,
    "kind": "PYQ",
    "question": "Abash",
    "options": [
      "Dauntless",
      "Ashamed",
      "Intrepid",
      "Honest"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10447,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 58,
    "kind": "PYQ",
    "question": "Altruism",
    "options": [
      "Selfishness",
      "Deceitful",
      "Selflessness",
      "Scepticism GP_4201 Solved Paper 2019- II 2019-II -5"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10448,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 59,
    "kind": "PYQ",
    "question": "Adroit",
    "options": [
      "Honest",
      "Adept",
      "Gallant",
      "Incompetent"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10449,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 60,
    "kind": "PYQ",
    "question": "Vague",
    "options": [
      "Clear",
      "Faint",
      "Obscure",
      "Vogue"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10450,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 61,
    "kind": "PYQ",
    "question": "Frugal",
    "options": [
      "miserly",
      "gluttonous",
      "plentiful",
      "extravagant"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10451,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 62,
    "kind": "PYQ",
    "question": "To bury the hatchet.",
    "options": [
      "Tomake peacewith theenemy",
      "To throwsoil over something",
      "To makesomeone cry",
      "Tokillsomeone"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10452,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 63,
    "kind": "PYQ",
    "question": "Strain everynerve.",
    "options": [
      "To hurt someone",
      "To make the greatest possible effort",
      "To count every nerve",
      "To spread something everywhere"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10453,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 64,
    "kind": "PYQ",
    "question": "At the eleventh hour",
    "options": [
      "too late",
      "too early",
      "immediately",
      "at the last moment"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10454,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 65,
    "kind": "PYQ",
    "question": "To burn one’s fingers",
    "options": [
      "to get hurt physically",
      "to suffer financial losses",
      "tofind work",
      "to suffer nervous breakdown"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10455,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 66,
    "kind": "PYQ",
    "question": "Our country (A) / does not lack (B)/ in scientists of quality. (C)/Noerror (D).",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10456,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 67,
    "kind": "PYQ",
    "question": "It is feared that (A) / hundreds of people (B) / have lost lives.(C)Noerror (D).",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10457,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 68,
    "kind": "PYQ",
    "question": "He is (A) / one of those students (B) / who comes late regularly.(C)/Noerror (D).",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10458,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 69,
    "kind": "PYQ",
    "question": "This Child (A)/ was run over (B) / with a private bus. (C) / Noerror (D).",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10459,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 70,
    "kind": "PYQ",
    "question": "After the treatment, he was relieved ___________ the pain",
    "options": [
      "For",
      "Of",
      "From",
      "With"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10460,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 71,
    "kind": "PYQ",
    "question": "Several items have been left____________ from the list",
    "options": [
      "Out",
      "Within",
      "Behind",
      "Off"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10461,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 72,
    "kind": "PYQ",
    "question": "I have not paid my school fees_________",
    "options": [
      "Already",
      "Now",
      "Then",
      "Yet"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10462,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 73,
    "kind": "PYQ",
    "question": "Myfather has _________ returned home from work.",
    "options": [
      "Now",
      "Never",
      "Defense",
      "Just"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10463,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 74,
    "kind": "PYQ",
    "question": "What do plants need?",
    "options": [
      "Buckets are bad",
      "Plantsneed sunlight",
      "Grass is not pretty",
      "Plants needs air"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10464,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 75,
    "kind": "PYQ",
    "question": "What is the experiment?",
    "options": [
      "a way to grow grass",
      "a wayto test an idea",
      "a way to use a bucket",
      "a wayto use a sunlight"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10465,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 76,
    "kind": "PYQ",
    "question": "Readthefollowingpassagecarefully and answer the questions. The postal service is the government agency—(76)—-handles the mail. Its job is — (77) — letters and packages to people and businesses all over the world. Its goal is to see that your mail gets to its destination —(78)— possible. People—-(79)—-the postal service to deliver important letters and even valuables, — (80)—time and to the right person.",
    "options": [
      "the fact that",
      "whether",
      "ofwhich",
      "that"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10466,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 77,
    "kind": "PYQ",
    "question": "Readthefollowingpassagecarefully and answer the questions. The postal service is the government agency—(76)—-handles the mail. Its job is — (77) — letters and packages to people and businesses all over the world. Its goal is to see that your mail gets to its destination —(78)— possible. People—-(79)—-the postal service to deliver important letters and even valuables, — (80)—time and to the right person.",
    "options": [
      "beingdelivered",
      "to be delivered",
      "to have delivered",
      "to deliver"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10467,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 78,
    "kind": "PYQ",
    "question": "Readthefollowingpassagecarefully and answer the questions. The postal service is the government agency—(76)—-handles the mail. Its job is — (77) — letters and packages to people and businesses all over the world. Its goal is to see that your mail gets to its destination —(78)— possible. People—-(79)—-the postal service to deliver important letters and even valuables, — (80)—time and to the right person.",
    "options": [
      "less quickly",
      "too quickly",
      "so quickly that",
      "as quickly as"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10468,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 79,
    "kind": "PYQ",
    "question": "Readthefollowingpassagecarefully and answer the questions. The postal service is the government agency—(76)—-handles the mail. Its job is — (77) — letters and packages to people and businesses all over the world. Its goal is to see that your mail gets to its destination —(78)— possible. People—-(79)—-the postal service to deliver important letters and even valuables, — (80)—time and to the right person.",
    "options": [
      "back out",
      "check out",
      "comein",
      "relyon"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10469,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 80,
    "kind": "PYQ",
    "question": "Readthefollowingpassagecarefully and answer the questions. The postal service is the government agency—(76)—-handles the mail. Its job is — (77) — letters and packages to people and businesses all over the world. Its goal is to see that your mail gets to its destination —(78)— possible. People—-(79)—-the postal service to deliver important letters and even valuables, — (80)—time and to the right person.",
    "options": [
      "to",
      "for",
      "at",
      "on GENERALAWARENESS"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10470,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 81,
    "kind": "PYQ",
    "question": "How many total medals have been won by Micheal Phelps in Olympic games?",
    "options": [
      "28",
      "26",
      "24",
      "32"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10471,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 82,
    "kind": "PYQ",
    "question": "Which dynasty established the Ajanta & Ellora caves? (a) Khilji dynasty (b) Shung dynasty (c) Hindu satvahan dynasty (d) Tughlaq dynasty 2019-II -6 Solved Paper 2019- II 83. Which text of the Vedas refers to Medicine? (a) Rigveda (b) Samveda (c) Yajurveda (d) Atharvaveda 84. Duckworth-Lewis-Stern or DL Smethod is related to which game? (a) Football (b) Cricket (c) Hockey (d) Basket ball 85. Which cricketer reachedfastest 10000 runs in ODI? (a) Sachin Tendulkar (b) Rahul Dravid (c) Virat Kohli (d) Rohit Sharma 86. What is the Capital of Colombia? (a) Bogota (b) Caracas (c) Quito (d) Bangkok 87. Where is the Headquarter of WHO located? (a) New York, America (b) Geneva, Switzerland (c) London, England (d) Paris, France 88. Who was the founder of Mughal Dynasty? (a) Akbar (b) Humayun (c) Babur (d) Aurangzeb 89. What was the Actual name of Ghiyas -ud-Din -Tughlaq? (a) Ghazi Malik (b) Salim (c) Muhammadbin Tughlaq (d) Khurram 90. The Khilafat Movementwasmergedwith which movement? (a) Non-cooperation movement (b) Civildisobedience movement (c) Dandy March (d) Quit Indiamovement 91. What is the distance between the stumps of both sides in cricket? (a) 20 Yards (b) 24 Yards (c) 30 Yards (d) 22 Yards 92. Who rejected the Muslim League’s demand for Pakistan? (a) Muslim league (b) Cabinetmission (c) INC (d) Muhammad Ali Jinnah 93. Which of the following book was authored by Vikram Seth? (a) A suitable boy (b) The Godofsmallthings (c) Train to Pakistan (d) A history of sikhs 94. Which Desert is not located in Asia? (a) Gobi desert (b) Thar desert (c) Arabian desert (d) Sahara desert 95. Who established the Indian National Congress? (a) Dada Bhai Noroji (b) Mahatma Gandhi (c) Subhash Chandra Bose (d) A.O Hume 96. Which lines run parallel to the equator? (a) Longitudes (b) Latitudes (c) Slantinglines (d) straight lines 97. Who Invented Electricity? (a) Benjaminfranklin (b) Thomas Edison (c) Michael Faraday (d) Nicola Tesla 98. Which gas results in Brown Cloud Atmosphere? (a) Carbon dioxide (b) Hydrogen (c) Sulphurdioxide (d) Fossil fuels and biomass 99. Which of the following is a non-ferrouselement? (a) Iron (b) Silver (c) Gold (d) Copper 100. The Sun occupies how much percentage of area of Solar system?",
    "options": [
      "70",
      "99.8",
      "60.8",
      "80 GP_4201"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10472,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 83,
    "kind": "PYQ",
    "question": "Which text of the Vedas refers to Medicine?",
    "options": [
      "Rigveda",
      "Samveda",
      "Yajurveda",
      "Atharvaveda"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10473,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 84,
    "kind": "PYQ",
    "question": "Duckworth-Lewis-Stern or DL Smethod is related to which game?",
    "options": [
      "Football",
      "Cricket",
      "Hockey",
      "Basket ball"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10474,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 85,
    "kind": "PYQ",
    "question": "Which cricketer reachedfastest 10000 runs in ODI?",
    "options": [
      "SachinTendulkar",
      "RahulDravid",
      "ViratKohli",
      "RohitSharma"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10475,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 86,
    "kind": "PYQ",
    "question": "What is the Capital of Colombia?",
    "options": [
      "Bogota",
      "Caracas",
      "Quito",
      "Bangkok"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10476,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 87,
    "kind": "PYQ",
    "question": "Where is the Headquarter of WHO located?",
    "options": [
      "NewYork,America",
      "Geneva,Switzerland",
      "London,England",
      "Paris,France"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10477,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 88,
    "kind": "PYQ",
    "question": "Who was the founder of Mughal Dynasty?",
    "options": [
      "Akbar",
      "Humayun",
      "Babur",
      "Aurangzeb"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10478,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 89,
    "kind": "PYQ",
    "question": "What was the Actual name of Ghiyas -ud-Din -Tughlaq?",
    "options": [
      "GhaziMalik",
      "Salim",
      "Muhammadbin Tughlaq",
      "Khurram"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10479,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 90,
    "kind": "PYQ",
    "question": "The Khilafat Movementwasmergedwith which movement?",
    "options": [
      "Non-cooperation movement",
      "Civildisobedience movement",
      "DandyMarch",
      "QuitIndiamovement"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10480,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 91,
    "kind": "PYQ",
    "question": "What is the distance between the stumps of both sides in cricket?",
    "options": [
      "20Yards",
      "24Yards",
      "30Yards",
      "22Yards"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10481,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 92,
    "kind": "PYQ",
    "question": "Who rejected the Muslim League’s demand for Pakistan?",
    "options": [
      "Muslim league",
      "Cabinetmission",
      "INC",
      "MuhammadAliJinnah"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10482,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 93,
    "kind": "PYQ",
    "question": "Which of the following book was authored by Vikram Seth?",
    "options": [
      "A suitable boy",
      "TheGodofsmallthings",
      "Train toPakistan",
      "A historyof sikhs"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10483,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 94,
    "kind": "PYQ",
    "question": "Which Desert is not located in Asia?",
    "options": [
      "Gobi desert",
      "Thar desert",
      "Arabian desert",
      "Sahara desert"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10484,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 95,
    "kind": "PYQ",
    "question": "Who established the Indian National Congress?",
    "options": [
      "DadaBhaiNoroji",
      "MahatmaGandhi",
      "Subhash Chandra Bose",
      "A.OHume"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10485,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 96,
    "kind": "PYQ",
    "question": "Which lines run parallel to the equator?",
    "options": [
      "Longitudes",
      "Latitudes",
      "Slantinglines",
      "straightlines"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10486,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 97,
    "kind": "PYQ",
    "question": "Who Invented Electricity?",
    "options": [
      "Benjaminfranklin",
      "ThomasEdison",
      "MichaelFaraday",
      "NicolaTesla"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10487,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 98,
    "kind": "PYQ",
    "question": "Which gas results in Brown Cloud Atmosphere?",
    "options": [
      "Carbon dioxide",
      "Hydrogen",
      "Sulphurdioxide",
      "Fossil fuels and biomass"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10488,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 99,
    "kind": "PYQ",
    "question": "Which of the following is a non-ferrouselement?",
    "options": [
      "Iron",
      "Silver",
      "Gold",
      "Copper"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10489,
    "topic": "Other sections",
    "source": "2019 II",
    "number": 100,
    "kind": "PYQ",
    "question": "The Sun occupies how much percentage of area of Solar system?",
    "options": [
      "70",
      "99.8",
      "60.8",
      "80 GP_4201"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  }
];
const questionSet7: AfcatQuestion[] = [
  {
    "id": 48,
    "topic": "Profit, Loss and Discount",
    "source": "2020 I",
    "number": 1,
    "kind": "PYQ",
    "question": "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is?",
    "options": [
      "15",
      "16",
      "18",
      "25"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 49,
    "topic": "Profit, Loss and Discount",
    "source": "2020 I",
    "number": 2,
    "kind": "PYQ",
    "question": "In a certain store, the profit is 320% of the cost. If the cost increases by 25% but the selling price remains constant, approximately what percentage of the selling price is the profit?",
    "options": [
      "30%",
      "70%",
      "100%",
      "250%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 50,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 3,
    "kind": "PYQ",
    "question": "If A= x% of y and B = y% of x, then which of the following is true?",
    "options": [
      "Ais smaller than B.",
      "Ais greater than B",
      "None of these",
      "If x is smaller than y, thenAis greater than B."
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 51,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 4,
    "kind": "PYQ",
    "question": "If 20% of a = b, then b% of 20 is the same as:",
    "options": [
      "4% of a",
      "5% of a",
      "20% of a",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 52,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 5,
    "kind": "PYQ",
    "question": "Seats for Mathematics, Physics and Biology in a school are in the ratio 5 : 7 : 8. There is a proposal to increase these seats by 40%, 50% and 75% respectively. What will be the ratio of increased seats?",
    "options": [
      "2 : 3 : 4",
      "6 : 7 : 8",
      "6 : 8 : 9",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 53,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 6,
    "kind": "PYQ",
    "question": "Salaries of Ravi and Sumit are in the ratio 2 : 3. If the salary of each is increased by Rs. 4000, the new ratio becomes 40 : 57. What is Sumit’s salary?",
    "options": [
      "Rs. 17,000",
      "Rs. 20,000",
      "Rs. 25,500",
      "Rs. 38,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 54,
    "topic": "Mixture and Alligation",
    "source": "2020 I",
    "number": 7,
    "kind": "PYQ",
    "question": "In a mixture 60 litres, the ratio of milk and water 2 : 1. If this ratio is to be 1 : 2, then the quantity of water to be further added is:",
    "options": [
      "20 litres",
      "30 litres",
      "40 litres",
      "60 litres"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 55,
    "topic": "Simple and Compound Interest",
    "source": "2020 I",
    "number": 8,
    "kind": "PYQ",
    "question": "There is 60% increase in an amount in 6 years at simple interest. What will be the compound interest of Rs. 12,000 after 3 years at the same rate?",
    "options": [
      "2160",
      "3120",
      "3972",
      "6240"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 56,
    "topic": "Problems on Ages",
    "source": "2020 I",
    "number": 9,
    "kind": "PYQ",
    "question": "The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?",
    "options": [
      "4 years",
      "5 years",
      "8 years",
      "10 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 255,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 10,
    "kind": "PYQ",
    "question": "An accurate clock shows 8 o’clock in the morning. Through how may degrees will the hour hand rotate when the clock shows 2 o’clock in the afternoon?",
    "options": [
      "144°",
      "150°",
      "168°",
      "180°"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 57,
    "topic": "Average",
    "source": "2020 I",
    "number": 11,
    "kind": "PYQ",
    "question": "The average weight of 8 person’s increases by 2.5 kg when a new person comes in place of one of them weighing 65 kg. What might be the weight of the new person?",
    "options": [
      "76kg",
      "76.5kg",
      "85kg",
      "Data inadequate"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 58,
    "topic": "Problems on Ages",
    "source": "2020 I",
    "number": 12,
    "kind": "PYQ",
    "question": "Present ages of Sameer and An and are in the ratio of 5 : 4 respectively. Three years hence, the ratio of their ages will become 11 : 9 respectively. What is An and’s present age in years?",
    "options": [
      "24 years",
      "27 years",
      "40 years",
      "Cannot be determined"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 59,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 13,
    "kind": "PYQ",
    "question": "If a - b = 3 and a 2 + b 2 = 29, find the value of ab.",
    "options": [
      "10",
      "12",
      "15",
      "18"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 256,
    "topic": "Algebra, Indices and Surds",
    "source": "2020 I",
    "number": 14,
    "kind": "PYQ",
    "question": "What should come in place of both x in the equation 162 = 128 x x",
    "options": [
      "12",
      "14",
      "144",
      "196"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 257,
    "topic": "Time and Work",
    "source": "2020 I",
    "number": 15,
    "kind": "PYQ",
    "question": "A alone can do a piece of work in 6 days and B alone in 8 days. A and B undertook to do it for Rs. 3200.With the help of C, they completed the work in 3 days. How much is to be paid to C?",
    "options": [
      "375 rs.",
      "400 rs.",
      "600 rs.",
      "750 rs."
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 60,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2020 I",
    "number": 16,
    "kind": "PYQ",
    "question": "A man complete a journey in 10 hours. He travels first half of the journey at the rate of 21 km/hr and second half at the rate of 24 km/hr. Find the total journey in km.",
    "options": [
      "220km",
      "224km",
      "245km",
      "278km"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 258,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2020 I",
    "number": 17,
    "kind": "PYQ",
    "question": "Two trains running in opposite directions cross a man standing on the platform in 27 seconds and 17 seconds respectively and they cross each other in 23 seconds. The ratio of their speeds is?",
    "options": [
      "1:3",
      "3:2",
      "2:3",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 61,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 18,
    "kind": "PYQ",
    "question": "The value of 0.1 0.1 0.1 0.02 0.02 0.02 0.2 0.2 0.2 0.04 0.04 0.04 × × + × × × × + × × is?",
    "options": [
      "0.0125",
      "25",
      "0.25",
      "0.125"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 62,
    "topic": "Mensuration",
    "source": "2020 I",
    "number": 19,
    "kind": "PYQ",
    "question": "The ratio between the perimeter and the breadth of a rectangle is 5 : 1. If the area of the rectangle is 216 sq. cm, what is the length of the rectangle?",
    "options": [
      "24",
      "18",
      "16",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 259,
    "topic": "Algebra, Indices and Surds",
    "source": "2020 I",
    "number": 20,
    "kind": "PYQ",
    "question": "If 2 5 1 3 2 5 1 x x x = + + ,, then the value of 1 2 x x   +     is",
    "options": [
      "15",
      "10",
      "20",
      "5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 10490,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 21,
    "kind": "PYQ",
    "question": "Three of the words below are in the same classification; one does not belong. Choose the odd word.",
    "options": [
      "Parsley",
      "Basil",
      "Dill",
      "mayonnaise"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10491,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 22,
    "kind": "PYQ",
    "question": "Three of the words below are in the same classification; one does not belong. Choose the odd word.",
    "options": [
      "Tulip",
      "Rose",
      "Bud",
      "Daisy"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10492,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 23,
    "kind": "PYQ",
    "question": "Three of the words below are in the same classification; one does not belong. Choose the odd word.",
    "options": [
      "Rye",
      "Sourdough",
      "Pumpernickel",
      "Loaf"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10493,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 24,
    "kind": "PYQ",
    "question": "Three of the words below are in the same classification; one does not belong. Choose the odd word.",
    "options": [
      "Scythe",
      "Knife",
      "Pliers",
      "Saw"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10494,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 25,
    "kind": "PYQ",
    "question": "Three of the words below are in the same classification; one does not belong. Choose the odd word.",
    "options": [
      "Biology",
      "Chemistry",
      "Theology",
      "Zoology"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10495,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 26,
    "kind": "PYQ",
    "question": "Cup is to coffee as bowl is to",
    "options": [
      "Dish",
      "Soup",
      "Spoon",
      "Food"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10496,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 27,
    "kind": "PYQ",
    "question": "Play is to actor as concert is to",
    "options": [
      "Symphony",
      "Musician",
      "Piano",
      "Percussion"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10497,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 28,
    "kind": "PYQ",
    "question": "Palette Easel Brush Textbook Lessonplan ?",
    "options": [
      "Artist",
      "Teacher",
      "Report Card",
      "Paint"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10498,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 29,
    "kind": "PYQ",
    "question": "(a) (b) (c) (d)",
    "options": [
      "a",
      "b",
      "c",
      "d"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10499,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 30,
    "kind": "PYQ",
    "question": "Select the related word pair from the given alternatives. EXPLORE : DISCOVER",
    "options": [
      "Read: Skim",
      "Research: Learn",
      "Write:print",
      "Think:Relate"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10500,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 31,
    "kind": "PYQ",
    "question": "Pointing to a photograph, a man said, “I have no brother or sister but that man’s father is my father’s son.” Whose photograph was it ?",
    "options": [
      "His own",
      "His son",
      "His father",
      "His grandfather"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10501,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 32,
    "kind": "PYQ",
    "question": "A group of 1200 persons consisting of captains and soldiers is travelling in a train. For every 15 soldiers there is one captain. The number of captains in the group is ?",
    "options": [
      "70",
      "75",
      "80",
      "85"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10502,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 33,
    "kind": "PYQ",
    "question": "I. Mara runs faster than Gail. II. Lily runs faster than Mara. III. Gail runs faster than Lily If the two statements are true, the third statement is",
    "options": [
      "True",
      "False",
      "Uncertain",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10503,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 34,
    "kind": "PYQ",
    "question": "If A run’s birthday is on May 25 which is Monday and his sister’s birthday is on July 13. Which day of the week is his sister’s birthday?",
    "options": [
      "Monday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10504,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 35,
    "kind": "PYQ",
    "question": "Fill the blank in the middle of the series or end of the series. DEF, DEF 2, DE 2F 2, _____, D 2E 2F 3 (a) DEF 3 (b) D 3 EF 3 (c) D 2E 3F (d) D 2E 2F 2 GP_4201 Solved Paper 2020-I\b 2020-I-3 36. Read all the conclusions and then decide which of the given conclusions logically follows from the given statements disregarding commonly known facts. (a) If only conclusion I follows. (b) If only conclusion II follows. (c) If either conclusion I or II follows. (d) If both conclusions I and II follow. Statements: Some Noise are steel No steel is Blood Some steel is Free Conclusion: I: Some noise are not Blood II: All Blood is noise 37. Which of the following diagrams indicates the best relation between Profit, Dividend and Bonus ? (a) (b) (c) (d) 38. The diagram given below represents those students who play Cricket, Football and Kabaddi. R S T U V Football Cricket Kabaddi Study the diagram and identify the students who play all the three games. (a) P+Q+R (b) V+T (c) S+T+V (d) S 39. Which of the following diagrams indicates the best relation between Hockey, Football and Cricket ? (a) (b) (c) (d) 40. In an organization of pollution control board, engineers are represented by a circle, legal experts by a square and environmentalist by a triangle. Who is most represented in the board as shown in the following figure ?",
    "options": [
      "Environmentalists",
      "Legal Experts",
      "Engineers with legal background",
      "Environmentalists with Engineering background"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10505,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 36,
    "kind": "PYQ",
    "question": "Read all the conclusions and then decide which of the given conclusions logically follows from the given statements disregarding commonly known facts.",
    "options": [
      "If only conclusion I follows.",
      "If only conclusion II follows.",
      "If either conclusion I or II follows.",
      "If both conclusions I and II follow. Statements: Some Noise are steel No steel is Blood Some steel is Free Conclusion: I: Some noise are not Blood II: All Blood is noise"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10506,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 37,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Profit, Dividend and Bonus ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10507,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 38,
    "kind": "PYQ",
    "question": "The diagram given below represents those students who play Cricket, Football and Kabaddi. R S T U V Football Cricket Kabaddi Study the diagram and identify the students who play all the three games.",
    "options": [
      "P+Q+R",
      "V+T",
      "S+T+V",
      "S"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10508,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 39,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation between Hockey, Football and Cricket ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10509,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 40,
    "kind": "PYQ",
    "question": "In an organization of pollution control board, engineers are represented by a circle, legal experts by a square and environmentalist by a triangle. Who is most represented in the board as shown in the following figure ?",
    "options": [
      "Environmentalists",
      "Legal Experts",
      "Engineers with legal background",
      "Environmentalists with Engineering background"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10510,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 41,
    "kind": "PYQ",
    "question": "In the following four figures (a), (b), (c) and (d) have been given in each question. Of these four figures, three figures are similar in some way and one figure is different. Select the figure which is different.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10511,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 42,
    "kind": "PYQ",
    "question": "In the following four figures (a), (b), (c) and (d) have been given in each question. Of these four figures, three figures are similar in some way and one figure is different. Select the figure which is different.",
    "options": [
      "RUN",
      "UNR",
      "NKU",
      "RNU"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10512,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 43,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10513,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 44,
    "kind": "PYQ",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10514,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 45,
    "kind": "PYQ",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10515,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 46,
    "kind": "PYQ",
    "question": "Question Figures Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10516,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 47,
    "kind": "PYQ",
    "question": "Question Figure ? Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10517,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 48,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10518,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 49,
    "kind": "PYQ",
    "question": "Question Figure Y X Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10519,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 50,
    "kind": "PYQ",
    "question": "Question Figure Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10520,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 51,
    "kind": "PYQ",
    "question": "What is the antonym of naive?",
    "options": [
      "Unsophisticated",
      "artless",
      "experienced",
      "inexperienced"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10521,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 52,
    "kind": "PYQ",
    "question": "What is the Antonym of Cajole?",
    "options": [
      "Persuade",
      "wheedle",
      "coax",
      "bully"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10522,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 53,
    "kind": "PYQ",
    "question": "What is the Synonym of Parochial?",
    "options": [
      "conventional",
      "Broad minded",
      "cosmopolitan",
      "liberal"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10523,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 54,
    "kind": "PYQ",
    "question": "What is the Antonym of Sporadic?",
    "options": [
      "Uneven",
      "spasmodic",
      "frequent",
      "intermittent"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10524,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 55,
    "kind": "PYQ",
    "question": "Antonyms of intrinsic?",
    "options": [
      "Innate",
      "natural",
      "acquired",
      "built in"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10525,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 56,
    "kind": "PYQ",
    "question": "What is the synonym of Inquisitive?",
    "options": [
      "Curious",
      "intrigued",
      "agog",
      "all of these"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10526,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 57,
    "kind": "PYQ",
    "question": "Directions: In each of the question part, find out which part has an error. If there is no mistake, the answer is ‘No error’.",
    "options": [
      "The poor",
      "is oppressed",
      "All around the world",
      "No error."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10527,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 58,
    "kind": "PYQ",
    "question": "Directions: In each of the question part, find out which part has an error. If there is no mistake, the answer is ‘No error’.",
    "options": [
      "Mohan and me are",
      "going to learn",
      "many tricks",
      "No error"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10528,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 59,
    "kind": "PYQ",
    "question": "Directions: In each of the question part, find out which part has an error. If there is no mistake, the answer is ‘No error’.",
    "options": [
      "We shan’t",
      "invite them.",
      "won’t we?",
      "No error"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10529,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 60,
    "kind": "PYQ",
    "question": "Directions: In each of the question part, find out which part has an error. If there is no mistake, the answer is ‘No error’.",
    "options": [
      "the USAis aiming at",
      "double its bilateral trade",
      "with India by 2015",
      "no error DIRECTION (Qs. 61-64): In the following questions, the sen- tence given with blank to be filled in with an appropriate word. Select the correct alternative out of the four and indicate it by selecting the appropriate option."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10530,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 61,
    "kind": "PYQ",
    "question": "A leaderless police force........... the path of least resistance since there was no one in authority to spur it to action.",
    "options": [
      "Take",
      "Took",
      "Tread",
      "Negotiate"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10531,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 62,
    "kind": "PYQ",
    "question": "this has provided a ray of hope and there is no dearth of data as far as cervical cancer and prevention are.............",
    "options": [
      "Concerned",
      "Forgotten",
      "Discernible",
      "Detectable"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10532,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 63,
    "kind": "PYQ",
    "question": "the program has ......... a DNA based HPV test and offered it for free to these women.",
    "options": [
      "Relate",
      "Deploying",
      "Deployed",
      "Refrain"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10533,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 64,
    "kind": "PYQ",
    "question": "There were four instances when Delhi Police gave short shrift to the laws of the land and, indeed, to the very Constitution they are ............. to uphold.",
    "options": [
      "Swear",
      "Sworn",
      "Sword",
      "Firm"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10534,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 65,
    "kind": "PYQ",
    "question": "In these questions, in the follow- ing passage some of the words have been left out. Read the pas- sage carefully and choose the correct out of four alternatives. For the rule of law to be well .....65........ and enforced, we need to start at the very beginning -- mobilising our local communities. A strong, mobilized, civil society is a necessary condition to hold the State to account. It is not about one seemingly revolutionary protest, even if the well-meaning antagonists of the CAA ......66....... believe so. When violence and lawlessness spill over into the streets and begin to constrain our work-a-day lives, as it has across India; when the police are routinely challenged by those on the wrong side of the .....67.....; when the police force is overworked and overwhelmed by political subterfuge, our society will be on the brink. As a society, we are currently engaged in a negative-sum game. The rule of law cannot, unlike riots, be engineered. It can only be practiced if we understand that liberty has to be balanced with equality; and pluralism entails a measure of negative liberty.",
    "options": [
      "Establish",
      "Establishing",
      "Established",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10535,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 66,
    "kind": "PYQ",
    "question": "In these questions, in the follow- ing passage some of the words have been left out. Read the pas- sage carefully and choose the correct out of four alternatives. For the rule of law to be well .....65........ and enforced, we need to start at the very beginning -- mobilising our local communities. A strong, mobilized, civil society is a necessary condition to hold the State to account. It is not about one seemingly revolutionary protest, even if the well-meaning antagonists of the CAA ......66....... believe so. When violence and lawlessness spill over into the streets and begin to constrain our work-a-day lives, as it has across India; when the police are routinely challenged by those on the wrong side of the .....67.....; when the police force is overworked and overwhelmed by political subterfuge, our society will be on the brink. As a society, we are currently engaged in a negative-sum game. The rule of law cannot, unlike riots, be engineered. It can only be practiced if we understand that liberty has to be balanced with equality; and pluralism entails a measure of negative liberty.",
    "options": [
      "genuine",
      "genuinely",
      "wrong",
      "right"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10536,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 67,
    "kind": "PYQ",
    "question": "In these questions, in the follow- ing passage some of the words have been left out. Read the pas- sage carefully and choose the correct out of four alternatives. For the rule of law to be well .....65........ and enforced, we need to start at the very beginning -- mobilising our local communities. A strong, mobilized, civil society is a necessary condition to hold the State to account. It is not about one seemingly revolutionary protest, even if the well-meaning antagonists of the CAA ......66....... believe so. When violence and lawlessness spill over into the streets and begin to constrain our work-a-day lives, as it has across India; when the police are routinely challenged by those on the wrong side of the .....67.....; when the police force is overworked and overwhelmed by political subterfuge, our society will be on the brink. As a society, we are currently engaged in a negative-sum game. The rule of law cannot, unlike riots, be engineered. It can only be practiced if we understand that liberty has to be balanced with equality; and pluralism entails a measure of negative liberty.",
    "options": [
      "face",
      "Law",
      "Police",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10537,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 68,
    "kind": "PYQ",
    "question": "What is the meaning of Idiom – ‘Get into hot water’?",
    "options": [
      "To swim in the deep water",
      "To think over difficult problem",
      "To get into difficult situation",
      "To discuss a burning topic"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10538,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 69,
    "kind": "PYQ",
    "question": "What is the meaning of Idiom---‘rain cats and dogs’?",
    "options": [
      "Rain heavily",
      "To fight in rain",
      "Cats and dogs fight",
      "Rain water wastage"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10539,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 70,
    "kind": "PYQ",
    "question": "What is the meaning of Idiom---‘at daggers drawn’?",
    "options": [
      "To throw daggers",
      "To be bitterly hostile",
      "To be confused",
      "To think deeply"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10540,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 71,
    "kind": "PYQ",
    "question": "Which of the following is the synonym of the word ‘upbringing’?",
    "options": [
      "Devastated",
      "Hilarious",
      "raising",
      "surrounding"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10541,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 72,
    "kind": "PYQ",
    "question": "The adjective form of the word ‘saddened’is--",
    "options": [
      "sadly",
      "sad",
      "suddenly",
      "sudden"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10542,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 73,
    "kind": "PYQ",
    "question": "What was condition of grandmother earlier?",
    "options": [
      "rich in Italy but poor in the United States",
      "in the United States but is now in Italy",
      "poor earlier but became rich later on",
      "rich earlier but now poor"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10543,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 74,
    "kind": "PYQ",
    "question": "Grandmother enjoyed a _____ life.",
    "options": [
      "healthy but sickly",
      "good and healthy",
      "rich but sickly",
      "poor and healthy"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10544,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 75,
    "kind": "PYQ",
    "question": "Grandmother’s death made everyone",
    "options": [
      "sad including David",
      "disconsolate excluding David",
      "happy and disconsolate",
      "sad excluding David GENERALAWARENESS"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10545,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 76,
    "kind": "PYQ",
    "question": "Who among the following writer of the Mother India Book?",
    "options": [
      "HansAanrud",
      "Katherine Mayo",
      "RachelAaron",
      "BenAaronovitch"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10546,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 77,
    "kind": "PYQ",
    "question": "Mallet term is related to which sports?",
    "options": [
      "Cricket",
      "Tennis",
      "Hockey",
      "POLO"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10547,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 78,
    "kind": "PYQ",
    "question": "Who among the following first person to take hat-trick in a World Cup?",
    "options": [
      "Chetan Sharma",
      "Hardik Pandya",
      "Md. Shami",
      "Jasprit Bumrah"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10548,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 79,
    "kind": "PYQ",
    "question": "Capital of Barbados?",
    "options": [
      "Andorra la Vella",
      "Manama",
      "Bridge town",
      "Nassau"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10549,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 80,
    "kind": "PYQ",
    "question": "How many number of bodies in UNO?",
    "options": [
      "Two",
      "Four",
      "Six",
      "Seven"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10550,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 81,
    "kind": "PYQ",
    "question": "Article 343 is related to which?",
    "options": [
      "Official languages",
      "Election Commission",
      "National Emergency",
      "Supreme Court"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10551,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 82,
    "kind": "PYQ",
    "question": "Who among the following introduced preamble in constituent Assembly?",
    "options": [
      "Dr. B RAmbedkar",
      "Dr. Rajendra Prasad",
      "Sardar Ballabh Bhai Patel",
      "Jawahar Lal Nehru"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10552,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 83,
    "kind": "PYQ",
    "question": "Irani Cup is related to which of the game ?",
    "options": [
      "Badminton",
      "Football",
      "Hockey",
      "Cricket"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10553,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 84,
    "kind": "PYQ",
    "question": "Tropic of Cancer does not pass through which country?",
    "options": [
      "Iran",
      "India",
      "Algeria",
      "Egypt"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10554,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 85,
    "kind": "PYQ",
    "question": "Metallic coin first used in India in?",
    "options": [
      "Bihar and eastern U.P.",
      "Southern India",
      "Western India",
      "Central India"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10555,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 86,
    "kind": "PYQ",
    "question": "Cryolite is mainly found in which country ? (a) Canada (b) Iceland (c) Green land (d) Norway GP_4201 Solved Paper 2020-I\b 2020-I-7 87. Hargobind Khurana won the model prize in? (a) Dermatology (b) Physiology (c) Nephrology (d) Oology 88. Prime meridian is also known as? (a) Arctic Meridian (b) Latin Meridian (c) Greenwich Meridian (d) Antarctic Meridian 89. Retreating monsoon occurs during which month? (a) November (b) September (c) October (d) December 90. Dr. M.S. Subbulakshmi related with? (a) Hindustani Music (b) Dhrupad (c) Kathak (d) Carnatic Classical Music 91. Which case Ram Prasad Bismil related? (a) A lip ore conspiracy (b) Kakori conspiracy (c) Kanpur conspiracy (d) Meerut conspiracy 92. Akbar Buland Darwaza victory over? (a) Gujarat (b) Asirgarh fort (c) Panipat Battle (d) Chittorgarh fort 93. What is the capital of Ghana? (a) Tirana (b) Tbilisi (c) Accra (d) Add is A baba 94. Which of the following Mountain passes are not in India? (a) Rohtang Pass (b) Khyber Pass (c) Baralachala Pass (d) Lipulekh Pass 95. Who wrote the book Gone with the Wind? (a) An and Neelakantan (b) Gita Sahgal (c) Douglas Noel A dams (d) Margaret Mitchell 96. Nautical Mile is unit of? (a) Mass (b) Work (c) Length (d) Energy 97. Dravidian Art associated with? (a) Sangam period (b) Mughal Period (c) Gupta Period (d) Maurya Period 98. Where is Unido Headquarters? (a) New York (b) Brussels (c) Vienna (d) Rome 99. How many players are there in kabaddi? (a) Six (b) Eleven (c) Five (d) Seven 100. Which rivers flow into the Arabian Sea?",
    "options": [
      "Ganga",
      "Narmada",
      "Tapi",
      "Both b & c"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10556,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 87,
    "kind": "PYQ",
    "question": "Hargobind Khurana won the model prize in?",
    "options": [
      "Dermatology",
      "Physiology",
      "Nephrology",
      "Oology"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10557,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 88,
    "kind": "PYQ",
    "question": "Prime meridian is also known as?",
    "options": [
      "Arctic Meridian",
      "Latin Meridian",
      "Greenwich Meridian",
      "Antarctic Meridian"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10558,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 89,
    "kind": "PYQ",
    "question": "Retreating monsoon occurs during which month?",
    "options": [
      "November",
      "September",
      "October",
      "December"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10559,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 90,
    "kind": "PYQ",
    "question": "Dr. M.S. Subbulakshmi related with?",
    "options": [
      "Hindustani Music",
      "Dhrupad",
      "Kathak",
      "CarnaticClassicalMusic"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10560,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 91,
    "kind": "PYQ",
    "question": "Which case Ram Prasad Bismil related?",
    "options": [
      "Alipore conspiracy",
      "Kakori conspiracy",
      "Kanpur conspiracy",
      "Meerut conspiracy"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10561,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 92,
    "kind": "PYQ",
    "question": "Akbar Buland Darwaza victory over?",
    "options": [
      "Gujarat",
      "Asirgarh fort",
      "Panipat Battle",
      "Chittorgarh fort"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10562,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 93,
    "kind": "PYQ",
    "question": "What is the capital of Ghana?",
    "options": [
      "Tirana",
      "Tbilisi",
      "Accra",
      "AddisAbaba"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10563,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 94,
    "kind": "PYQ",
    "question": "Which of the following Mountain passes are not in India?",
    "options": [
      "Rohtang Pass",
      "Khyber Pass",
      "Baralachala Pass",
      "Lipulekh Pass"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10564,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 95,
    "kind": "PYQ",
    "question": "Who wrote the book Gone with the Wind?",
    "options": [
      "Anand Neelakantan",
      "Gita Sahgal",
      "Douglas NoelAdams",
      "Margaret Mitchell"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10565,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 96,
    "kind": "PYQ",
    "question": "Nautical Mile is unit of?",
    "options": [
      "Mass",
      "Work",
      "Length",
      "Energy"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10566,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 97,
    "kind": "PYQ",
    "question": "Dravidian Art associated with?",
    "options": [
      "Sangam period",
      "Mughal Period",
      "Gupta Period",
      "Maurya Period"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10567,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 98,
    "kind": "PYQ",
    "question": "Where is Unido Headquarters?",
    "options": [
      "New York",
      "Brussels",
      "Vienna",
      "Rome"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10568,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 99,
    "kind": "PYQ",
    "question": "How many players are there in kabaddi?",
    "options": [
      "Six",
      "Eleven",
      "Five",
      "Seven"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10569,
    "topic": "Other sections",
    "source": "2020 I",
    "number": 100,
    "kind": "PYQ",
    "question": "Which rivers flow into the Arabian Sea?",
    "options": [
      "Ganga",
      "Narmada",
      "Tapi",
      "Both b & c"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  }
];
const questionSet8: AfcatQuestion[] = [
  {
    "id": 63,
    "topic": "Percentage",
    "source": "2021",
    "number": 1,
    "kind": "PYQ",
    "question": "10 siblings out of which A′s pocket money 30% of total and he spends 20% of it and saves Rs. 144. What is B’s savings if he spends 50% and his pocket money is 20% of total?",
    "options": [
      "Rs. 60",
      "Rs. 50",
      "Rs. 120",
      "Rs. 80"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 65,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 2,
    "kind": "PYQ",
    "question": "A train traveled from Surat to Jaipur with speed X kmph for first half distance and with speed Y kmph in another half, then what was the average speed of the train?",
    "options": [
      "2 2 + XY X Y",
      "( ) + XY X Y",
      "2 + XY X Y",
      "2 2 + XY X Y"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 64,
    "topic": "Time and Work",
    "source": "2021",
    "number": 3,
    "kind": "PYQ",
    "question": "If X takes 12 days to complete a task alone and Y takes 10 days to dot he same task. They together work for 5 days then how much work in percent is left?",
    "options": [
      "7.3%",
      "8.33%",
      "9.5%",
      "10.36%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 260,
    "topic": "Problems on Ages",
    "source": "2021",
    "number": 4,
    "kind": "PYQ",
    "question": "A person travels from A to Bwith 20 kmphspeedandreturns from B to A with 30 kmph speed then average speed of this person.",
    "options": [
      "25 km/h",
      "24 km/h",
      "5 km/h",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 66,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2021",
    "number": 5,
    "kind": "PYQ",
    "question": "If A: B = 3/4 and B : C = 7/9 then A: B : C =?",
    "options": [
      "3 : 7 : 9",
      "3 : 4 : 9",
      "21 : 28 : 38",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 67,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 6,
    "kind": "PYQ",
    "question": "If certain sum of money becomes 7 times in 20 years, then rate of simple interest is:",
    "options": [
      "28%",
      "25%",
      "30%",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 68,
    "topic": "Time and Work",
    "source": "2021",
    "number": 7,
    "kind": "PYQ",
    "question": "A and B can do a work in 15 days and 10 days respectively. After working together for 2 days B left. In how many days whole work will be completed.",
    "options": [
      "12",
      "10",
      "8",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 69,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 8,
    "kind": "PYQ",
    "question": "A fly started going at 10 pm from A to B at 45 kmph while a mosquito started going towards B at 60 kmph at 10:30 pm. Both meet at mid-point of A and B. What is the distance of meeting point from A?",
    "options": [
      "180 km",
      "90 km",
      "80 km",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 261,
    "topic": "Time and Work",
    "source": "2021",
    "number": 9,
    "kind": "PYQ",
    "question": "If A takes twice more time than B and thrice more than C and they complete work in three days together then find the taken by C to complete the work alone.",
    "options": [
      "4 days",
      "6 days",
      "9 days",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 70,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 10,
    "kind": "PYQ",
    "question": "Jai traveling from Delhi to Ladakh and its distance is 375 Kms. He beats Riya (She is also traveling to Ladakh) by 50 kmsor 10 hours. How much time Jaitaketoreach Ladakh?",
    "options": [
      "75 hr",
      "80 hr",
      "60 hr",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 71,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 11,
    "kind": "PYQ",
    "question": "Some amount of money becomes 1331 in 3 years at rate of 10%, find the principal amount.",
    "options": [
      "1000",
      "1200",
      "900",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 72,
    "topic": "Profit, Loss and Discount",
    "source": "2021",
    "number": 12,
    "kind": "PYQ",
    "question": "A man purchased an article at Rs. 12345, he sold it at 7% loss. Next time he sold the same article and get overall 12% gain. Find the price at which he sold the article second time.",
    "options": [
      "15712",
      "17612",
      "16172",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 73,
    "topic": "Percentage",
    "source": "2021",
    "number": 13,
    "kind": "PYQ",
    "question": "60% of the total students are girls.85% of boys get scholarship and 92.5% girls get scholarship. Number of students who don’t get scholarship are 525. Find half of the total students who get the scholarship.",
    "options": [
      "2250",
      "1860",
      "2500",
      "2850"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 74,
    "topic": "Average",
    "source": "2021",
    "number": 14,
    "kind": "PYQ",
    "question": "Average weight of a, b and c is 40, average weight of a & b is 45 and average weight of b and c is 35 then find weight of b.",
    "options": [
      "90 kg",
      "40 kg",
      "70 kg",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 75,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2021",
    "number": 15,
    "kind": "PYQ",
    "question": "If X and Y are two fractions and X is thrice of Y and multiplication of X and Y is 25/12, then Y is:",
    "options": [
      "5/6",
      "6/5",
      "5/8",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 76,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 16,
    "kind": "PYQ",
    "question": "A person deposits Rs. 2400, for 11 years and bank rate was 5% for 3 years 6% for 4 years, 6.5% for rest years find total SI.",
    "options": [
      "` 1650",
      "` 1600",
      "` 1560",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 77,
    "topic": "Profit, Loss and Discount",
    "source": "2021",
    "number": 17,
    "kind": "PYQ",
    "question": "A shopkeeper gets a loss of 28(4/7)% on CP, find percentage loss on SP.",
    "options": [
      "30%",
      "200% 3",
      "40%",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 1
  },
  {
    "id": 78,
    "topic": "Time and Work",
    "source": "2021",
    "number": 18,
    "kind": "PYQ",
    "question": "If A, Band Ccandoaworkin 20,30 and 60 days respectively then when will a complete the work if he is supported by b and c on every third day.",
    "options": [
      "15 days",
      "18 days",
      "21 days",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 10570,
    "topic": "Other sections",
    "source": "2021",
    "number": 19,
    "kind": "PYQ",
    "question": "Fromamongstthefigures (a),(b),(c)and (d)select the figure which satisfies the same conditions of placement of the dots as in question figure Problem Figure Answer Figure",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10571,
    "topic": "Other sections",
    "source": "2021",
    "number": 20,
    "kind": "PYQ",
    "question": "Fromamongstthefigures (a),(b),(c)and (d)select the figure which satisfies the same conditions of placement of the dots as in question figure Problem Figure Answer Figure",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10572,
    "topic": "Other sections",
    "source": "2021",
    "number": 21,
    "kind": "PYQ",
    "question": "Optimist : Cheerful :: Pessimist : ?",
    "options": [
      "Gloomy",
      "Mean",
      "Petty",
      "Helpful"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10573,
    "topic": "Other sections",
    "source": "2021",
    "number": 22,
    "kind": "PYQ",
    "question": "Red Blood Cells : Erythrocytes :: White Blood Cells : ?",
    "options": [
      "Thrombocytes",
      "Lymphocytes",
      "Monocytes",
      "Leucocytes"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10574,
    "topic": "Other sections",
    "source": "2021",
    "number": 23,
    "kind": "PYQ",
    "question": "Eye : Ophthalmologist :: Music : ?",
    "options": [
      "Player",
      "Conductor",
      "Pianist",
      "Composer"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10575,
    "topic": "Other sections",
    "source": "2021",
    "number": 24,
    "kind": "PYQ",
    "question": "MUSCLE : SUMLEC :: OUT-PUT : _____",
    "options": [
      "TOUTUP",
      "UTOPUT",
      "PUTOUT",
      "TUOUTP"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10576,
    "topic": "Other sections",
    "source": "2021",
    "number": 25,
    "kind": "PYQ",
    "question": "Cricket : Bat :: Hockey : ?",
    "options": [
      "Field",
      "Stick",
      "Player",
      "Ball"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10577,
    "topic": "Other sections",
    "source": "2021",
    "number": 26,
    "kind": "PYQ",
    "question": "In each of the following questions, four words have been given, out of which three are alike in some manner and the fourth one is different. Choose out the odd one.",
    "options": [
      "Beautician : Parlour",
      "Chemist : Medicine",
      "Lawyer: Court",
      "Engineer : Site"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10578,
    "topic": "Other sections",
    "source": "2021",
    "number": 27,
    "kind": "PYQ",
    "question": "In each of the following questions, four words have been given, out of which three are alike in some manner and the fourth one is different. Choose out the odd one.",
    "options": [
      "Fish : Piciculture",
      "Birds : Horticulture",
      "Bees :Apiculture",
      "silkworm : Sericulture"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10579,
    "topic": "Other sections",
    "source": "2021",
    "number": 28,
    "kind": "PYQ",
    "question": "(a) Medium (b) Average (c) Mediocre (d) Terrible DIRECTIONS: (Qs. 29-30): four figures",
    "options": [
      ",",
      ",",
      ",",
      "have been given in each question. Of these four figures three figures are similar in some way and one figure is different. Select the figure which is different."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10580,
    "topic": "Other sections",
    "source": "2021",
    "number": 29,
    "kind": "PYQ",
    "question": "Three of the four figures are similar in some way and one is different. Select the odd figure.",
    "figure": "/question-figures/afcat-2021-q29.png",
    "options": [
      "A",
      "Z",
      "I",
      "V"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10581,
    "topic": "Other sections",
    "source": "2021",
    "number": 30,
    "kind": "PYQ",
    "question": "Three of the four figures are similar in some way and one is different. Select the odd figure.",
    "figure": "/question-figures/afcat-2021-q30.png",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10582,
    "topic": "Other sections",
    "source": "2021",
    "number": 31,
    "kind": "PYQ",
    "question": "Question Figure: ? Answer Figures: (a) (b) (c) (d) Solved Paper 2021\b 2021-3 32. Question Figure: Answer Figures: (a) (b) (c) (d) 33. Question Figure: ? X Answer Figures: (a) (b) (c) (d) 34. Question Figure: X Answer Figures: (a) (b) (c) (d) 35. Question Figure: ? X Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10583,
    "topic": "Other sections",
    "source": "2021",
    "number": 32,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10584,
    "topic": "Other sections",
    "source": "2021",
    "number": 33,
    "kind": "PYQ",
    "question": "Question Figure: ? X Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10585,
    "topic": "Other sections",
    "source": "2021",
    "number": 34,
    "kind": "PYQ",
    "question": "Question Figure: X Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10586,
    "topic": "Other sections",
    "source": "2021",
    "number": 35,
    "kind": "PYQ",
    "question": "Question Figure: ? X Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10587,
    "topic": "Other sections",
    "source": "2021",
    "number": 36,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures: (X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10588,
    "topic": "Other sections",
    "source": "2021",
    "number": 37,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures: (X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10589,
    "topic": "Other sections",
    "source": "2021",
    "number": 38,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures: (X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10590,
    "topic": "Other sections",
    "source": "2021",
    "number": 39,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures: (a) (b) (c) (d)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10591,
    "topic": "Other sections",
    "source": "2021",
    "number": 40,
    "kind": "PYQ",
    "question": "Question Figure: Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10592,
    "topic": "Other sections",
    "source": "2021",
    "number": 41,
    "kind": "PYQ",
    "question": "Find out the figure which best represents the relationship among Garden, Rose and Jasmine. (a) (b) (c) (d) 2021-4 Solved Paper 2021 42. Which of the following diagrams indicates the best relation among Gold, Metal and Zinc ? (a) (b) (c) (d) 43. Whichofthefollowingvenndiagramsshowstherelationship among women, widows and teachers? (a) (b) (c) (d) 44. Which one of the following diagrams best depicts the relationship among Pigeons, Birds and Dogs. (a) (b) (c) (d) 45. 2, 4, 2, : 4, 16, 4 :: 1, 1, 1 : ?",
    "options": [
      "2, 4, 2",
      "1, 1, 1",
      "2, 2, 2",
      "2, 13, 2"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10593,
    "topic": "Other sections",
    "source": "2021",
    "number": 42,
    "kind": "PYQ",
    "question": "Which of the following diagrams indicates the best relation among Gold, Metal and Zinc ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10594,
    "topic": "Other sections",
    "source": "2021",
    "number": 43,
    "kind": "PYQ",
    "question": "Whichofthefollowingvenndiagramsshowstherelationship among women, widows and teachers?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10595,
    "topic": "Other sections",
    "source": "2021",
    "number": 44,
    "kind": "PYQ",
    "question": "Which one of the following diagrams best depicts the relationship among Pigeons, Birds and Dogs.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10596,
    "topic": "Other sections",
    "source": "2021",
    "number": 45,
    "kind": "PYQ",
    "question": "2, 4, 2, : 4, 16, 4 :: 1, 1, 1 : ?",
    "options": [
      "2, 4, 2",
      "1, 1, 1",
      "2, 2, 2",
      "2, 13, 2"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10597,
    "topic": "Other sections",
    "source": "2021",
    "number": 46,
    "kind": "PYQ",
    "question": "Problem Figures : X S T T X S S T X ? X T S Answer Figures: X S T T X S S T X X T S S X T",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10598,
    "topic": "Other sections",
    "source": "2021",
    "number": 47,
    "kind": "PYQ",
    "question": "Problem Figures : = 5 3 Z U 3 Z = ? = U 6 U 6 Answer Figures: 3 Z = U 3 6 Z U = = Z 6 Z = U 6 6 U",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10599,
    "topic": "Other sections",
    "source": "2021",
    "number": 48,
    "kind": "PYQ",
    "question": "Problem Figures : ? Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10600,
    "topic": "Other sections",
    "source": "2021",
    "number": 49,
    "kind": "PYQ",
    "question": "Problem Figures : T T T S S T ? Answer Figures: T T T T T S",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10601,
    "topic": "Other sections",
    "source": "2021",
    "number": 50,
    "kind": "PYQ",
    "question": "Problem Figures : T T T T B B B B ? Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10602,
    "topic": "Other sections",
    "source": "2021",
    "number": 51,
    "kind": "PYQ",
    "question": "What does the term ‘urbanization’ refers to as given in the passage?",
    "options": [
      "Greenery destruction in the city",
      "Concrete structures on a huge scale",
      "Big shift from rural life to urban life",
      "Migration of people to cities"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10603,
    "topic": "Other sections",
    "source": "2021",
    "number": 52,
    "kind": "PYQ",
    "question": "What the phrase “absentee house sparrow” means as given in the passage?",
    "options": [
      "The sparrow making infrequent visits",
      "The sparrow that forgot its habitat",
      "The sparrow that went away from the urban areas",
      "The sparrow that is extinct"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10604,
    "topic": "Other sections",
    "source": "2021",
    "number": 53,
    "kind": "PYQ",
    "question": "In the following passage, there are blanks, each of which has been numbered. These numbers are printed below the passage and against each, five words are suggested, one of which fits the blank appropriately. The Sericulture Farmers’ Welfare Association of Ramanaga- ram has ___ (53) an indefinite fast unto death in front of the Ramanagaram cocoon market situated on Bengaluru-Mysuru highway from July 15 if the government does not take note of their ___ (54) and come to their aid by announcing a minimum support price. The average price of cocoons, which used to be __ (55) `480 to `500 for every kg of cross-breed variety and `600 to `700 for a kg of the ___ (56) quality bivoltine during January and February this year, saw a free fall ever since the COVID-19 scare ___ (57) the silk market in March this year, bringing the prices to a new low.",
    "options": [
      "Concerned",
      "Planned",
      "Intentional",
      "Practiced"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10605,
    "topic": "Other sections",
    "source": "2021",
    "number": 54,
    "kind": "PYQ",
    "question": "In the following passage, there are blanks, each of which has been numbered. These numbers are printed below the passage and against each, five words are suggested, one of which fits the blank appropriately. The Sericulture Farmers’ Welfare Association of Ramanaga- ram has ___ (53) an indefinite fast unto death in front of the Ramanagaram cocoon market situated on Bengaluru-Mysuru highway from July 15 if the government does not take note of their ___ (54) and come to their aid by announcing a minimum support price. The average price of cocoons, which used to be __ (55) `480 to `500 for every kg of cross-breed variety and `600 to `700 for a kg of the ___ (56) quality bivoltine during January and February this year, saw a free fall ever since the COVID-19 scare ___ (57) the silk market in March this year, bringing the prices to a new low.",
    "options": [
      "Approach",
      "Establish",
      "Conduct",
      "Predicament"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10606,
    "topic": "Other sections",
    "source": "2021",
    "number": 55,
    "kind": "PYQ",
    "question": "In the following passage, there are blanks, each of which has been numbered. These numbers are printed below the passage and against each, five words are suggested, one of which fits the blank appropriately. The Sericulture Farmers’ Welfare Association of Ramanaga- ram has ___ (53) an indefinite fast unto death in front of the Ramanagaram cocoon market situated on Bengaluru-Mysuru highway from July 15 if the government does not take note of their ___ (54) and come to their aid by announcing a minimum support price. The average price of cocoons, which used to be __ (55) `480 to `500 for every kg of cross-breed variety and `600 to `700 for a kg of the ___ (56) quality bivoltine during January and February this year, saw a free fall ever since the COVID-19 scare ___ (57) the silk market in March this year, bringing the prices to a new low.",
    "options": [
      "Around",
      "Engage",
      "Obtain",
      "Scarce"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10607,
    "topic": "Other sections",
    "source": "2021",
    "number": 56,
    "kind": "PYQ",
    "question": "In the following passage, there are blanks, each of which has been numbered. These numbers are printed below the passage and against each, five words are suggested, one of which fits the blank appropriately. The Sericulture Farmers’ Welfare Association of Ramanaga- ram has ___ (53) an indefinite fast unto death in front of the Ramanagaram cocoon market situated on Bengaluru-Mysuru highway from July 15 if the government does not take note of their ___ (54) and come to their aid by announcing a minimum support price. The average price of cocoons, which used to be __ (55) `480 to `500 for every kg of cross-breed variety and `600 to `700 for a kg of the ___ (56) quality bivoltine during January and February this year, saw a free fall ever since the COVID-19 scare ___ (57) the silk market in March this year, bringing the prices to a new low.",
    "options": [
      "Straight",
      "Apparent",
      "Property",
      "Superior"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10608,
    "topic": "Other sections",
    "source": "2021",
    "number": 57,
    "kind": "PYQ",
    "question": "In the following passage, there are blanks, each of which has been numbered. These numbers are printed below the passage and against each, five words are suggested, one of which fits the blank appropriately. The Sericulture Farmers’ Welfare Association of Ramanaga- ram has ___ (53) an indefinite fast unto death in front of the Ramanagaram cocoon market situated on Bengaluru-Mysuru highway from July 15 if the government does not take note of their ___ (54) and come to their aid by announcing a minimum support price. The average price of cocoons, which used to be __ (55) `480 to `500 for every kg of cross-breed variety and `600 to `700 for a kg of the ___ (56) quality bivoltine during January and February this year, saw a free fall ever since the COVID-19 scare ___ (57) the silk market in March this year, bringing the prices to a new low.",
    "options": [
      "Vain",
      "Coast",
      "Level",
      "Hit"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10609,
    "topic": "Other sections",
    "source": "2021",
    "number": 58,
    "kind": "PYQ",
    "question": "Culpable",
    "options": [
      "Faultless",
      "Blameless",
      "Accountable",
      "Innocent"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10610,
    "topic": "Other sections",
    "source": "2021",
    "number": 59,
    "kind": "PYQ",
    "question": "Allay",
    "options": [
      "Aggravate",
      "Assuage",
      "Amplify",
      "Intensify"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10611,
    "topic": "Other sections",
    "source": "2021",
    "number": 60,
    "kind": "PYQ",
    "question": "Flurry",
    "options": [
      "Swirl",
      "Bolt",
      "Contrary",
      "Docile"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10612,
    "topic": "Other sections",
    "source": "2021",
    "number": 61,
    "kind": "PYQ",
    "question": "Mount",
    "options": [
      "Ascend",
      "Descend",
      "Prepare",
      "Fixture"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10613,
    "topic": "Other sections",
    "source": "2021",
    "number": 62,
    "kind": "PYQ",
    "question": "Replete",
    "options": [
      "Crammed",
      "Satiated",
      "Well-fed",
      "Empty"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10614,
    "topic": "Other sections",
    "source": "2021",
    "number": 63,
    "kind": "PYQ",
    "question": "Anticipate",
    "options": [
      "Compel",
      "Distrust",
      "Approve",
      "Aggravate"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10615,
    "topic": "Other sections",
    "source": "2021",
    "number": 64,
    "kind": "PYQ",
    "question": "Bury the hatchet",
    "options": [
      "Be good friends with",
      "Make peace with someone",
      "Leaving someone struggling",
      "Let go of someone"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10616,
    "topic": "Other sections",
    "source": "2021",
    "number": 65,
    "kind": "PYQ",
    "question": "To turn over the new leaf",
    "options": [
      "Making a fresh conduct",
      "Changing way of speaking",
      "Altering one’s method",
      "Changing one’s behavior positively"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10617,
    "topic": "Other sections",
    "source": "2021",
    "number": 66,
    "kind": "PYQ",
    "question": "Not have the ghost of a chance",
    "options": [
      "Not having even small amount of fear",
      "Not having any hope",
      "Not having a slightest chance",
      "Having difficulty in feeling"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10618,
    "topic": "Other sections",
    "source": "2021",
    "number": 67,
    "kind": "PYQ",
    "question": "E-commerce automotive service marketplace",
    "options": [
      "/for the automotive service industry,",
      "/has set the industry benchmarking with",
      "/the launch of a new iOS mobile app.",
      "/"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10619,
    "topic": "Other sections",
    "source": "2021",
    "number": 68,
    "kind": "PYQ",
    "question": "India has taking care of",
    "options": [
      "/the needs of the world",
      "/along with its domestic struggle",
      "/during the coronavirus pandemic.",
      "/"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10620,
    "topic": "Other sections",
    "source": "2021",
    "number": 69,
    "kind": "PYQ",
    "question": "Medical technology is a",
    "options": [
      "/constantly flow of",
      "/ innovations, resulting from high-level",
      "/research and development within the industry",
      "/"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10621,
    "topic": "Other sections",
    "source": "2021",
    "number": 70,
    "kind": "PYQ",
    "question": "ITC chairman said that plans to creating (a)/‘alternate structures’for the hotel business (b)/will be reviewed along with the impact of (c)/the pandemic on the hospitality sector. (d)/ 2021-6 Solved Paper 2021 71. Our reduced COVID-19 mortality (a)/rating indicates that patients (b)/are getting treatment in time, due (c)/ to which they are recovering fast. (d)/ 72. Witnessed the sustained growth, I feel (a)/confident this represents a massive opportunity (b)/ for our combined companies to (c)/strengthen our foothold in the market. (d)/ 73. Winter brings changes in humidity",
    "options": [
      "/and temperature that create",
      "/perfect conditions for causes",
      "/dry skin, also known as xerosis.",
      "/"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10622,
    "topic": "Other sections",
    "source": "2021",
    "number": 71,
    "kind": "PYQ",
    "question": "Our reduced COVID-19 mortality",
    "options": [
      "/rating indicates that patients",
      "/are getting treatment in time, due",
      "/ to which they are recovering fast.",
      "/"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10623,
    "topic": "Other sections",
    "source": "2021",
    "number": 72,
    "kind": "PYQ",
    "question": "Witnessed the sustained growth, I feel",
    "options": [
      "/confident this represents a massive opportunity",
      "/ for our combined companies to",
      "/strengthen our foothold in the market.",
      "/"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10624,
    "topic": "Other sections",
    "source": "2021",
    "number": 73,
    "kind": "PYQ",
    "question": "Winter brings changes in humidity",
    "options": [
      "/and temperature that create",
      "/perfect conditions for causes",
      "/dry skin, also known as xerosis.",
      "/"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10625,
    "topic": "Other sections",
    "source": "2021",
    "number": 74,
    "kind": "PYQ",
    "question": "A starry ____________ of bright lights flew out, accompanied by a score of rockets.",
    "options": [
      "Await",
      "Expect",
      "Refuge",
      "Cascade"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10626,
    "topic": "Other sections",
    "source": "2021",
    "number": 75,
    "kind": "PYQ",
    "question": "People could not _____________ the true risk of their investments because financial conglomerates were distorting market signals.",
    "options": [
      "Evaluate",
      "Decrease",
      "Conformable",
      "Diminish GENERALAWARENESS"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10627,
    "topic": "Other sections",
    "source": "2021",
    "number": 76,
    "kind": "PYQ",
    "question": "Sphygmomanometer is used to measure:",
    "options": [
      "Blood Pressure",
      "Glucose Level",
      "Heart Beat",
      "Pulse rate"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10628,
    "topic": "Other sections",
    "source": "2021",
    "number": 77,
    "kind": "PYQ",
    "question": "The Equator does not pass through which of the following continent?",
    "options": [
      "NorthAmerica",
      "SouthAmerica",
      "Asia",
      "Africa"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10629,
    "topic": "Other sections",
    "source": "2021",
    "number": 78,
    "kind": "PYQ",
    "question": "Who is known as Father of German Unity?",
    "options": [
      "Friedrich Ludwig Jahn",
      "Helmut Kohl",
      "Luther",
      "Max von Stephanitz"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10630,
    "topic": "Other sections",
    "source": "2021",
    "number": 79,
    "kind": "PYQ",
    "question": "Which of the following is the Lightest Gas?",
    "options": [
      "Nitrogen",
      "Fluorine",
      "Methane",
      "Helium"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10631,
    "topic": "Other sections",
    "source": "2021",
    "number": 80,
    "kind": "PYQ",
    "question": "Where did the First SAARC Summit organise?",
    "options": [
      "Colombo, Srilanka",
      "Kathmandu, Nepal",
      "Dhaka, Bangladesh",
      "Islamabad, Pakistan"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10632,
    "topic": "Other sections",
    "source": "2021",
    "number": 81,
    "kind": "PYQ",
    "question": "Who is known as the Napoleon of India?",
    "options": [
      "Ashoka the Great",
      "Samudragupta",
      "Alauddinkhilji",
      "Akbar"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10633,
    "topic": "Other sections",
    "source": "2021",
    "number": 82,
    "kind": "PYQ",
    "question": "Where is the Headquarter of United Nations Headquarter?",
    "options": [
      "Geneva, Switzerland",
      "Paris, France",
      "Washington, D.C., United States",
      "New York (USA)"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10634,
    "topic": "Other sections",
    "source": "2021",
    "number": 83,
    "kind": "PYQ",
    "question": "Who authored the book Das capital?",
    "options": [
      "Karl Marx",
      "Vladimir Lenin",
      "Fidel-Castro",
      "Joseph-Stalin"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10635,
    "topic": "Other sections",
    "source": "2021",
    "number": 84,
    "kind": "PYQ",
    "question": "Who wrote the book ‘Kitab ul hind’?",
    "options": [
      "Al Biruni",
      "Zeyauddin Barni",
      "Minhajushiraj",
      "Amir Khusroo"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10636,
    "topic": "Other sections",
    "source": "2021",
    "number": 85,
    "kind": "PYQ",
    "question": "Who is known as Punjab Kesari?",
    "options": [
      "Bhagat Singh",
      "Lala Lajpat Rai",
      "Udham Singh",
      "Sukhdev Thapar."
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10637,
    "topic": "Other sections",
    "source": "2021",
    "number": 86,
    "kind": "PYQ",
    "question": "Gondwana hill is located in which of the following state?",
    "options": [
      "Madhya Pradesh",
      "Karnataka",
      "Tamil Nadu",
      "Kerala"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10638,
    "topic": "Other sections",
    "source": "2021",
    "number": 87,
    "kind": "PYQ",
    "question": "The term Bully is related to which of the following sports?",
    "options": [
      "Football",
      "Cricket",
      "Basketball",
      "Field Hockey"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10639,
    "topic": "Other sections",
    "source": "2021",
    "number": 88,
    "kind": "PYQ",
    "question": "Chris Evert is associated with which of the following sport?",
    "options": [
      "Tennis",
      "Shooting",
      "Chess",
      "Volleyball"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10640,
    "topic": "Other sections",
    "source": "2021",
    "number": 89,
    "kind": "PYQ",
    "question": "The occurrence of Aurora Borealis happens in which sphere?",
    "options": [
      "Stratosphere",
      "Ionosphere",
      "Lithosphere",
      "Atmosphere"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10641,
    "topic": "Other sections",
    "source": "2021",
    "number": 90,
    "kind": "PYQ",
    "question": "Where is the capital of Vietnam)",
    "options": [
      "Phnom Penh",
      "Vientiane",
      "Hanoi",
      "Bangkok"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10642,
    "topic": "Other sections",
    "source": "2021",
    "number": 91,
    "kind": "PYQ",
    "question": "Who was the first person to hit 6 sixes in an over in a One Day International match? (a) Yuvaraj Singh (b) M. S. Dhoni (c) Herschelle Gibbs (d) Babar Azam Solved Paper 2021\b 2021-7 92. Where did the first Asian African games held? (a) Hyderabad, India (b) Algiers, Algeria (c) Delhi, India (d) Jakarta, Indonesia 93. Where was the first oil well dug in India? (a) Digboi, Assam (b) Jamnaga. Gujarat (c) Barauni, Bihar (d) Kochi, Kerala 94. The instrument hydrometer is used to determine: (a) Specific gravity (b) Atmospheric Pressure (c) Depth of the Ocean (d) Quantity of rain 95. The book ‘ The God of Small Things’is written by: (a) Arundhiti Roy (b) Sobha De (c) Sekhar Kapoor (d) Shashi Tharoor 96. Chidananda Murthy, who passed away recently was a veteran scholar in which language? (a) Tamil (b) Telugu (c) Kannada (d) Malayalam 97. Which Indian entrepreneur was recently honoured with the Australia’s highest civilian honour,‘Order of Australia’? (a) Azim Premji (b) Kiran Mazumdar-Shaw (c) An and Mahindra (d) Uday Kotak 98. which Indian Airline recently appointed Vinay Dube as the new Chief executive officer? (a) Indi Go (b) Air India (c) Alliance Air (d) Go Air 99. Which is the only Indian company to feature in the Fortune’s ‘Top-20 Big Companies to Work For’list in 2020? (a) Wipro (b) Mahindra (c) Tata Consultancy Services (d) Infosys 100. Who won the ‘Business reformer of the year award’ at the Economic Times Awards for Corporate Excellence?",
    "options": [
      "Vimal Jalan",
      "Manmohan Singh",
      "Urjit Patel",
      "Shaktikanta Das"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10643,
    "topic": "Other sections",
    "source": "2021",
    "number": 92,
    "kind": "PYQ",
    "question": "Where did the first Asian African games held?",
    "options": [
      "Hyderabad, India",
      "Algiers,Algeria",
      "Delhi, India",
      "Jakarta, Indonesia"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10644,
    "topic": "Other sections",
    "source": "2021",
    "number": 93,
    "kind": "PYQ",
    "question": "Where was the first oil well dug in India?",
    "options": [
      "Digboi,Assam",
      "Jamnaga. Gujarat",
      "Barauni, Bihar",
      "Kochi, Kerala"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10645,
    "topic": "Other sections",
    "source": "2021",
    "number": 94,
    "kind": "PYQ",
    "question": "The instrument hydrometer is used to determine:",
    "options": [
      "Specific gravity",
      "Atmospheric Pressure",
      "Depth of the Ocean",
      "Quantity of rain"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10646,
    "topic": "Other sections",
    "source": "2021",
    "number": 95,
    "kind": "PYQ",
    "question": "The book ‘ The God of Small Things’is written by:",
    "options": [
      "Arundhiti Roy",
      "Sobha De",
      "Sekhar Kapoor",
      "Shashi Tharoor"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10647,
    "topic": "Other sections",
    "source": "2021",
    "number": 96,
    "kind": "PYQ",
    "question": "Chidananda Murthy, who passed away recently was a veteran scholar in which language?",
    "options": [
      "Tamil",
      "Telugu",
      "Kannada",
      "Malayalam"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10648,
    "topic": "Other sections",
    "source": "2021",
    "number": 97,
    "kind": "PYQ",
    "question": "Which Indian entrepreneur was recently honoured with the Australia’s highest civilian honour,‘Order of Australia’?",
    "options": [
      "Azim Premji",
      "Kiran Mazumdar-Shaw",
      "Anand Mahindra",
      "Uday Kotak"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10649,
    "topic": "Other sections",
    "source": "2021",
    "number": 98,
    "kind": "PYQ",
    "question": "which Indian Airline recently appointed Vinay Dube as the new Chief executive officer?",
    "options": [
      "IndiGo",
      "Air India",
      "AllianceAir",
      "GoAir"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10650,
    "topic": "Other sections",
    "source": "2021",
    "number": 99,
    "kind": "PYQ",
    "question": "Which is the only Indian company to feature in the Fortune’s ‘Top-20 Big Companies to Work For’list in 2020?",
    "options": [
      "Wipro",
      "Mahindra",
      "Tata Consultancy Services",
      "Infosys"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10651,
    "topic": "Other sections",
    "source": "2021",
    "number": 100,
    "kind": "PYQ",
    "question": "Who won the ‘Business reformer of the year award’ at the Economic Times Awards for Corporate Excellence?",
    "options": [
      "Vimal Jalan",
      "Manmohan Singh",
      "Urjit Patel",
      "Shaktikanta Das"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  }
];
const questionSet9: AfcatQuestion[] = [
  {
    "id": 10652,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 1,
    "kind": "PYQ",
    "question": "“The Indian Civil Service gradually developed into one of the most powerful civil services; ________ though these qualities obviously served British, and not Indian interests.” P: independence, integrity, and hard work Q: \u0007 and often participated in the making of policy, R: and developed a certain tradition of S: its members exercised vast power",
    "options": [
      "SQRP",
      "QPRS",
      "RSQP",
      "PRSQ"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10653,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 2,
    "kind": "PYQ",
    "question": "“The decomposers ________ into the soil, air, and water.” P : help in decomposing the Q: and hence help to clean the environment R : dead bodies of plants and animals S : and put back various useful elements",
    "options": [
      "SPRQ",
      "PRQS",
      "QSPR",
      "PQRS"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10654,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 3,
    "kind": "PYQ",
    "question": "“Thick glass may ________ glass requires personal attention.” P : of the home bottle-cutters Q : which are available R : in many large stores, but any fine S: be cut with one",
    "options": [
      "SPQR",
      "RPSQ",
      "PQSR",
      "QSPR Directions (Q. No. 4-6): Read the passage given below and then answer the questions given below the passage. “.....X....., farmers have used a variety of methods to protect their crops from pests and diseases. They have put herb-based poisons on crops, handpicked insects off plants, bred strong varieties of crops, and rotated crops to .....Y..... insects. Now, almost all farmers, especially in developed countries, .....Z..... on chemicals to control pests.”"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10655,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 4,
    "kind": "PYQ",
    "question": "Select the most appropriate word from the options against X,",
    "options": [
      "Occasionally",
      "Mainly",
      "Traditionally",
      "Fanatically"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10656,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 5,
    "kind": "PYQ",
    "question": "Select the most appropriate word from the options against Y.",
    "options": [
      "control",
      "bred",
      "heed",
      "maintain"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10657,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 6,
    "kind": "PYQ",
    "question": "Select the most appropriate word from the options against Z.",
    "options": [
      "based",
      "rely",
      "perceive",
      "lay Directions (Q. No. 7-9): Fill in the blank with the most appropriate word from the given options."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10658,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 7,
    "kind": "PYQ",
    "question": "“The diner complained that his meal was too ________ to consume.”",
    "options": [
      "wobble",
      "pure",
      "brackish",
      "delicious"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10659,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 8,
    "kind": "PYQ",
    "question": "“He returned to the castle, stopping at the sound of ________ from the direction of the forest.”",
    "options": [
      "calm",
      "commotion",
      "peace",
      "quiet"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10660,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 9,
    "kind": "PYQ",
    "question": "“Alcohol dead diction centers try to______ behavioral changes in the lifestyle of addicts by keeping them busy in various activities.”",
    "options": [
      "bring about",
      "bring in",
      "bring out",
      "bring off Directions (Q. No. 10-11): Choose the word which is opposite in meaning to the given word."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10661,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 10,
    "kind": "PYQ",
    "question": "“Colossal”",
    "options": [
      "Giant",
      "Dark",
      "Small",
      "Opaque"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10662,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 11,
    "kind": "PYQ",
    "question": "“Intrinsic”",
    "options": [
      "Benefit",
      "Acquired",
      "Extravagant",
      "Intensive"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10663,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 12,
    "kind": "PYQ",
    "question": "Choose the word which best expresses the meaning of the given word. “Proponent”",
    "options": [
      "Supporter",
      "Opponent",
      "Passive",
      "Bestow"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10664,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 13,
    "kind": "PYQ",
    "question": "Choose the meaning of the given idiom. “Haul over the coals”",
    "options": [
      "To scold",
      "To barter",
      "To pretend",
      "To prevail"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10665,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 14,
    "kind": "PYQ",
    "question": "Choose the most appropriate word explaining the sentence or the phrase. “A divine force that some people believe controls our lives and in a way protects us is called ________”",
    "options": [
      "Providence",
      "Universal",
      "Spiritual",
      "Metaphysics"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10666,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 15,
    "kind": "PYQ",
    "question": "Choose the meaning of the given idiom. “Take time by the forelock”",
    "options": [
      "To take revenge",
      "To take for granted",
      "To be late",
      "To seize an opportunity"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10667,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 16,
    "kind": "PYQ",
    "question": "Fill in the blank with the most appropriate word from the given options. “You must ________ to the rules followed by our company.”",
    "options": [
      "obey",
      "adhere",
      "ought",
      "pursue"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10668,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 17,
    "kind": "PYQ",
    "question": "Choose the phrase that can be filled in the blank to make the sentence most meaningful and correct. “An honest person lives by ________?”",
    "options": [
      "The sweat of one’s brows",
      "Asight for sore eyes",
      "Long arm of the law",
      "Foot in the mouth"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10669,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 18,
    "kind": "PYQ",
    "question": "Fill in the blank with the most appropriate word from the given options. “A light breeze ________ the forest fire and made it more dangerous.”",
    "options": [
      "give up",
      "riled up",
      "fanned",
      "enraged"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10670,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 19,
    "kind": "PYQ",
    "question": "Choose the word which best expresses the meaning of the given word. “Precarious”",
    "options": [
      "Uncertain",
      "Perfect",
      "Perpetual",
      "Certain"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10671,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 20,
    "kind": "PYQ",
    "question": "Select the antonym of “Engender” (a) Cause (b) Subdue (c) Conserve (d) Restrain 55 AFCAT Solved Paper-II 2022 21. Choose the word that expresses the meaning of the given word. “Rout” (a) Debate (b) Discussion (c) Defeat (d) Ending 22. Choose the pair of words that best expresses the relationship like the original pair. “Shame : Honor” (a) Hypocrisy : Deception (b) Daring : Courageous (c) Cautious : Hasty (d) Humility : Resignation 23. Choose the pair of words that best expresses the relationship like the original pair. “Exterminate : Eradicate” (a) Dismantle : Fabricate (b) Gentle : Ferocious (c) Example : Epitome (d) Truth : Fallacy 24. Choose the part of the sentence with an error. “If I am the principal (A) / of the school (B) / I would make co-curricular activities compulsory for each student (C)/No Error (D)” (a) A (b) B (c) C (d) D 25. Choose the part of the sentence with an error. “My senior asked me (A) / whether I was interested (B) / to joining the group for the skit. (C) / No Error (D)” (a) A (b) B (c) C (d) D 26. Choose the part of the sentence with an error. “The judge was (A) / referring to the two postmortemreports (B)/that was reviewed by a team of forensic experts. (C) / No Error (D)” (a) A (b) B (c) C (d) D Directions (Q. No. 27-29): Read the following passage carefully and answer the question given below it: Although interactions between humans and wild animals have been explored in the literature, the mechanism for how such experiences influence well being is an area needingfurtherexamination. Despiteidiographic differences between narratives, a common theme of Relationships and Connectedness between participants and nonhuman animals emerged. The expression of this indicates that human–dolphin experiences fulfill aspects of the human need for connection and relationships and that the experiences promote well being and environmental behaviors. This is contextualized within an ongoing nature relationship and the importance of a lifelong connection with wildlife, to ensure that humans see themselves as part of the natural world. The narratives reported here describe strong emotional connections, transmitted through both tangible and perceived contact with dolphins, which translate into positive senses of emotion and well-being. The connections described are powerful: perceptions of communion and mutual exchange become articulated through the rhetoric of friendship and kinship. Importantly, it appears that dolphin encounters are signifiers of wider relationships, both with nature and people. In this case, participants are reinforcing established habits of nature connectedness, habits reflecting a lifelong involvement with nonhuman animals. 27. Which word, mentiond in the passage, can replace the description“The art of speaking or writing effectively”? (a) Rhetoric (b) Reinforcing (c) Idiographic (d) Kinship 28. Connectionsarepowerfulbecause______. (a) Humans see themselves as part of the natural world. (b) A mechanism for how such experiences influence well being is an area. (c) Communion and mutual exchange become articulated through the rhetoric of friendship and kinship. (d) Of lifelong involvement with nonhuman animals started at an early stage. 29. The strong emotional connections are transmitted through ________. (a) Lifelong involvement with nonhuman animals. (b) The ongoing relationship with nature. (c) Both tangible and perceived contact with dolphins. (d) Narrativesofhuman-dolphin experiences. 30. Which one of the following is implied by “perceptions of communion and mutual exchange become articulated through rhetoric of friendship and kinship.”? (a) The relationship between dolphins and people is regarded as sharing and exchanging thoughts effectively through antipathy and agony. (b) The relationship between dolphins and people becomes communicative with the help of effective persuasion of trust and sympathy. (c) The relationship between dolphins and people is regarded as non-communicative and cannot be trustworthy. (d). The relationship between dolphins and people is regarded as sharing and exchanging perceptions will effectively be exchanged through hostility and trust. Numerical Ability 31. A milkman makes 20% profit by selling milk mixed with water at `8 per litre. If the cost price of pure milk is `10 per litre then the ratio of milk and water in the given mixture? (a) 2 : 1 (b) 2 : 3 (c) 3 : 4 (d) 4 : 5 32. The ratio of efficiencies of X and Y for doing a certain work is 5 : 9. Working together, they can complete a work in 15 days. X alone will complete 2 66 % 3 of the same work in? (a) 23 days (b) 27 days (c) 28 days (d) 35 days 33. Which of the following fractions can be written as a non-terminating decimal? (a) 11 250 (b) 21 28 (c) 7 18 (d) 15 75 34. What is the compound interest on a sum of `19500 invested for 2 1 5 at 10% p.a interest compound annually? (a) `2560 (b) `2300 (c) `2250 (d) `2808 35. Simplify 1 1 1 1 11 % of 9 % of 7 % of 6 % of 11088 9 11 7 4 (a) 1 11 4 (b) 0.5 (c) 3.2 (d) 7 36. Value of the expression 2 2 2.25 1.25 2.25 1.25 − − . (a) 4.7 (b) 5.6 (c) 4.2 (d) 3.5 37. A train 100 metre long, moving at a speed of 50 km per hour, crosses another train 120 metre long coming from the opposite direction in 6 seconds. What is the speed of the second train? (a) 82 kmph (b) 75 kmph (c) 79 kmph (d) 88 kmph 38. A train leaves Meerutat 5 a.m.and reaches Delhi at 9 a.m. Another train leaves Delhi at 7 a.m. and reaches Meerut at 10:30 a.m. At what time do the two trains cross each other?",
    "options": [
      "2 hour 48 min",
      "4 hour 58 min",
      "2 hour 56 min",
      "3 hour 15 min"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10672,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 21,
    "kind": "PYQ",
    "question": "Choose the word that expresses the meaning of the given word. “Rout”",
    "options": [
      "Debate",
      "Discussion",
      "Defeat",
      "Ending"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10673,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 22,
    "kind": "PYQ",
    "question": "Choose the pair of words that best expresses the relationship like the original pair. “Shame : Honor”",
    "options": [
      "Hypocrisy : Deception",
      "Daring : Courageous",
      "Cautious : Hasty",
      "Humility : Resignation"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10674,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 23,
    "kind": "PYQ",
    "question": "Choose the pair of words that best expresses the relationship like the original pair. “Exterminate : Eradicate”",
    "options": [
      "Dismantle : Fabricate",
      "Gentle : Ferocious",
      "Example : Epitome",
      "Truth : Fallacy"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10675,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 24,
    "kind": "PYQ",
    "question": "Choose the part of the sentence with an error. “If I am the principal (A) / of the school (B) / I would make co-curricular activities compulsory for each student (C)/No Error (D)”",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10676,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 25,
    "kind": "PYQ",
    "question": "Choose the part of the sentence with an error. “My senior asked me (A) / whether I was interested (B) / to joining the group for the skit. (C) / No Error (D)”",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10677,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 26,
    "kind": "PYQ",
    "question": "Choose the part of the sentence with an error. “The judge was (A) / referring to the two postmortemreports (B)/that was reviewed by a team of forensic experts. (C) / No Error (D)”",
    "options": [
      "A",
      "B",
      "C",
      "D Directions (Q. No. 27-29): Read the following passage carefully and answer the question given below it: Although interactions between humans and wild animals have been explored in the literature, the mechanism for how such experiences influence wellbeing is an area needingfurtherexamination.Despiteidiographic differences between narratives, a common theme of Relationships and Connectedness between participants and nonhuman animals emerged. The expression of this indicates that human–dolphin experiences fulfill aspects of thehumanneedforconnectionandrelationships and that the experiences promote wellbeing and environmental behaviors. This is contextualized within an ongoing nature relationship and the importanceofalifelongconnectionwithwildlife, to ensure that humans see themselves as part of the natural world. The narratives reported here describe strong emotional connections, transmitted through both tangible and perceived contact with dolphins, which translate into positive senses of emotion and well-being. The connections described arepowerful:perceptions of communion and mutual exchange become articulated through the rhetoric of friendship and kinship. Importantly, it appears that dolphin encounters are signifiers of wider relationships, both with nature and people. In this case, participants are reinforcing established habits of natureconnectedness,habitsreflectingalifelong involvement with nonhuman animals."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10678,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 27,
    "kind": "PYQ",
    "question": "Which word, mentiond in the passage, can replace the description“The art of speaking or writing effectively”?",
    "options": [
      "Rhetoric",
      "Reinforcing",
      "Idiographic",
      "Kinship"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10679,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 28,
    "kind": "PYQ",
    "question": "Connectionsarepowerfulbecause______.",
    "options": [
      "Humans see themselves as part of the natural world.",
      "Amechanismforhowsuchexperiences influence wellbeing is an area.",
      "Communion and mutual exchange becomearticulatedthroughtherhetoric of friendship and kinship.",
      "Oflifelonginvolvementwithnonhuman animals started at an early stage."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10680,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 29,
    "kind": "PYQ",
    "question": "The strong emotional connections are transmitted through ________.",
    "options": [
      "Lifelong involvement with nonhuman animals.",
      "The ongoing relationship with nature.",
      "Both tangible and perceived contact with dolphins.",
      "Narrativesofhuman-dolphinexperiences."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10681,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 30,
    "kind": "PYQ",
    "question": "Which one of the following is implied by “perceptions of communion and mutual exchange become articulated through rhetoric of friendship and kinship.”?",
    "options": [
      "The relationship between dolphins and people is regarded as sharing and exchanging thoughts effectively through antipathy and agony.",
      "Therelationshipbetweendolphinsand people becomes communicative with thehelpofeffectivepersuasionoftrust and sympathy.",
      "The relationship between dolphins and peopleisregardedasnon-communicative and cannot be trustworthy.",
      ". The relationship between dolphins and people is regarded as sharing and exchangingperceptionswilleffectively be exchanged through hostility and trust."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 80,
    "topic": "Profit, Loss and Discount",
    "source": "2022 II",
    "number": 31,
    "kind": "PYQ",
    "question": "A milkman makes 20% profit by selling milk mixed with water at `8 per litre. If the cost price of pure milk is `10 per litre then the ratio of milk and water in the given mixture?",
    "options": [
      "2 : 1",
      "2 : 3",
      "3 : 4",
      "4 : 5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 81,
    "topic": "Time and Work",
    "source": "2022 II",
    "number": 32,
    "kind": "PYQ",
    "question": "The ratio of efficiencies of X and Y for doing a certain work is 5 : 9. Working together, they can complete a work in 15 days. X alone will complete 2 66 % 3 of the same work in?",
    "options": [
      "23 days",
      "27 days",
      "28 days",
      "35 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 264,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2022 II",
    "number": 33,
    "kind": "PYQ",
    "question": "Which of the following fractions can be written as a non-terminating decimal?",
    "options": [
      "11 250",
      "21 28",
      "7 18",
      "15 75"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 265,
    "topic": "Simple and Compound Interest",
    "source": "2022 II",
    "number": 34,
    "kind": "PYQ",
    "question": "What is the compound interest on a sum of `19500 invested for 2 1 5 at 10% p.a interest compound annually?",
    "options": [
      "`2560",
      "`2300",
      "`2250",
      "`2808"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 266,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2022 II",
    "number": 35,
    "kind": "PYQ",
    "question": "Simplify 1 1 1 1 11 % of 9 % of 7 % of 6 % of 11088 9 11 7 4",
    "options": [
      "1 11 4",
      "0.5",
      "3.2",
      "7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 267,
    "topic": "Algebra, Indices and Surds",
    "source": "2022 II",
    "number": 36,
    "kind": "PYQ",
    "question": "Value of the expression 2 2 2.25 1.25 2.25 1.25 − − .",
    "options": [
      "4.7",
      "5.6",
      "4.2",
      "3.5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 82,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2022 II",
    "number": 37,
    "kind": "PYQ",
    "question": "A train 100 metre long, moving at a speed of 50 km per hour, crosses another train 120 metre long coming from the opposite direction in 6 seconds. What is the speed of the second train?",
    "options": [
      "82 kmph",
      "75 kmph",
      "79 kmph",
      "88 kmph"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 83,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2022 II",
    "number": 38,
    "kind": "PYQ",
    "question": "A train leaves Meerutat 5 a.m.and reaches Delhi at 9 a.m. Another train leaves Delhi at 7 a.m. and reaches Meerut at 10:30 a.m. At what time do the two trains cross each other?",
    "options": [
      "2 hour 48 min",
      "4 hour 58 min",
      "2 hour 56 min",
      "3 hour 15 min 56 AFCAT"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 268,
    "topic": "Simple and Compound Interest",
    "source": "2022 II",
    "number": 39,
    "kind": "PYQ",
    "question": "The simple interest on a certain sum of money at the rate of 5 p.a for 8 years is `840. The rate of interest for which the same amount of interest can be received on the same sum after 5 years is",
    "options": [
      "9.5%",
      "8%",
      "7%",
      "11%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 269,
    "topic": "Problems on Ages",
    "source": "2022 II",
    "number": 40,
    "kind": "PYQ",
    "question": "The average age of a man and his son is 40 years. The ratio of their ages is 11:5 respectively. What is the son’s age?",
    "options": [
      "25 years",
      "30 years",
      "27 years",
      "40 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 270,
    "topic": "Number System and Divisibility",
    "source": "2022 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Which one among the following is the largest?",
    "options": [
      "3 4",
      "10 13",
      "11 14",
      "7 9"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 85,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2022 II",
    "number": 42,
    "kind": "PYQ",
    "question": "Outoffournumbers, the average of the first three is 16 and that of the last three is 15. If the last number is 21 then the first number is:",
    "options": [
      "24",
      "26",
      "28",
      "22"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 271,
    "topic": "Profit, Loss and Discount",
    "source": "2022 II",
    "number": 43,
    "kind": "PYQ",
    "question": "A shopkeeper buys 2 dozen bananas at `16 per dozen. After selling 18 bananas at the rate of `12 per dozen, the shopkeeper reduced the rate to `4 per dozen. find the loss percentage.",
    "options": [
      "37.5%",
      "25%",
      "25%",
      "12.5%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 84,
    "topic": "Mixture and Alligation",
    "source": "2022 II",
    "number": 44,
    "kind": "PYQ",
    "question": "A container contains 40 lit res of milk. From this container, 4 litres of milk were taken out and replaced by water. This process was repeatedfurthertwotimes. How much milk is now contained by the container?",
    "options": [
      "29.16 l",
      "27 l",
      "25.54 l",
      "30.5 l"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 272,
    "topic": "Probability",
    "source": "2022 II",
    "number": 45,
    "kind": "PYQ",
    "question": "Two dice are thrown together. What is the probability that the sum of the numbers on the two faces is divisible by 4 or 6?",
    "options": [
      "5 9",
      "7 9",
      "5 18",
      "7 18"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 273,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2022 II",
    "number": 46,
    "kind": "PYQ",
    "question": "The denominator of a fraction is 4 more than twice the numerator. When both the numerator and denominator are decreased by 6, then the denominator becomes 12 times the numerator. Determinethefraction",
    "options": [
      "5 7",
      "7 22",
      "4 15",
      "7 18"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 274,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2022 II",
    "number": 47,
    "kind": "PYQ",
    "question": "94 is divided into two parts in such a way that the fifth part of the first and the eighth part of the second are in the ratio 3:4. The first part is:",
    "options": [
      "50",
      "45",
      "64",
      "30"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 275,
    "topic": "Mensuration",
    "source": "2022 II",
    "number": 48,
    "kind": "PYQ",
    "question": "The area of a circular field is 13.86 hectares. Find the cost of fencing it at the rate of `4.40 per metre",
    "options": [
      "5066",
      "5168",
      "5808",
      "6208"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 86,
    "topic": "Time and Work",
    "source": "2022 II",
    "number": 49,
    "kind": "PYQ",
    "question": "1 lakh books can be printed by machine P in 8 hours, one lakh books by machine Qin 10 hours, and one lakh books by machine R in 12 hours. The machines begin operating at 9A.M in the morning. Machine Pcloses at 11A.Minthemorning, and the other two machinesfinishtheirwork. What time will the work (print 1 lakhbooks)be completed approximately?",
    "options": [
      "2 P.M",
      "4 P.M",
      "5 P.M",
      "1 P.M"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 87,
    "topic": "Clocks",
    "source": "2022 II",
    "number": 50,
    "kind": "PYQ",
    "question": "At what time between 3 o’clock and 4 o’clock, both the hands of a clock will coincide with each other?",
    "options": [
      "3hour 1 min 5",
      "3 hour 4 16 min 11",
      "3 hour 15 min",
      "None of the above"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 10682,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 51,
    "kind": "PYQ",
    "question": "The Shanti Swaroop Bhatnagar Award is given in India for contribution to the field of:",
    "options": [
      "Literature",
      "Social work",
      "Science and Technology",
      "Sports"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10683,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 52,
    "kind": "PYQ",
    "question": "Which among the following is a nuclear powered submarine of Indian Navy?",
    "options": [
      "INS Shalki",
      "INS Shishumar",
      "INS Sindhuvir",
      "INS Chakra"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10684,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 53,
    "kind": "PYQ",
    "question": "Which DRDO developed anti-tank missile is capable of being launched from helicopter?",
    "options": [
      "SANT Missile",
      "Helina",
      "Nag Missile",
      "Amogha"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10685,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 54,
    "kind": "PYQ",
    "question": "Which is an indigenously launched Covid Vaccine?",
    "options": [
      "Sputnik",
      "Pfizer",
      "Covaxin",
      "AstraZeneca"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10686,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 55,
    "kind": "PYQ",
    "question": "A sad Ali Khan is associated with which among the following musical instruments?",
    "options": [
      "Rudra veena",
      "Tabla",
      "Sitar",
      "Shehnai"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10687,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 56,
    "kind": "PYQ",
    "question": "With which country India has recently signed a Project Agreement (PA) for Air- Launched Unmanned Aerial Vehicle?",
    "options": [
      "Canada",
      "Russia",
      "United Kingdom",
      "United States"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10688,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 57,
    "kind": "PYQ",
    "question": "Who among the following started the newspaper ‘Bahishkrit Bharat’?",
    "options": [
      "Jyotiba Phule",
      "M. K. Gandhi",
      "Dr. B. R.Amdedkar",
      "MaulanaAbdul KalamAzad"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10689,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 58,
    "kind": "PYQ",
    "question": "The reign of Raja Krishnadev Ray a is considered the golden age of which literary language?",
    "options": [
      "Telugu",
      "Hindi",
      "Tamil",
      "Malayalam"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10690,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 59,
    "kind": "PYQ",
    "question": "Who wrote ‘Why I am an Atheist’?",
    "options": [
      "Khushwant Singh",
      "Subhash Chandra Bose",
      "Madan Lal Dhingra",
      "Bhagat Singh"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10691,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 60,
    "kind": "PYQ",
    "question": "Supernova is:",
    "options": [
      "Ablack hole",
      "An asteroid",
      "Acomet",
      "Adying star"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10692,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 61,
    "kind": "PYQ",
    "question": "Withreferencetotheofficeofthe Attorney General of India, Which of the following statements is/are correct? I. He is the highest law officer in the country. II. In the performance of his official duties, the Attorney General has the right of audience in all courts in the territory of India.",
    "options": [
      "II only",
      "I only",
      "Both I and II",
      "Neither I nor II"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10693,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 62,
    "kind": "PYQ",
    "question": "Who among the following won the Gold medal in 2020 Paralympics in Javelin Throw?",
    "options": [
      "SumitAntil",
      "Rameshwar Choudhary",
      "Neeraj Chopra",
      "Piyush Khanna"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10694,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 63,
    "kind": "PYQ",
    "question": "“Global Competitiveness Report” is released by which of the following organization?",
    "options": [
      "SAARC",
      "WEF",
      "WTO",
      "EU"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10695,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 64,
    "kind": "PYQ",
    "question": "The most commonly used semiconductor element is:",
    "options": [
      "Cu",
      "A",
      "C",
      "Si"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10696,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 65,
    "kind": "PYQ",
    "question": "Which among the following do not contribute to the green house effect? (a) Ozone (b) CF Cs (c) Water Vapours (d) Nitrogen 57 AFCAT Solved Paper-II 2022 66. Match List-I with the correct options of List-II. List-I (Grasslands) List-II (Region) 1. Prairies I. South America 2. downs II. australia 3. Llanos III. USA 4. Pampas IV. Venezuela (a) 1-I, 2-II, 3-IV, 4-III (b) 1-III, 2-IV, 3-I, 4-II (c) 1-III, 2-II, 3-IV, 4-I (d) 1-IV, 2-III, 3-I, 4-II 67. Which one among the following substances does not contribute to global warming? (a) Methane (b) Oxides of Sulphur and Nitrogen (c) Carbon dioxide (d) Water vapour 68. Match List Iwiththecorrectoptionsof List II. List I (Name of the Operation) List II (Related to) 1. Operation Nistar A. Rescueoperation in Yemen 2. Operation Pawan B. Controlof Jaffna Peninsula 3. Operation Trident C. Indo-Pak navy 1971 war 4. Operation Brasstacks D. 1986 Joint military exercise (a) 1-D, 2-C, 3-B, 4-A (b) 1-B, 2-A, 3-D, 4-C (c) 1-B, 2-A, 3-C, 4-D (d) 1-A, 2-B, 3-C, 4-D 69. Which of the following is a short range surface to surface missile? (a) TRISHUL (b) PRITHVI (c) AKASH (d) NAG 70. The first city to initiate a flood early warning system in India is : (a) Lucknow (b) Mumbai (c) Chennai (d) Kolkata 71. With reference to the PM CARES Fund, consider the following statements: I. The amount collected by it directly goes to the Consolidated Fundof India. II. It can avail donations from the foreign contribution and donations to fund can also avail 100% tax exemption. Which of the above statements is/are correct? (a) I only (b) II only (c) Both I and II (d) Neither I nor II 72. Which among the following factors contributes to Earthquake? 1. Location 2. Distance from the epicentre 3. Local geological conditions Select the correct answer from the code given below. (a) 2 and 3 only (b) 1 and 2 only (c) 1 and 3 only (d) 1, 2, and 3 73. Which among the following factors does not contribute to Earthquakes? (a) Distance from the epicentre (b) Location (c) Rate of Evaporation (d) Local geological conditions 74. Given below are two statements, one is labeled as Assertion (A) and the other is labeled as Reason (R). Assertion (A): The Portuguese were the first European community to discover a direct sea route to India. Reason (R): The Turks started levying too many taxes taxes on the goods passing through the routes of trade and commerce between Asia and Europe. Choose the most appropriate answer. (a) A is true, but R is false (b) A is false, but R is true. (c) Both A and R are true and R is the correct explanation of A (d) Both A and R are true, but R is not the correct explanation of A. 75. When we jump out of a boat, the boat moves in the opposite direction. This is due to: (a) Newton’s First Law of Motion (b) The fact that the net force acting on the boat is to be zero (c) Newton’s Third Law of Motion (d) Newton’s Second Law of Motion Reasoning and Military Aptitude Test 76. Select the Venndiagramthatbestillustrates the relationship between the following classes. Oak, Maple, and Furniture (a) (b) (c) (d) 77. Select the correct option to complete the following analogy. Rabbit : Hop :: Duck : ? (a) Waddle (b) Slither (c) Creep (d) Crawl 78. Which diagram correctly represents the relationship of pigeons, birds, dogs? (a) (b) (c) (d) 79. Which answer figure will complete the pattern in the question figure? ? (a) (b) (c) (d) 80. Divya travels 15 km south, turns left and travels 40 km to reach at the college gate. She then turns right and travels 50 km. Finally, she turns right and travels 40 km. How much minimum distance does she have to travel to go back to the starting point? (a) 65 km (b) 50 km (c) 40 km (d) 45 km 81. In the given diagram, circle represent water, rectangle represent wheat and square represent Rice. Find the number of rice which are not water.",
    "options": [
      "25",
      "16",
      "9",
      "5 82. In the given Venn diagram, the rectangle represents ‘people having blue eyes’, the triangle represents ‘people having extra fingers’, and the circle represents ‘people having dimples’. 28 55 15 12 12 33 34 The number of people who have extra fingers and blue eyes and no dimples is A"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10697,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 66,
    "kind": "PYQ",
    "question": "Match List-I with the correct options of List-II. List-I (Grasslands) List-II (Region) 1. Prairies I. South America 2. downs II. australia 3. Llanos III. USA 4. Pampas IV. Venezuela",
    "options": [
      "1-I, 2-II, 3-IV, 4-III",
      "1-III, 2-IV, 3-I, 4-II",
      "1-III, 2-II, 3-IV, 4-I",
      "1-IV, 2-III, 3-I, 4-II"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10698,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 67,
    "kind": "PYQ",
    "question": "Which one among the following substances does not contribute to global warming?",
    "options": [
      "Methane",
      "Oxides of Sulphur and Nitrogen",
      "Carbon dioxide",
      "Water vapour"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10699,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 68,
    "kind": "PYQ",
    "question": "Match List Iwiththecorrectoptionsof List II. List I (Name of the Operation) List II (Related to) 1. Operation Nistar A. Rescueoperation in Yemen 2. Operation Pawan B. Controlof Jaffna Peninsula 3. Operation Trident C. Indo-Pak navy 1971 war 4. Operation Brasstacks D. 1986 Joint military exercise",
    "options": [
      "1-D, 2-C, 3-B, 4-A",
      "1-B, 2-A, 3-D, 4-C",
      "1-B, 2-A, 3-C, 4-D",
      "1-A, 2-B, 3-C, 4-D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10700,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 69,
    "kind": "PYQ",
    "question": "Which of the following is a short range surface to surface missile?",
    "options": [
      "TRISHUL",
      "PRITHVI",
      "AKASH",
      "NAG"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10701,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 70,
    "kind": "PYQ",
    "question": "The first city to initiate a flood early warning system in India is :",
    "options": [
      "Lucknow",
      "Mumbai",
      "Chennai",
      "Kolkata"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10702,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 71,
    "kind": "PYQ",
    "question": "With reference to the PM CARES Fund, consider the following statements: I. The amount collected by it directly goes to the Consolidated Fundof India. II. It can avail donations from the foreign contribution and donations to fund can also avail 100% tax exemption. Which of the above statements is/are correct?",
    "options": [
      "I only",
      "II only",
      "Both I and II",
      "Neither I nor II"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10703,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 72,
    "kind": "PYQ",
    "question": "Which among the following factors contributes to Earthquake? 1. Location 2. Distance from the epicentre 3. Local geological conditions Select the correct answer from the code given below.",
    "options": [
      "2 and 3 only",
      "1 and 2 only",
      "1 and 3 only",
      "1, 2, and 3"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10704,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 73,
    "kind": "PYQ",
    "question": "Which among the following factors does not contribute to Earthquakes?",
    "options": [
      "Distance from the epicentre",
      "Location",
      "Rate of Evaporation",
      "Local geological conditions"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10705,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 74,
    "kind": "PYQ",
    "question": "Given below are two statements, one is labeled as Assertion (A) and the other is labeled as Reason (R). Assertion (A): The Portuguese were the first European community to discover a direct sea route to India. Reason (R): The Turks started levying too many taxes taxes on the goods passing through the routes of trade and commerce between Asia and Europe. Choose the most appropriate answer.",
    "options": [
      "Ais true, but R is false",
      "Ais false, but R is true.",
      "Both A and R are true and R is the correct explanation ofA",
      "BothAand R are true, but R is not the correct explanation ofA."
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10706,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 75,
    "kind": "PYQ",
    "question": "When we jump out of a boat, the boat moves in the opposite direction. This is due to:",
    "options": [
      "Newton’s First Law of Motion",
      "Thefactthatthenetforceactingonthe boat is to be zero",
      "Newton’s Third Law of Motion",
      "Newton’s Second Law of Motion"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10707,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 76,
    "kind": "PYQ",
    "question": "Select the Venndiagramthatbestillustrates the relationship between the following classes. Oak, Maple, and Furniture",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10708,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 77,
    "kind": "PYQ",
    "question": "Select the correct option to complete the following analogy. Rabbit : Hop :: Duck : ?",
    "options": [
      "Waddle",
      "Slither",
      "Creep",
      "Crawl"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10709,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 78,
    "kind": "PYQ",
    "question": "Which diagram correctly represents the relationship of pigeons, birds, dogs?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10710,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 79,
    "kind": "PYQ",
    "question": "Which answer figure will complete the pattern in the question figure? ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10711,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 80,
    "kind": "PYQ",
    "question": "Divya travels 15 km south, turns left and travels 40 km to reach at the college gate. She then turns right and travels 50 km. Finally, she turns right and travels 40 km. How much minimum distance does she have to travel to go back to the starting point?",
    "options": [
      "65 km",
      "50 km",
      "40 km",
      "45 km"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10712,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 81,
    "kind": "PYQ",
    "question": "In the given diagram, circle represent water, rectangle represent wheat and square represent Rice. Find the number of rice which are not water.",
    "options": [
      "25",
      "16",
      "9",
      "5"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10713,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 82,
    "kind": "PYQ",
    "question": "In the given Venn diagram, the rectangle represents ‘people having blue eyes’, the triangle represents ‘people having extra fingers’, and the circle represents ‘people having dimples’. 28 55 15 12 12 33 34 The number of people who have extra fingers and blue eyes and no dimples is A 58 AFCAT Solved Papers & Practice Sets P W and if the number of people who have extra fingers and dimples and no blue eyes is B. What is the sum of A and B? (a) 40 (b) 67 (c) 70 (d) 43 83. Find the missing character. I Q V F N ? L T Y (a) V (b) P (c) S (d) B 84. If P denotes ‘Addition’, Q denotes ‘Division’, R denotes ‘Multiplication’, and S denotes’Subtraction’, then which of the statements given below is/are correct. Statement I: 32 Q 4 P 16 S 4 R 2 = 24 Statements II: 27 Q 3 R 2 P 5 S 7 = 16 (a) Only I (b) Only II (c) Both I and II (d) Neither I nor II 85. Rearrange the jumbled-up letters in their natural sequence and find the odd one out. (a) GEPONI (b) TOGA (c) LEEGA (d) RARPOT 86. From amongst the figures (A), (B), (C), (D), and (E), select the figure that satisfies the same conditions of placement of the dots as in figure (X) Problem Figure: (X) Answer Figure: (A) (B) (C) (D) (E) (a) E (b) C (c) B (d) D 87. Fourletter–clusters have been given out of which three are alike in some manner and one is different. Select the odd one. (a) CNILPE (b) AN NAB A (c) NGMAO (d) APELP 88. K walks 10 km towards north. From there, he walks 6 km towards south. Then he walks 3 km towards east. How far and in which direction is he with reference to his starting point? (a) 7 km South (b) 7 km East (c) 5 km West (d) 5 km North-East 89. Select a figure amongst the four alternatives that when placed in the blank space (?) of figure X will complete the pattern. (Rotation is not allowed) ? (a) (b) (c) (d) 90. Point B is 3 m north of point A. Point C is 3 m west of point B. Point D is 5 m south of point C. Point E is 7 m east of point D. In which of the following directions is point E, with reference to point B? (a) East (b) South- East (c) South (d) West 91. If ‘L’means ‘´’, ‘M’means ‘–’, ‘N’means ‘+’, and ‘O’ means ‘¸’, then what will be the value of the following expression? 6 L 25 M 15 N 45 O 5 (a) 150 (b) 134 (c) 144 (d) 145 92. Select the figure from among the given options that can replace the question mark (?) in the following series. = C S + O = C S + O = C S + O = C S + O = C S + O ? (a) S C O + = (b) S C O + = (c) S C O + = (d) S C O + = 93. In a certain code language, ‘BREAD’ is written as ‘JGKXH’ and ‘DANCE’ is written as ‘KITGJ’.How will ‘CROWN’ be written in that language? (a) SCUXI (b) TCUXJ (c) TCUXI (d) TDUXI 94. If Neelam says, “A nit a’s father Raj is the only son of my father-in-law Sunil,” then how is Kavita, who is the sister of A nit a, related to Sunil? (a) Daughter-in-law (b) Daughter (c) Niece (d) Grand Daughter 95. A is the brother-in-law of B. B is the daughter of M who is the wife of G. J is the father of N. N is the only son-in-law of G. B is the daughter-in-law of C who is grandparent of F. Then how is A related to F? (a) Maternal Uncle (b) Paternal Uncle (c) Grandfather (d) Brother 96. Select the related word from the given alternatives. School : Principal :: Newspaper : ? (a) Reporter (b) Editor (c) Distributor (d) Printer 97. Study the pattern in the first two pictures and then choose the number that can replace the question mark (?) in the third picture. 23 27 18 9 19 32 29 15 26 6 ? 16 (a) 22 (b) 16 (c) 18 (d) 26 98. Fromthegivenoptions, select the option in which the dot can be placed in exactly the same way as shown in figure (X) below. (X) (A) (B) (C) (D) (a) D (b) C (c) B (d) A 99. Select the figure that will come next in the following figure series. A A B A B C ? (a) A B C D (b) A B C D (c) A B C (d) A B C D 100. In a code language, the word MISTER is coded as SGWWNS and the word ‘FOREST’ is coded as ‘UUHVTL’, then the code for the word‘PERSON’, in the same code language is",
    "options": [
      "OQVVJV",
      "OQWVKV",
      "OPVUJW",
      "OPWUKW"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10714,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 83,
    "kind": "PYQ",
    "question": "Find the missing character. I Q V F N ? L T Y",
    "options": [
      "V",
      "P",
      "S",
      "B"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10715,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 84,
    "kind": "PYQ",
    "question": "If P denotes ‘Addition’, Q denotes ‘Division’, R denotes ‘Multiplication’, and S denotes’Subtraction’, then which of the statements given below is/are correct. Statement I: 32 Q 4 P 16 S 4 R 2 = 24 Statements II: 27 Q 3 R 2 P 5 S 7 = 16",
    "options": [
      "Only I",
      "Only II",
      "Both I and II",
      "Neither I nor II"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10716,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 85,
    "kind": "PYQ",
    "question": "Rearrange the jumbled-up letters in their natural sequence and find the odd one out.",
    "options": [
      "GEPONI",
      "TOGA",
      "LEEGA",
      "RARPOT"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10717,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 86,
    "kind": "PYQ",
    "question": "From amongst the figures (A), (B), (C), (D), and (E), select the figure that satisfies the same conditions of placement of the dots as in figure (X) Problem Figure: (X) Answer Figure: (A) (B) (C) (D) (E)",
    "options": [
      "E",
      "C",
      "B",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10718,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 87,
    "kind": "PYQ",
    "question": "Fourletter–clusters have been given out of which three are alike in some manner and one is different. Select the odd one.",
    "options": [
      "CNILPE",
      "ANNABA",
      "NGMAO",
      "APELP"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10719,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 88,
    "kind": "PYQ",
    "question": "K walks 10 km towards north. From there, he walks 6 km towards south. Then he walks 3 km towards east. How far and in which direction is he with reference to his starting point?",
    "options": [
      "7 km South",
      "7 km East",
      "5 km West",
      "5kmNorth-East"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10720,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 89,
    "kind": "PYQ",
    "question": "Select a figure amongst the four alternatives that when placed in the blank space (?) of figure X will complete the pattern. (Rotation is not allowed) ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10721,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 90,
    "kind": "PYQ",
    "question": "Point B is 3 m north of point A. Point C is 3 m west of point B. Point D is 5 m south of point C. Point E is 7 m east of point D. In which of the following directions is point E, with reference to point B?",
    "options": [
      "East",
      "South- East",
      "South",
      "West"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10722,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 91,
    "kind": "PYQ",
    "question": "If ‘L’means ‘´’, ‘M’means ‘–’, ‘N’means ‘+’, and ‘O’ means ‘¸’, then what will be the value of the following expression? 6 L 25 M 15 N 45 O 5",
    "options": [
      "150",
      "134",
      "144",
      "145"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10723,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 92,
    "kind": "PYQ",
    "question": "Select the figure from among the given options that can replace the question mark (?) in the following series. = C S + O = C S + O = C S + O = C S + O = C S + O ?",
    "options": [
      "S C O + =",
      "S C O + =",
      "S C O + =",
      "S C O + ="
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10724,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 93,
    "kind": "PYQ",
    "question": "In a certain code language, ‘BREAD’ is written as ‘JGKXH’ and ‘DANCE’ is written as ‘KITGJ’.How will ‘CROWN’ be written in that language?",
    "options": [
      "SCUXI",
      "TCUXJ",
      "TCUXI",
      "TDUXI"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10725,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 94,
    "kind": "PYQ",
    "question": "If Neelam says, “A nit a’s father Raj is the only son of my father-in-law Sunil,” then how is Kavita, who is the sister of A nit a, related to Sunil?",
    "options": [
      "Daughter-in-law",
      "Daughter",
      "Niece",
      "Grand Daughter"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10726,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 95,
    "kind": "PYQ",
    "question": "A is the brother-in-law of B. B is the daughter of M who is the wife of G. J is the father of N. N is the only son-in-law of G. B is the daughter-in-law of C who is grandparent of F. Then how is A related to F?",
    "options": [
      "Maternal Uncle",
      "Paternal Uncle",
      "Grandfather",
      "Brother"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10727,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 96,
    "kind": "PYQ",
    "question": "Select the related word from the given alternatives. School : Principal :: Newspaper : ?",
    "options": [
      "Reporter",
      "Editor",
      "Distributor",
      "Printer"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10728,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 97,
    "kind": "PYQ",
    "question": "Study the pattern in the first two pictures and then choose the number that can replace the question mark (?) in the third picture. 23 27 18 9 19 32 29 15 26 6 ? 16",
    "options": [
      "22",
      "16",
      "18",
      "26"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10729,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 98,
    "kind": "PYQ",
    "question": "Fromthegivenoptions, select the option in which the dot can be placed in exactly the same way as shown in figure (X) below. (X) (A) (B) (C) (D)",
    "options": [
      "D",
      "C",
      "B",
      "A"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10730,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 99,
    "kind": "PYQ",
    "question": "Select the figure that will come next in the following figure series. A A B A B C ?",
    "options": [
      "A B C D",
      "A B C D",
      "A B C",
      "A B C D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10731,
    "topic": "Other sections",
    "source": "2022 II",
    "number": 100,
    "kind": "PYQ",
    "question": "In a code language, the word MISTER is coded as SGWWNS and the word ‘FOREST’ is coded as ‘UUHVTL’, then the code for the word‘PERSON’, in the same code language is",
    "options": [
      "OQVVJV",
      "OQWVKV",
      "OPVUJW",
      "OPWUKW"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  }
];
const questionSet10: AfcatQuestion[] = [
  {
    "id": 10732,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 1,
    "kind": "PYQ",
    "question": "Select the most appropriate synonym of the given word: Eloquent",
    "options": [
      "Reserved",
      "Articulate",
      "Mute",
      "Reticent"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10733,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 2,
    "kind": "PYQ",
    "question": "Choose the correct synonym of the head word from the four options given: Enigma",
    "options": [
      "Puzzle",
      "Clear",
      "Obvious",
      "Simple"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10734,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 3,
    "kind": "PYQ",
    "question": "Select the most appropriate AN TONY Mof the given word: Candid",
    "options": [
      "Deceptive",
      "Honest",
      "Transparent",
      "Open"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10735,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 4,
    "kind": "PYQ",
    "question": "Choose the word that is closest in meaning to the given word: Ravenous",
    "options": [
      "Hungry",
      "Satiated",
      "Starved",
      "Famished"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10736,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 5,
    "kind": "PYQ",
    "question": "Select the option that can be used as a one-word substitute for the given group of words: Along and tedious speech",
    "options": [
      "Monologue",
      "Soliloquy",
      "Oratory",
      "Harangue"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10737,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 6,
    "kind": "PYQ",
    "question": "Choose from the four options, the word that best defines/substitutes the given phrase: A person who avoids work or effort",
    "options": [
      "Slothful",
      "Indolent",
      "Diligent",
      "Idle"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10738,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 7,
    "kind": "PYQ",
    "question": "Select the most appropriate meaning of the given idiom: A bitter pill to swallow",
    "options": [
      "Adifficult task to complete",
      "An unpleasant fact that must be accepted",
      "Aremedy for an ailment",
      "Asweet surprise"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10739,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 8,
    "kind": "PYQ",
    "question": "In the following question, out of the four given options, select the one which best expresses the meaning of the idiom/phrase: A drop in the ocean",
    "options": [
      "Asignificant contribution",
      "Aminorpartofamuchlargerproblem",
      "Avaluable treasure",
      "Alarge quantity of water"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10740,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 9,
    "kind": "PYQ",
    "question": "Mark the part of the given sentence in which there is an error (of adjective, adverb, clause). This road is the most shortest of all.",
    "options": [
      "This road is",
      "the most shortest",
      "of all",
      "No error"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10741,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Identify the segment that contains a grammatical error. I earn/little money/than my/younger brother.",
    "options": [
      "little money",
      "than my",
      "I earn",
      "younger brother"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10742,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 11,
    "kind": "PYQ",
    "question": "Find the part of the sentence with an error. The number of obese (A)/people is really (B)/high in United States.(C)/Noerror (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10743,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 12,
    "kind": "PYQ",
    "question": "Identify the segment with a grammatical error. The manager was referring about the previous instances of loss to the employees during his address.",
    "options": [
      "The manager was referring about",
      "the previous instances",
      "during his address",
      "of loss to the employees"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10744,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 13,
    "kind": "PYQ",
    "question": "Mr. Kalpesh Mishra and Dr. Nath were spending a weekend in a University Town. _________It was clear that something very unusual happened. A. One evening, they received a visit of from an acquaintance Mr, Piyush Sharma. B. Mr. Piyush Sharmawasatall, thinman of a nervous and excitable nature. C. On that occasion he was in a state of great agitation. D. They were staying in furnished rooms, close to the staircase. Options:",
    "options": [
      "CBAD",
      "DABC",
      "ABCD",
      "BACD"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10745,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 14,
    "kind": "PYQ",
    "question": "Re-arrange the jumbled parts of the sentence. Throughtheirworkandresearch________ any out-of-the-box skills. P: over the next ten years Q: Chetana Charitable Trust understood R: and were not acquiring S: that children were not getting proper guidance Options:",
    "options": [
      "PQSR",
      "PSQR",
      "PQRS",
      "QSPR"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10746,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 15,
    "kind": "PYQ",
    "question": "Rearrangethejumbledpartsofthesentence. For some people patriotism ________ as much as to any one country. P: today man belongs to the whole world Q: should be condemned because R: type of patriotism is an evil and it S: means hatred for other countries, but this Options:",
    "options": [
      "SRQP",
      "PQSR",
      "RSPQ",
      "QPSR"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10747,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 16,
    "kind": "PYQ",
    "question": "Fill up the blank with the correct option to complete the sentence: They will not go to Japan this year for a vacation, ______?",
    "options": [
      "didn’t they",
      "wont they",
      "dont they",
      "will they"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10748,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 17,
    "kind": "PYQ",
    "question": "Choose the appropriate option to complete the given sentence: ________ his parent’s disapproval, he joined this university.",
    "options": [
      "While",
      "Despite",
      "Nonetheless",
      "Until"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10749,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 18,
    "kind": "PYQ",
    "question": "Choose the phrasal verb that best fits the blank in the given sentence: The Royale Gardens is a pleasant place to ________. (a) walk away (b) walk out (c) walk around (d) walk off 33 AFCAT Solved Paper-II 2023 19. Fillintheblankwiththeappropriatemodal in the given sentence: The battery of your phone is dead? No problem. You ________ use my phone. (a) should (b) will (c) must (d) can 20. Choose the phrasal verb that best fits the blank in the given sentence: The sun_________onthewearytravellers, forcing them to seek the shade of a tree. (a) beat against (b) beat up (c) beat down (d) beat back Directions (Q. No. 21-25): In the following passage, some words have been deleted. Fill in the blanks with the help of the alternatives given. Select the most appropriate option for each number. Khartal, also referred to as Kartal, kartah, Khar taal, khartaal, and khurtal, comes under the category of ___(1)___ of the self-sounding variety, where the properties of vibrator and resonator are combined by the instrument. This wooden clapper is a Ghana Vadya, which has discs or plates that ___(2)___ a clinking sound when bought together. It is traditionally made from Sheesham wood or teak __(3)___ this produces the required nadam or sound. It is learned that the best Sheesham comes from the villages__(4)___Rajasthan. Itis also difficult to find the right wood and is ___(5)___ expensive. 21. Which of these should be filled at (1)asper the context of the passage? (a) Organology (b) Colophone (c) Idiophones (d) Doggone 22. Which of these should be filled at (2)asper the context of the passage? (a) Produces (b) Producing (c) Produced (d) Produce 23. Which of these should be filled at (3)asper the context of the passage? (a) Therefore (b) Since (c) Hence (d) But 24. Which of these should be filled at (4)asper the context of the passage? (a) Of (b) For (c) In (d) At 25. Which of these should be filled at (5)asper the context of the passage? (a) Most (b) Much (c) Very (d) More Directions (Q. No. 26-30): Read the passage below and answer the questions that follow. A papal decree of 1493 had assigned all land in the New World west of 50 degrees W longitude to Spain and all the land east of that line to Portugal. Magellan offered to prove that the East Indies fell under Spanish authority. On September 20, 1519, Magellan set sail from Spainwithfiveships. Morethanayearlater, one of these ships was exploring the topography of South America in search of a water route across the continent. This ship sank, but the remaining four ships searched along the southern peninsula of South America. Finallytheyfoundthepassage they sought near 50 degrees Slatitude. Magellan named this passage the Strait of All Saints, but today it is known as the Strait of Magellan. One ship deserted while in this passage and returned to Spain, so fewer sailors were privileged to gaze at that first panorama of the Pacific Ocean. Those who remained crossed the meridian now known as the International Date Line in the early spring of 1521 after 98 days on the Pacific Ocean. Duringthoselongdaysatsea, many of Magellan’s men died of starvation and disease. Later, Magellan became involved in an insular conflict in the Philippines and was killed in a tribal battle. Only one ship and 17 sailors under the command of the Basque navigator Elcano survived to complete the westward journey to Spain and thus prove once and for all that the world is round, with no precipice at the edge. 26. When did Magellan set sail from Spain? (a) 1493 (b) 1519 (c) 1521 (d) 1523 27. What did Magellan ultimately prove? (a) Magellanprovedthatthemoonmoves around the Earth. (b) Magellan ultimately proved that the Earth was round. (c) Magellan proved that the Earth has an edge. (d) Magellanprovedthathethe Sunmoves the Earth. 28. What did Magellan name the passage he found? (a) Strait of Spain (b) Saints Strait (c) Strait of All Saints (d) Magellan Strait 29. What magnificent sight were few sailors privileged to witness for the first time? (a) a sunset at the ocean (b) first panorama of the Atlantic Ocean (c) first panorama of the Pacific Ocean (d) newly discovered islands 30. When did Magellan’s crew cross the International Date Line? (a) early spring of 1521 (b) early spring of 1522 (c) summer of 1521 (d) summer of 1522 Numerical Ability 31. A container contains 20 litres mixture in which there is 10% sulphuric acid. How muchsulphuricacidistobeaddedtomake the solution to contain 20% sulphuricacid? (a) 2 liter (b) 1 liter (c) 3.5 liter (d) 2.5 liter 32. The area of the circular base of the tent house is 462 m 2, and its height is 7 3 m. Then find the area (inm 2)of cloth required to cover the curved surface area of the conical tent. (a) 462 3 (b) 308 3 (c) 334 3 (d) 306 33. A man purchases two chairs for ` 4320. By selling one chair at a profit of 20% and the other at a loss of 12% he neither gains nor losses in the whole transaction. Find the cost price of each fan. (c) ` 2650 & ` 1670 (b) ` 1620 & ` 2700 (c) ` 1780 & ` 2540 (d) ` 1870 & ` 2450 34. A sum becomes 7 times in 6 years at compound interest. In how many years the same sum will become 10 times? (a) 6 (b) 10 (c) 9 (d) 7 35. If the difference between C.I. and S.I. for 2 years at 10% per annum equals 50.What is the sum of money? (a) ` 2000 (b) ` 1000 (c) ` 2000 (d) ` 5000 36. 64(2 n – 1) = (1024)3, then the value of n is: (a) 6 (b) 5 (c) 3 (d) 7 37. Twocardsaredrawnatrandomfromapack of 52 cards. The probability that either both are Red or both are King is (a) 430 1343 (b) 335 1426 (c) 360 1456 (d) 330 1326 38. Pand Q can do a piece of work in 15 days, while Q and R can do the same in 12 days and R and P in 10 days. They all work together till 6 th day, then P and R leave. How many more days will it be required for B to finish the remaining work? (a) 18 days (b) 10 days (c) 15 days (d) 25 days 39. A students cores 30% of marks and fails by 50 marks in the examination and another student scores 50% and scores 30 more marks. Find the maximum marks for the examination.",
    "options": [
      "300",
      "500",
      "200",
      "400"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10750,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 19,
    "kind": "PYQ",
    "question": "Fillintheblankwiththeappropriatemodal in the given sentence: The battery of your phone is dead? No problem. You ________ use my phone.",
    "options": [
      "should",
      "will",
      "must",
      "can"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10751,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 20,
    "kind": "PYQ",
    "question": "Choose the phrasal verb that best fits the blank in the given sentence: The sun_________onthewearytravellers, forcing them to seek the shade of a tree.",
    "options": [
      "beat against",
      "beat up",
      "beat down",
      "beat back Directions (Q. No. 21-25): In the following passage, some words have been deleted. Fill in the blanks with the help of the alternatives given. Select the most appropriate option for each number. Khartal, also referred to as Kartal, kartah, Khar taal, khartaal, and khurtal, comes under the category of ___(1)___ of the self-sounding variety, where the properties of vibrator and resonator are combined by the instrument. This wooden clapper is a Ghana Vadya, which has discs or plates that ___(2)___ a clinking sound when bought together. It is traditionally made from Sheesham wood or teak __(3)___ this produces the required nadam or sound. It is learned that the best Sheesham comes from the villages__(4)___Rajasthan.Itisalsodifficultto find the right wood and is ___(5)___ expensive."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10752,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 21,
    "kind": "PYQ",
    "question": "Which of these should be filled at (1)asper the context of the passage?",
    "options": [
      "Organology",
      "Colophone",
      "Idiophones",
      "Doggone"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10753,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 22,
    "kind": "PYQ",
    "question": "Which of these should be filled at (2)asper the context of the passage?",
    "options": [
      "Produces",
      "Producing",
      "Produced",
      "Produce"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10754,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 23,
    "kind": "PYQ",
    "question": "Which of these should be filled at (3)asper the context of the passage?",
    "options": [
      "Therefore",
      "Since",
      "Hence",
      "But"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10755,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 24,
    "kind": "PYQ",
    "question": "Which of these should be filled at (4)asper the context of the passage?",
    "options": [
      "Of",
      "For",
      "In",
      "At"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10756,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 25,
    "kind": "PYQ",
    "question": "Which of these should be filled at (5)asper the context of the passage?",
    "options": [
      "Most",
      "Much",
      "Very",
      "More Directions (Q. No. 26-30): Read the passage below and answer the questions that follow. A papal decree of 1493 had assigned all land in the New World west of 50 degrees W longitude to Spain and all the land east of that line to Portugal. Magellan offered to prove that the East Indies fell under Spanish authority. On September 20, 1519, Magellan set sail from Spainwithfiveships.Morethanayearlater,one of these ships was exploring the topography of SouthAmerica in search of a water route across the continent. This ship sank, but the remaining fourshipssearchedalongthesouthernpeninsula ofSouthAmerica.Finallytheyfoundthepassage theysoughtnear50degreesSlatitude.Magellan named this passage the Strait of All Saints, but today it is known as the Strait of Magellan. One ship deserted while in this passage and returned to Spain, so fewer sailors were privileged to gaze at that first panorama of the Pacific Ocean. Those who remained crossed the meridian now known as the International Date Line in the early spring of 1521 after 98 days on thePacificOcean.Duringthoselongdaysatsea, many of Magellan’s men died of starvation and disease. Later, Magellan became involved in an insular conflict in the Philippines and was killed in a tribal battle. Only one ship and 17 sailors under the command of the Basque navigator Elcano survived to complete the westward journey to Spain and thus prove once and for all that the world is round, with no precipice at the edge."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10757,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 26,
    "kind": "PYQ",
    "question": "When did Magellan set sail from Spain?",
    "options": [
      "1493",
      "1519",
      "1521",
      "1523"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10758,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 27,
    "kind": "PYQ",
    "question": "What did Magellan ultimately prove?",
    "options": [
      "Magellanprovedthatthemoonmoves around the Earth.",
      "Magellan ultimately proved that the Earth was round.",
      "Magellan proved that the Earth has an edge.",
      "MagellanprovedthathetheSunmoves the Earth."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10759,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 28,
    "kind": "PYQ",
    "question": "What did Magellan name the passage he found?",
    "options": [
      "Strait of Spain",
      "Saints Strait",
      "Strait ofAll Saints",
      "Magellan Strait"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10760,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 29,
    "kind": "PYQ",
    "question": "What magnificent sight were few sailors privileged to witness for the first time?",
    "options": [
      "a sunset at the ocean",
      "first panorama of theAtlantic Ocean",
      "first panorama of the Pacific Ocean",
      "newly discovered islands"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10761,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 30,
    "kind": "PYQ",
    "question": "When did Magellan’s crew cross the International Date Line?",
    "options": [
      "early spring of 1521",
      "early spring of 1522",
      "summer of 1521",
      "summer of 1522"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 88,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 31,
    "kind": "PYQ",
    "question": "A container contains 20 litres mixture in which there is 10% sulphuric acid. How muchsulphuricacidistobeaddedtomake the solution to contain 20% sulphuricacid?",
    "options": [
      "2 liter",
      "1 liter",
      "3.5 liter",
      "2.5 liter"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 89,
    "topic": "Mensuration",
    "source": "2023 II",
    "number": 32,
    "kind": "PYQ",
    "question": "The area of the circular base of the tent house is 462 m 2, and its height is 7 3 m. Then find the area (inm 2)of cloth required to cover the curved surface area of the conical tent.",
    "options": [
      "462 3",
      "308 3",
      "334 3",
      "306"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 276,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 33,
    "kind": "PYQ",
    "question": "A man purchases two chairs for ` 4320. By selling one chair at a profit of 20% and the other at a loss of 12% he neither gains nor losses in the whole transaction. Find the cost price of each fan.",
    "options": [
      "` 2650 & ` 1670",
      "` 1620 & ` 2700",
      "` 1780 & ` 2540",
      "` 1870 & ` 2450"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 90,
    "topic": "Simple and Compound Interest",
    "source": "2023 II",
    "number": 34,
    "kind": "PYQ",
    "question": "A sum becomes 7 times in 6 years at compound interest. In how many years the same sum will become 10 times?",
    "options": [
      "6",
      "10",
      "9",
      "7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 91,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 35,
    "kind": "PYQ",
    "question": "If the difference between C.I. and S.I. for 2 years at 10% per annum equals 50.What is the sum of money?",
    "options": [
      "` 2000",
      "` 1000",
      "` 2000",
      "` 5000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 92,
    "topic": "Algebra, Indices and Surds",
    "source": "2023 II",
    "number": 36,
    "kind": "PYQ",
    "question": "64(2 n – 1) = (1024)3, then the value of n is:",
    "options": [
      "6",
      "5",
      "3",
      "7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 277,
    "topic": "Probability",
    "source": "2023 II",
    "number": 37,
    "kind": "PYQ",
    "question": "Twocardsaredrawnatrandomfromapack of 52 cards. The probability that either both are Red or both are King is",
    "options": [
      "430 1343",
      "335 1426",
      "360 1456",
      "330 1326"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 278,
    "topic": "Time and Work",
    "source": "2023 II",
    "number": 38,
    "kind": "PYQ",
    "question": "Pand Q can do a piece of work in 15 days, while Q and R can do the same in 12 days and R and P in 10 days. They all work together till 6 th day, then P and R leave. How many more days will it be required for B to finish the remaining work?",
    "options": [
      "18 days",
      "10 days",
      "15 days",
      "25 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 279,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 39,
    "kind": "PYQ",
    "question": "A students cores 30% of marks and fails by 50 marks in the examination and another student scores 50% and scores 30 more marks. Find the maximum marks for the examination.",
    "options": [
      "300",
      "500",
      "200",
      "400 34 AFCAT"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 280,
    "topic": "Number System and Divisibility",
    "source": "2023 II",
    "number": 40,
    "kind": "PYQ",
    "question": "The angle in your wristwatch at 9 hours, 44 minutes will be",
    "options": [
      "24°",
      "25°",
      "29°",
      "28°"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 281,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 41,
    "kind": "PYQ",
    "question": "A sold something to B for 360 rupees with a 40% loss. B spent 90 rupees repairing it and selling C at the rate at which A would have gained 29%.Find the profit earned by B.",
    "options": [
      "156 rupees",
      "256 rupees",
      "354 rupees",
      "324 rupees"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 282,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 42,
    "kind": "PYQ",
    "question": "The diameter of a pizza is 14 cm; it will cost 280 rupees, and the diameter of other pizzas is 28 cm; it will cost 860 rupees. If the size of the pizza is directly proportional to the price, then find a discount on the second pizza.",
    "options": [
      "156 rupees",
      "256 rupees",
      "354 rupees",
      "324 rupees"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 283,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 43,
    "kind": "PYQ",
    "question": "Subhmansoldanarticleto Rinkufor ` 616 at a loss of 20% Rinkuspentasumof` 180 on its transportation and sol ditto Kishanat a price which would have given Subhaman a profit of 28.56%.The percentage of gain for Rinku is:",
    "options": [
      "4.36%",
      "6.2%",
      "3.47%",
      "4.04%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 284,
    "topic": "Mensuration",
    "source": "2023 II",
    "number": 44,
    "kind": "PYQ",
    "question": "The diagonal of a square is equal to the side of an equilateral triangle. If the area of the square is 22 3 sq. cm. What is the area (in cm 2) of the equilateral triangle?",
    "options": [
      "55 2",
      "23 3",
      "53",
      "33"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 285,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 45,
    "kind": "PYQ",
    "question": "If 3 3 2197 2744 3 + = x% of 50 then x = ?",
    "options": [
      "20",
      "18",
      "22",
      "24"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 286,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 46,
    "kind": "PYQ",
    "question": "A person goes from home to the office at 80% of his usual speed. After a 2-hour rest, he returns with the usual speed. If he covers 2000 km of distance during the whole journey, it takes 52 hours to complete it. Find the speed at which he goes to the office.",
    "options": [
      "10 m/s",
      "11 m/s",
      "12 m/s",
      "13 m/s"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 287,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 47,
    "kind": "PYQ",
    "question": "A man bought a horse and a carriage for ` 30,000. He sold the horse at a profit of 20% and the carriage at a loss of 10%. Finallyhegains 2% on the whole. The cost of the horse is",
    "options": [
      "` 9,000",
      "` 10,000",
      "` 12,000",
      "` 15,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 288,
    "topic": "HCF and LCM",
    "source": "2023 II",
    "number": 48,
    "kind": "PYQ",
    "question": "The HCF of two numbers is one-twentieth of their LCM. If one of the numbers is 96 and the difference of the LC Mandthe HCF is 456, then what is the other number?",
    "options": [
      "48",
      "120",
      "144",
      "72"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 93,
    "topic": "Problems on Ages",
    "source": "2023 II",
    "number": 49,
    "kind": "PYQ",
    "question": "Average age of 12 students of a school is 23 years. The average age of students and their mathematics and science teacher is 35 years. If the age of science teacher is 15 years more than the age of mathematics teacher, then what is the age of mathematics teacher?",
    "options": [
      "98.5 years",
      "101.5 years",
      "100 years",
      "99.5 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 94,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2023 II",
    "number": 50,
    "kind": "PYQ",
    "question": "49000 is divided among A, Band Cinsuch a way that the share of A is the sum of B and 2 5 of B’s share, and the share of B is 3 7 of the total share of A and C. What is the share of C?",
    "options": [
      "` 21000",
      "` 20000",
      "` 13720",
      "` 14700"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 10762,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 51,
    "kind": "PYQ",
    "question": "Who presided over 1907 Indian National Congress Session at Surat ?",
    "options": [
      "Ras Behari Ghosh",
      "Dadabai Naoroji",
      "B.G. Tilak",
      "LalaLajpat Rai"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10763,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 52,
    "kind": "PYQ",
    "question": "The Council of Ministers during the time of Shivaji Maharaj was known as:",
    "options": [
      "Agraharam",
      "Navaratnas",
      "Ashta Pradhan",
      "Ashta Diggajas"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10764,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 53,
    "kind": "PYQ",
    "question": "Match the following List-1 List-II A. Gulbadan Begum 1. Sakinat-ul- Auliya B. Abul Fazl 2. Humayun Nama C. Nizamuddin Ahmad 3. Tabaqat-i- Akbari D. Dara Shikoh 4. Ain-i-Akbar",
    "options": [
      "A- 1, B - 2, C - 3, D - 4",
      "A- 2, B - 4, C - 3, D - 1",
      "A- 3, B - 2, C - 1, D - 4",
      "A- 2, B - 4, C - 1, D - 3"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10765,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 54,
    "kind": "PYQ",
    "question": "The rock which is made up of molten magma is :",
    "options": [
      "Sedimentary",
      "Igneous",
      "Metamorphic",
      "ExtrusiveIgneous"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10766,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 55,
    "kind": "PYQ",
    "question": "At what temperature the density of water is maximum?",
    "options": [
      "273°C",
      "0°C",
      "100°C",
      "4°C"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10767,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 56,
    "kind": "PYQ",
    "question": "Which country announced the introduction of the Debbie Hockley Medaltohonourthe outstanding female cricketer?",
    "options": [
      "England",
      "West Indies",
      "Australia",
      "New Zealand"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10768,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 57,
    "kind": "PYQ",
    "question": "Consider the following statements in respect of the Olympics: 1. The first modern Olympic Gameswere held in 1896 in At hens (Greece). 2. The games were not held during World War II considering the turmoil across the world. 3. In 1940, Japanwastobethefirst Asian country to host the Olympics. Which of the above statement is/are correct?",
    "options": [
      "1 and 2 only",
      "1, 2, and 3",
      "2 and 3 only",
      "1 and 3 only"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10769,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 58,
    "kind": "PYQ",
    "question": "Which sport was introduced for the first time in the Commonwealth Games of 2022?",
    "options": [
      "Breaking",
      "Rope cycling",
      "Women’s cricket",
      "All of these"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10770,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 59,
    "kind": "PYQ",
    "question": "National Research Centrefor Agro-forestry is located at ________.",
    "options": [
      "Agra",
      "Kanpur",
      "Lucknow",
      "Jhansi"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10771,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 60,
    "kind": "PYQ",
    "question": "Which of the following is the folk music of Rajasthan?",
    "options": [
      "Pandwani",
      "Lotia",
      "Chakri",
      "Tappa"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10772,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 61,
    "kind": "PYQ",
    "question": "When is ‘World Earth Day’celebrated?",
    "options": [
      "28 February",
      "21 March",
      "3April",
      "22April"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10773,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 62,
    "kind": "PYQ",
    "question": "Which Article of the Constitution deals with financial emergency?",
    "options": [
      "Article 356",
      "Article 358",
      "Article 362",
      "Article 360"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10774,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 63,
    "kind": "PYQ",
    "question": "Consider the following statements: 1. The term of Prime Minister is five years. 2. The constitution provides that the President has to appoint the leader of the majority party in the Lok Sabha as Prime Minister. 3. Nominatedmembersofthe Rajyasabha cannot become the Prime Minister. Which of the statements given above is/are incorrect?",
    "options": [
      "1 and 3 only",
      "2 and 3 only",
      "2 only",
      "1, 2 and 3"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10775,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 64,
    "kind": "PYQ",
    "question": "Bolometer is used to measure _________. (a) Air pressure (b) Height of cloud base (c) Electromagnetic Radiation (d) Specific Gravity of liquids 35 AFCAT Solved Paper-II 2023 65. Considerthefollowingstatementsregarding the AI Supercomputer ‘AIR A WAT’and its significance in the context of India’s AI endeavors: I. AIR A WAT’s recent ranking of 75 th in the Top 500 Global Supercomputing Listpositions Indiaasaleadingnation in the field of AI supercomputing. II. The AI Research Analytics and Knowledge Dissemination Platform (AIR A WAT) is a Proof of Concept (Po C) with a peak compute capacity of 410 AI Petaflops Mixed Precision, integrated with PARAM Siddhi-AI, contributing to India’s ambitious National Program on AI (NPAI). III. Meity has outlined plans to scale AIR A WAT to a compute capacity of 1,000 AI Petaflops Mixed Precision, aligning with Prime Minister Shri Narendra Modi’s vision of leveraging technology and AI for the welfare of citizens and socio-economic growth. Select the correct statement (s) from the options below: (a) I and II only (b) II and III only (c) I and III only (d) I, II, and III 66. Barak - 8 Missile (next generation) has been developed by India in collaboration with which of the following countries? (a) Israel (b) Russia (c) U.S.A (d) France 67. “Kavach” system introduced by Indian Railways is a/an ______. (a) Insurance scheme for passengers (b) Automatic crossing system (c) System to increase the speed of the trains (d) Automatic Train Protection System 68. Which of the following is the capital of Bulgaria? (a) Minsk (b) Sofia (c) Bridgetown (d) Zagreb 69. What is the country of origin of the winner of the 2023 International Booker Prize? (a) France (b) Sweden (c) Bulgaria (d) Denmark 70. Identify the airline that is a joint venture between Tata Sonsand Singapore Airlines? (a) Air Pegasus (b) Air Asia India (c) Vistara Airlines (d) Turbojet Airways 71. Which is the highest peace time gallantry award in India? (a) Kirti Chakra (b) Mahavir Chakra (c) Param Vir Chakra (d) Ashok Chakra 72. From which country has India purchased Airborne Warning and Control System (AWACS)? (a) Russia (b) France (c) Israel (d) America 73. Which of the following pairs is not correctly matched? (a) Barak missile - ship-to-air, ship-to- surface (b) Nirbhay Missile - Naval, Land, Air (c) Nag Missile - Surface-to-surface and air-to-surface (d) None of the above 74. Match List-I with the correct options of List-II. List-I (Name of Operation) List-II (Related to) I. Operation Nistar A. Rescue operation in Yemen II. Operation Pawan B. Control of Jaffna peninsula III. Operation Karuna C. To provide help to cyclone-hit Myanmar IV. Operation Devi Shakti D. India evacuates citizens from war-torn Afghanistan (a) I-B, II-A, III-C, IV-D (b) I-A, II-B, III-C, IV-D (c) I-B, II-A, III-D, IV-C (d) I-D, II-C, III-B, IV-A 75. High Altitude Warfare School of Indian Army is located at? (a) Siachen (b) Leh (c) Gulmarg (d) Manali Reasoning and Military Aptitude Test 76. In the following question, five words have been given out of which three are alike in some manner, while the fourth one is different. Choose out the odd one. (a) Saxophone (b) Clarinet (c) Trumpet (d) Drum 77. Select the option related to the third term in the same way as the second term is related to the first term. Train: Station : Car : ? (a) Driveway (b) Garage (c) Traffic light (d) Highway 78. In each of the following questions, a series is given. Find the term that will replace the question mark. 10, 13, 19, ?, 40, 55 (a) 28 (b) 26 (c) 25 (d) 31 79. Select the option that is related to the third word in the same way as the second word is related to the first word. Basketball : Court :: Boxing : ? (a) Field (b) Ring (c) Course (d) Court 80. Identify the diagram that best represents the relationship among the given classes. Mother, aunty, women (a) (b) (c) (d) 81. Select the Venndiagramthatbestillustrates the relationship between the following classes. Rural residents, Learned individuals, Intellectuals (a) (b) (c) (d) 82. Select the odd number pair from the given alternatives. (a) 23 – 529 (b) 29 – 831 (c) 27 – 729 (d) 31 – 961 83. Find the missing number from the below options. 7 8 ? 9 4 169 11 10 441 (a) 321 (b) 200 (c) 225 (d) 113 84. Studythegivenpatterncarefullyandselect the number that can replace the question mark (?) in it. 90 31 3 180 287 37 ? 5 7",
    "options": [
      "39",
      "43",
      "51",
      "42"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10776,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 65,
    "kind": "PYQ",
    "question": "Considerthefollowingstatementsregarding the AI Supercomputer ‘AIR A WAT’and its significance in the context of India’s AI endeavors: I. AIR A WAT’s recent ranking of 75 th in the Top 500 Global Supercomputing Listpositions Indiaasaleadingnation in the field of AI supercomputing. II. The AI Research Analytics and Knowledge Dissemination Platform (AIR A WAT) is a Proof of Concept (Po C) with a peak compute capacity of 410 AI Petaflops Mixed Precision, integrated with PARAM Siddhi-AI, contributing to India’s ambitious National Program on AI (NPAI). III. Meity has outlined plans to scale AIR A WAT to a compute capacity of 1,000 AI Petaflops Mixed Precision, aligning with Prime Minister Shri Narendra Modi’s vision of leveraging technology and AI for the welfare of citizens and socio-economic growth. Select the correct statement (s) from the options below:",
    "options": [
      "I and II only",
      "II and III only",
      "I and III only",
      "I, II, and III"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10777,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 66,
    "kind": "PYQ",
    "question": "Barak - 8 Missile (next generation) has been developed by India in collaboration with which of the following countries?",
    "options": [
      "Israel",
      "Russia",
      "U.S.A",
      "France"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10778,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 67,
    "kind": "PYQ",
    "question": "“Kavach” system introduced by Indian Railways is a/an ______.",
    "options": [
      "Insurance scheme for passengers",
      "Automatic crossing system",
      "System to increase the speed of the trains",
      "Automatic Train Protection System"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10779,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 68,
    "kind": "PYQ",
    "question": "Which of the following is the capital of Bulgaria?",
    "options": [
      "Minsk",
      "Sofia",
      "Bridgetown",
      "Zagreb"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10780,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 69,
    "kind": "PYQ",
    "question": "What is the country of origin of the winner of the 2023 International Booker Prize?",
    "options": [
      "France",
      "Sweden",
      "Bulgaria",
      "Denmark"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10781,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 70,
    "kind": "PYQ",
    "question": "Identify the airline that is a joint venture between Tata Sonsand Singapore Airlines?",
    "options": [
      "Air Pegasus",
      "AirAsia India",
      "VistaraAirlines",
      "TurbojetAirways"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10782,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 71,
    "kind": "PYQ",
    "question": "Which is the highest peace time gallantry award in India?",
    "options": [
      "Kirti Chakra",
      "Mahavir Chakra",
      "Param Vir Chakra",
      "Ashok Chakra"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10783,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 72,
    "kind": "PYQ",
    "question": "From which country has India purchased Airborne Warning and Control System (AWACS)?",
    "options": [
      "Russia",
      "France",
      "Israel",
      "America"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10784,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 73,
    "kind": "PYQ",
    "question": "Which of the following pairs is not correctly matched?",
    "options": [
      "Barak missile - ship-to-air, ship-to- surface",
      "Nirbhay Missile - Naval, Land,Air",
      "Nag Missile - Surface-to-surface and air-to-surface",
      "None of the above"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10785,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 74,
    "kind": "PYQ",
    "question": "Match List-I with the correct options of List-II. List-I (Name of Operation) List-II (Related to) I. Operation Nistar A. Rescue operation in Yemen II. Operation Pawan B. Control of Jaffna peninsula III. Operation Karuna C. To provide help to cyclone-hit Myanmar IV. Operation Devi Shakti D. India evacuates citizens from war-torn Afghanistan",
    "options": [
      "I-B, II-A, III-C, IV-D",
      "I-A, II-B, III-C, IV-D",
      "I-B, II-A, III-D, IV-C",
      "I-D, II-C, III-B, IV-A"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10786,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 75,
    "kind": "PYQ",
    "question": "High Altitude Warfare School of Indian Army is located at?",
    "options": [
      "Siachen",
      "Leh",
      "Gulmarg",
      "Manali"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10787,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 76,
    "kind": "PYQ",
    "question": "In the following question, five words have been given out of which three are alike in some manner, while the fourth one is different. Choose out the odd one.",
    "options": [
      "Saxophone",
      "Clarinet",
      "Trumpet",
      "Drum"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10788,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 77,
    "kind": "PYQ",
    "question": "Select the option related to the third term in the same way as the second term is related to the first term. Train: Station : Car : ?",
    "options": [
      "Driveway",
      "Garage",
      "Traffic light",
      "Highway"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10789,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 78,
    "kind": "PYQ",
    "question": "In each of the following questions, a series is given. Find the term that will replace the question mark. 10, 13, 19, ?, 40, 55",
    "options": [
      "28",
      "26",
      "25",
      "31"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10790,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 79,
    "kind": "PYQ",
    "question": "Select the option that is related to the third word in the same way as the second word is related to the first word. Basketball : Court :: Boxing : ?",
    "options": [
      "Field",
      "Ring",
      "Course",
      "Court"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10791,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 80,
    "kind": "PYQ",
    "question": "Identify the diagram that best represents the relationship among the given classes. Mother, aunty, women",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10792,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 81,
    "kind": "PYQ",
    "question": "Select the Venndiagramthatbestillustrates the relationship between the following classes. Rural residents, Learned individuals, Intellectuals",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10793,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 82,
    "kind": "PYQ",
    "question": "Select the odd number pair from the given alternatives.",
    "options": [
      "23 – 529",
      "29 – 831",
      "27 – 729",
      "31 – 961"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10794,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 83,
    "kind": "PYQ",
    "question": "Find the missing number from the below options. 7 8 ? 9 4 169 11 10 441",
    "options": [
      "321",
      "200",
      "225",
      "113"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10795,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 84,
    "kind": "PYQ",
    "question": "Studythegivenpatterncarefullyandselect the number that can replace the question mark (?) in it. 90 31 3 180 287 37 ? 5 7 (a) 39 (b) 43 (c) 51 (d) 42 36 AFCAT Solved Papers & Practice Sets P W 85. Which number will complete the series? 15, 17, 21, 23, 27, ____ (a) 29 (b) 31 (c) 30 (d) 33 86. Find the missing number from the options below. 7 23 119 11 35 ? 15 47 239 (a) 169 (b) 289 (c) 159 (d) 179 87. Identifythediagramthatbestrepresentsthe relationship among classes given below Travel, ship, trampoline (a) (b) (c) (d) 88. Which of the following options best suits the Venn diagram given in the figure? (a) Men, Male, Footballer (b) Car, Engineer, Male (c) Table, Furniture, Chair (d) Animals, Birds, Tree 89. Find the odd one out: (a) 3375 (b) 2197 (c) 1331 (d) 4913 90. Pointing towards a person, A man said to Rishita, “His mother is the only daughter of your father.” How is the Rishita related to that person? (a) Daughter (b) Sister (c) Mother (d) Wife 91. What is the angle degree between the hands of the clock at 02: 09 am? (a) 13.5 (b) 15.5 (c) 10.5 (d) None of these 92. What is the angle made by the minute and hour hand of a clock at 9. 40 pm? (a) 50° (b) 60° (c) 40° (d) 20° 93. A number has been denoted to each of the given letters. Select the option from the following four possible arrangements of these numbers that form a meaningful word. F = 1, E = 2, D = 3, M = 4, O = 5, E = 6, R = 7 (a) 2, 7, 1, 6, 4, 5, 3 (b) 1, 7, 4, 6, 3, 5, 2 (c) 4, 3, 7, 1, 6, 5, 2 (d) 1, 7, 2, 6, 3, 5, 4 94. In a certain code language, “SAND” is written as“SBPG”and“BEAN”is written as“BFCQ”.How will“ROME”be written in that language? (a) RQNH (b) RPOH (c) RQOG (d) RPNG 95. Shivam said pointing to a photograph of a boy, ‘he is the only son of my father’s brother’s son, if so how is the boy related to Shivam? (a) Cousin (b) Father (c) Nephew (d) Son 96. Rearrange the jumbled-up letters in a meaningful sequence and find the odd one out. (a) LPTOAP (b) TBAETL (c) CIPREOMUT (d) ESPHONP 97. Which of the mathematical signs should be interchanged in the below equation to make it mathematically correct? 6 ÷ 42 + 7 × 5 – 3 = 31 (a) × and – (b) ÷ and + (c) ÷ and × (d) × and + 98. P, Q, R, S and T sit around a table. P sits in the second seat to the left of R, and Q sits in the second seat to the right of R. If S sits between Q and R, who is sitting to the immediate right of P? (a) R (b) S (c) T (d) Q 99. If WATE Riscodedas YYVC Tinacertain code language, how will FLOO Rbecoded? (a) HJQMS (b) HJQMT (c) IJQMT (d) HJQMU 100. If ‘@’ denotes ‘×’, ‘#’ denotes ‘–’, ‘$’ denotes‘+’and‘%’denotes‘÷’, then, what will come in place of the question mark (?) in the following equation? 5 $ 13 @ 7 # 36 % 6 = ?",
    "options": [
      "60",
      "90",
      "80",
      "70 Answer Key and Solutions 1. (b) “Eloquent”meansfluentorpersuasive in speaking or writing. A synonym for this would be “articulate,” which means expressing oneself clearly and effectively. 2. (a) An “enigma” is something mysterious or puzzling. The word “puzzle” is the closest synonym, representing something that is difficult to understand or solve. 3. (a) “Candid” means truthful and straightforward. The opposite of this would be “deceptive,” meaning intending to mislead or conceal the truth. 4. (d) “Ravenous” means extremely hungry. Among the options, “famished” is the closest synonym, indicating extreme hunger. 5. (d) “Harangue” refers to a lengthy and aggressive speech, often considered tedious. It fits the given description of a long and tedious speech. 6. (b) An “indolent” person is someone who avoids work or effort, often being lazy or slothful. 7. (b) “A bitter pill to swallow” refers to something unpleasant or difficult that one mustaccept,similartoswallowingabitter- tasting pill. 8. (b) The correct answer is (b)Aminor part of a much larger problem as “A drop in the ocean” means something very small or insignificant in comparison to the whole. 9. (b) ‘Most’ should be removed from the sentence. ‘Shortest’ is already in the superlative form of the adjective ‘short’. Adding‘most’createsadoublesuperlative, which is grammatically incorrect. The correct sentence is: “This road is the shortest of all.” 10. (a) Theadjective‘little’iswronglyusedto describemoney.‘Little’meanssmallandis a positive degree adjective. Here we need acomparativedegreeadjectivetocompare theearningoftheyoungerbrotherandelder brother.Hence,weshoulduse‘lessmoney’ instead of ‘littlemoney’.Thusoption1i.e. ‘littlemoney’containsagrammaticalerror. Correct Sentence: I earn less money than my younger brother. 11. (c) The error is in the third part of the sentence, and thus, the correct solution is"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10796,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 85,
    "kind": "PYQ",
    "question": "Which number will complete the series? 15, 17, 21, 23, 27, ____",
    "options": [
      "29",
      "31",
      "30",
      "33"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10797,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 86,
    "kind": "PYQ",
    "question": "Find the missing number from the options below. 7 23 119 11 35 ? 15 47 239",
    "options": [
      "169",
      "289",
      "159",
      "179"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10798,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 87,
    "kind": "PYQ",
    "question": "Identifythediagramthatbestrepresentsthe relationship among classes given below Travel, ship, trampoline",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10799,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 88,
    "kind": "PYQ",
    "question": "Which of the following options best suits the Venn diagram given in the figure?",
    "options": [
      "Men, Male, Footballer",
      "Car, Engineer, Male",
      "Table, Furniture, Chair",
      "Animals, Birds, Tree"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10800,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 89,
    "kind": "PYQ",
    "question": "Find the odd one out:",
    "options": [
      "3375",
      "2197",
      "1331",
      "4913"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10801,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 90,
    "kind": "PYQ",
    "question": "Pointing towards a person, A man said to Rishita, “His mother is the only daughter of your father.” How is the Rishita related to that person?",
    "options": [
      "Daughter",
      "Sister",
      "Mother",
      "Wife"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10802,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 91,
    "kind": "PYQ",
    "question": "What is the angle degree between the hands of the clock at 02: 09 am?",
    "options": [
      "13.5",
      "15.5",
      "10.5",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10803,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 92,
    "kind": "PYQ",
    "question": "What is the angle made by the minute and hour hand of a clock at 9. 40 pm?",
    "options": [
      "50°",
      "60°",
      "40°",
      "20°"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10804,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 93,
    "kind": "PYQ",
    "question": "A number has been denoted to each of the given letters. Select the option from the following four possible arrangements of these numbers that form a meaningful word. F = 1, E = 2, D = 3, M = 4, O = 5, E = 6, R = 7",
    "options": [
      "2, 7, 1, 6, 4, 5, 3",
      "1, 7, 4, 6, 3, 5, 2",
      "4, 3, 7, 1, 6, 5, 2",
      "1, 7, 2, 6, 3, 5, 4"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10805,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 94,
    "kind": "PYQ",
    "question": "In a certain code language, “SAND” is written as“SBPG”and“BEAN”is written as“BFCQ”.How will“ROME”be written in that language?",
    "options": [
      "RQNH",
      "RPOH",
      "RQOG",
      "RPNG"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10806,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 95,
    "kind": "PYQ",
    "question": "Shivam said pointing to a photograph of a boy, ‘he is the only son of my father’s brother’s son, if so how is the boy related to Shivam?",
    "options": [
      "Cousin",
      "Father",
      "Nephew",
      "Son"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10807,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 96,
    "kind": "PYQ",
    "question": "Rearrange the jumbled-up letters in a meaningful sequence and find the odd one out.",
    "options": [
      "LPTOAP",
      "TBAETL",
      "CIPREOMUT",
      "ESPHONP"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10808,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 97,
    "kind": "PYQ",
    "question": "Which of the mathematical signs should be interchanged in the below equation to make it mathematically correct? 6 ÷ 42 + 7 × 5 – 3 = 31",
    "options": [
      "× and –",
      "÷ and +",
      "÷ and ×",
      "× and +"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10809,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 98,
    "kind": "PYQ",
    "question": "P, Q, R, S and T sit around a table. P sits in the second seat to the left of R, and Q sits in the second seat to the right of R. If S sits between Q and R, who is sitting to the immediate right of P?",
    "options": [
      "R",
      "S",
      "T",
      "Q"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10810,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 99,
    "kind": "PYQ",
    "question": "If WATE Riscodedas YYVC Tinacertain code language, how will FLOO Rbecoded?",
    "options": [
      "HJQMS",
      "HJQMT",
      "IJQMT",
      "HJQMU"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10811,
    "topic": "Other sections",
    "source": "2023 II",
    "number": 100,
    "kind": "PYQ",
    "question": "If ‘@’ denotes ‘×’, ‘#’ denotes ‘–’, ‘$’ denotes‘+’and‘%’denotes‘÷’, then, what will come in place of the question mark (?) in the following equation? 5 $ 13 @ 7 # 36 % 6 = ?",
    "options": [
      "60",
      "90",
      "80",
      "70 Answer Key and Solutions 1. (b) “Eloquent”meansfluentorpersuasive in speaking or writing. A synonym for this would be “articulate,” which means expressing oneself clearly and effectively. 2. (a) An “enigma” is something mysterious or puzzling. The word “puzzle” is the closest synonym, representing something that is difficult to understand or solve. 3. (a) “Candid” means truthful and straightforward. The opposite of this would be “deceptive,” meaning intending to mislead or conceal the truth. 4. (d) “Ravenous” means extremely hungry. Among the options, “famished” is the closest synonym, indicating extreme hunger. 5. (d) “Harangue” refers to a lengthy and aggressive speech, often considered tedious. It fits the given description of a long and tedious speech. 6. (b) An “indolent” person is someone who avoids work or effort, often being lazy or slothful. 7. (b) “A bitter pill to swallow” refers to something unpleasant or difficult that one mustaccept,similartoswallowingabitter- tasting pill. 8. (b) The correct answer is (b)Aminor part of a much larger problem as “A drop in the ocean” means something very small or insignificant in comparison to the whole. 9. (b) ‘Most’ should be removed from the sentence. ‘Shortest’ is already in the superlative form of the adjective ‘short’. Adding‘most’createsadoublesuperlative, which is grammatically incorrect. The correct sentence is: “This road is the shortest of all.” 10. (a) Theadjective‘little’iswronglyusedto describemoney.‘Little’meanssmallandis a positive degree adjective. Here we need acomparativedegreeadjectivetocompare theearningoftheyoungerbrotherandelder brother.Hence,weshoulduse‘lessmoney’ instead of ‘littlemoney’.Thusoption1i.e. ‘littlemoney’containsagrammaticalerror. Correct Sentence: I earn less money than my younger brother. 11. (c) The error is in the third part of the sentence, and thus, the correct solution is"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  }
];
const questionSet11: AfcatQuestion[] = [
  {
    "id": 10812,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 1,
    "kind": "PYQ",
    "question": "Neither of the (a)/ men are (b)/ available here.(c)/ No error (d)",
    "options": [
      "a",
      "b",
      "c",
      "d"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10813,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 2,
    "kind": "PYQ",
    "question": "The students are eagerly (a)/ awaiting for the results (b)/of their final exams.(c)/No error (d)",
    "options": [
      "a",
      "b",
      "c",
      "d"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10814,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 3,
    "kind": "PYQ",
    "question": "Childrens of schools and colleges (a)/ are expected to follow (b)/ certain rules and regulations. (c)/ No error (d)",
    "options": [
      "a",
      "b",
      "c",
      "d"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10815,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 4,
    "kind": "PYQ",
    "question": "He has bought (a)/ a scissors to shave (b)/ his moustache. (c)/ No error (d)",
    "options": [
      "a",
      "b",
      "c",
      "d Directions (Q. No. 5-8): Each of the following sentences in this section has a blank space and is followed by four choices. Select the most appropriate choice to fill in the blank and mark your response on theAnswer Sheet accordingly."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10816,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 5,
    "kind": "PYQ",
    "question": "How are you_______in your new job? Are you enjoying it?",
    "options": [
      "keeping on",
      "getting up",
      "going on",
      "carrying on"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10817,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 6,
    "kind": "PYQ",
    "question": "I would like to go to the concert _______ I can find a babysitter.",
    "options": [
      "if",
      "may",
      "unless",
      "because"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10818,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 7,
    "kind": "PYQ",
    "question": "I_______what it would belike to be inside a chocolate factory.",
    "options": [
      "have always wondered",
      "am always wondered",
      "have always wonder",
      "have always wondering"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10819,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 8,
    "kind": "PYQ",
    "question": "His _______ comments about the murder made me shiver.",
    "options": [
      "callous",
      "compassionate",
      "benevolent",
      "indurate Directions (Q. No. 9-14): In the following question, out of the given alternatives, choose the best one that expresses the synonym of the given word."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10820,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 9,
    "kind": "PYQ",
    "question": "Dilemma",
    "options": [
      "Blessing",
      "Benefit",
      "Agreement",
      "Quandary"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10821,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Blare",
    "options": [
      "Gurgle",
      "Roar",
      "Plash",
      "Hum"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10822,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 11,
    "kind": "PYQ",
    "question": "Decrepit",
    "options": [
      "Sturdy",
      "Dilapidated",
      "Uninterrupted",
      "Stout"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10823,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 12,
    "kind": "PYQ",
    "question": "Tyranny",
    "options": [
      "Autonomy",
      "Oppression",
      "Hatred",
      "Mystery"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10824,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 13,
    "kind": "PYQ",
    "question": "Entice",
    "options": [
      "Authorize",
      "Baffle",
      "Repulse",
      "Misplace"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10825,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 14,
    "kind": "PYQ",
    "question": "Scuffle",
    "options": [
      "Battle",
      "Combat",
      "Conflict",
      "Truce Directions (Q. No. 15-17): Read the following passage carefully and answer the question given below it. Astronomy is one of humanity’s oldest scientific disciplines, evolving from the simple practiceofcountingstarsandchartingconstellations withthenakedeyetotheadvancedtechnological feats we witness today. In ancient times, early civilizations were captivated by the night sky, usingittonavigate,tracktime,andorganizetheir lives around the cycles of the heavens. MonumentssuchasStonehengeandartifacts likethebronze-ageNebradiskrevealhowcentral sky-watchingwastothesecultures.Forexample, the ancient Assyro-Babylonians systematically recorded the motions of celestial bodies, and similar records have been found in early China. The Greeks further elevated astronomy by applying mathematical and observational methods. Aristarchus of Samos made the first (highly inaccurate) attempt to calculate the distance of Earth to the sun and moon, and Hipparchus sometimes considered the father of empirical astronomy, cataloged the positions of over 800 stars using just the naked eye. He also developed the brightness scale that is still in use today, according to ESA. Despite the progress made over millennia, astronomers continue to grapple with the vast mysteries of the universe. As technology advanced, the simple star-studded sky that our ancestors admired transformed into a complex arrayofcelestialphenomena.Moderntelescopes and detectors reveal objects such as black holes, white dwarfs, neutron stars, and supernovas. What was once perceived as a two-dimensional arrayofconstellationshasbeenunderstoodasan optical illusion, hiding the dynamic movement of galaxies and the story of the universe, which began with the Big Bang around 13.8 billion years ago. Astronomy today is a broad discipline encompassing subfields like observational and theoretical astronomy, planetary science, astrophysics, cosmology, and astrobiology. While astronomy uses mathematics, physics, and chemistry to study celestial objects and phenomena, it should not be confused with astrology, which is considered a pseudoscience. As our understanding of the universe deepens, astronomy continues to evolve, helping us explore fundamental questions about our place in the cosmos."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10826,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 15,
    "kind": "PYQ",
    "question": "How did the work of Hipparchuscontribute to the empirical approach in astronomy? (a) Hecalculatedthedistancebetweenthe Earth and the Sun with high accuracy. (b) Hedevelopedthebrightnessscalestill in use today and cataloged over 800 stars. (c) He discovered the elliptical orbits of planets and their retrograde motion. (d) Hecreatedthefirstdetailedmapofthe constellations based on mythological stories. 13 AFCAT Solved Paper-II 2024 16. Which of the following statements best describes how modern astronomy differs from ancient practices? (a) Modernastronomyreliesonastrology to predict celestial events. (b) Ancient astronomy was primarily theoretical, while modern astronomy is observational. (c) Ancient astronomy viewed the sky as astaticarray, while modern astronomy revealsdynamicphenomenalikeblack holes and galaxies. (d) Modern astronomy focuses solely on planetary science, whereas ancient astronomy included all celestial objects. 17. Which of the following statements are correct based on the passage? 1. The Greekscontributedtotheempirical approach in astronomy through mat he- matical and observational methods. 2. Astronomytodayencompassessubfields like astrophysics and cosmology, which were not part of ancient astronomy. 3. Stonehenge and the Nebra disk are examples of how ancient cultures integrated sky-watching into their daily lives. (a) 1 and 2 only (b) 2 and 3 only (c) All 1, 2, and 3 (d) 1 and 3 only Directions (Q. No. 18-20): The following questions, consists of an incomplete sentence or a sentence which is split into four parts. All four parts are jumbled up and are named as P, Q, R and S. These four parts are not given in their proper order. Arrange the jumbled parts of the sentence and find out which of the four combinations from the given options will correctly complete the sentence. 18. The first-generation small modular _____ at economical rates. P: assembled on-site with factory-made parts, to Q: technologies and power that can be sold R: reactors are expected to use low- enriched uranium in facilities S: produce waste that can be handled using existing (a) PSQR (b) RPSQ (c) PQRS (d) PRQS 19. Between the eighth and eleventh centuries A.D., _______ severe internal decline. P: the Byzantine Empirestagedanalmost unparalleled Q: it followed a long period of R: that is all the more striking because S: economic and cultural revival, a recovery (a) PSRQ (b) PQRS (c) RQPS (d) SRPQ 20. In the two decades between 1910 and 1930, _______ it is claimed, between 1916 and 1918. P: had been located, and migrated to northern states, Q: over ten percent of the Blackpopulation of the United States left the South, R: where the preponderance of the Black population S: with the largest number moving, (a) QPRS (b) QRPS (c) RPQS (d) RPSQ Directions (Q. No. 21-23): Read the following passage and answer the given questions. Each of the following sentences in this section has a blank space with four words or group of words given. Select whichever word or group of words you consider most appropriate for the blank space and indicate your response on the Answer Sheet accordingly. The momentary triumph of debate is ___(X)___. This does not change the thoughts of the person in front of you. Maliciousness arises in the mind, which lasts for a long time. It is more effective to influence people with your work without saying ___(Y)___. Arguing is like making noise. You cannot say for sure what effect it ___(Z)___ on the other person. Maybe he agrees with you but is angry inside. Your work should be more effective and meaningful. Therefore, if you reveal your thoughts through work, then the opponents will listen to you. 21. Select the most appropriate word from the options against X. (a) consequential (b) hollow (c) void (d) spatial 22. Select the most appropriate word from the options against Y. (a) something (b) anything (c) nothing (d) everything 23. Select the most appropriate word from the options against Z. (a) have had (b) has had (c) had had (d) had Directions (Q. No. 24-25): In the following question, out of the four alternatives, choose the one which is nearest to the meaning of the given idiom or phrase. 24. Paint the town red (a) To do something that makes it impossible to return to the previous situation later (b) To go out and enjoy yourself (c) A special and memorable day (d) To greatly impress a large number of people 25. Cool one’s heels (a) To show impudent contempt (b) Win approval (c) To be kept waiting (d) To be useful 26. In the following question, out of the four alternatives, choose the one which is appropriate to fill the blank. Because it was the last day of class, the teachers _______. (a) cut us down to size. (b) cut us some slack. (c) cut us out of the class. (d) cut us short. 27. Each question consists of two words which have a certain relationship to each other followed by four pairs of related words, Select the pair which has the same relationship. Window: Panes :: Book: ? (a) Cover (b) Novel (c) Glass (d) Pages 28. In the following question there is a related pair of words given. Each pair is followed by four other pairs of words. Choose the pair from the given option the pair of words that best expresses the relationship like the original pair. Pernicious : Malignant (a) Harmful : Helpful (b) Noxious : Poisonous (c) Destructive : Constructive (d) Detrimental : Advantageous 29. Select the option that can be used as a one word substitute for the given group of words. The fear of aging (a) Claustrophobia (b) Gerascophobia (c) Thanatophobia (d) Acrophobia 30. Select the option that can be used as a one word substitute for the given group of words. A lover of mankind (a) Chauvinist (b) Altruist (c) Recluse (d) Termagant Numerical Ability 31. If the square of the sum of two numbers is 90 and square of their difference of is 46, what is the product of the two numbers? (a) 11 (b) 22 (c) 30 (d) 32 32. At what rate of compound interest per annumwillasumof`1200 become`1348.32 in 2 years?",
    "options": [
      "5%",
      "6%",
      "7.8%",
      "8.5%"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10827,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 16,
    "kind": "PYQ",
    "question": "Which of the following statements best describes how modern astronomy differs from ancient practices?",
    "options": [
      "Modernastronomyreliesonastrology to predict celestial events.",
      "Ancient astronomy was primarily theoretical, while modern astronomy is observational.",
      "Ancient astronomy viewed the sky as astaticarray,whilemodernastronomy revealsdynamicphenomenalikeblack holes and galaxies.",
      "Modern astronomy focuses solely on planetary science, whereas ancient astronomyincludedallcelestialobjects."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10828,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 17,
    "kind": "PYQ",
    "question": "Which of the following statements are correct based on the passage? 1. The Greekscontributedtotheempirical approach in astronomy through mat he- matical and observational methods. 2. Astronomytodayencompassessubfields like astrophysics and cosmology, which were not part of ancient astronomy. 3. Stonehenge and the Nebra disk are examples of how ancient cultures integrated sky-watching into their daily lives.",
    "options": [
      "1 and 2 only",
      "2 and 3 only",
      "All 1, 2, and 3",
      "1 and 3 only Directions (Q. No. 18-20): The following questions, consists of an incomplete sentence or a sentence which is split into four parts. All four parts are jumbled up and are named as P, Q, R and S. These four parts are not given in their proper order. Arrange the jumbled parts of the sentence and find out which of the four combinations from the given options will correctly complete the sentence."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10829,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 18,
    "kind": "PYQ",
    "question": "The first-generation small modular _____ at economical rates. P: assembled on-site with factory-made parts, to Q: technologies and power that can be sold R: reactors are expected to use low- enriched uranium in facilities S: produce waste that can be handled using existing",
    "options": [
      "PSQR",
      "RPSQ",
      "PQRS",
      "PRQS"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10830,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 19,
    "kind": "PYQ",
    "question": "Between the eighth and eleventh centuries A.D., _______ severe internal decline. P: the Byzantine Empirestagedanalmost unparalleled Q: it followed a long period of R: that is all the more striking because S: economic and cultural revival, a recovery",
    "options": [
      "PSRQ",
      "PQRS",
      "RQPS",
      "SRPQ"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10831,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 20,
    "kind": "PYQ",
    "question": "In the two decades between 1910 and 1930, _______ it is claimed, between 1916 and 1918. P: had been located, and migrated to northern states, Q: over ten percent of the Blackpopulation of the United States left the South, R: where the preponderance of the Black population S: with the largest number moving,",
    "options": [
      "QPRS",
      "QRPS",
      "RPQS",
      "RPSQ Directions (Q. No. 21-23): Read the following passage and answer the given questions. Each of the following sentences in this section has a blank space with four words or group of words given. Select whichever word or group of words you consider most appropriate for the blank space and indicate your response on theAnswer Sheet accordingly. The momentary triumph of debate is ___(X)___. This does not change the thoughts of the person in front of you. Maliciousness arises in the mind, which lasts for a long time. It is more effective to influence people with your work without saying ___(Y)___. Arguing is like making noise.You cannot say for sure what effect it ___(Z)___ on the other person. Maybe he agrees with you but is angry inside. Your work should be more effective and meaningful. Therefore, if you reveal your thoughts through work, then the opponents will listen to you."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10832,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 21,
    "kind": "PYQ",
    "question": "Select the most appropriate word from the options against X.",
    "options": [
      "consequential",
      "hollow",
      "void",
      "spatial"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10833,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 22,
    "kind": "PYQ",
    "question": "Select the most appropriate word from the options against Y.",
    "options": [
      "something",
      "anything",
      "nothing",
      "everything"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10834,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 23,
    "kind": "PYQ",
    "question": "Select the most appropriate word from the options against Z.",
    "options": [
      "have had",
      "has had",
      "had had",
      "had Directions (Q. No. 24-25): In the following question, out of the four alternatives, choose the one which is nearest to the meaning of the given idiom or phrase."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10835,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 24,
    "kind": "PYQ",
    "question": "Paint the town red",
    "options": [
      "To do something that makes it impossible to return to the previous situation later",
      "To go out and enjoy yourself",
      "Aspecial and memorable day",
      "To greatly impress a large number of people"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10836,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 25,
    "kind": "PYQ",
    "question": "Cool one’s heels",
    "options": [
      "To show impudent contempt",
      "Win approval",
      "To be kept waiting",
      "To be useful"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10837,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 26,
    "kind": "PYQ",
    "question": "In the following question, out of the four alternatives, choose the one which is appropriate to fill the blank. Because it was the last day of class, the teachers _______.",
    "options": [
      "cut us down to size.",
      "cut us some slack.",
      "cut us out of the class.",
      "cut us short."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10838,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 27,
    "kind": "PYQ",
    "question": "Each question consists of two words which have a certain relationship to each other followed by four pairs of related words, Select the pair which has the same relationship. Window: Panes :: Book: ?",
    "options": [
      "Cover",
      "Novel",
      "Glass",
      "Pages"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10839,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 28,
    "kind": "PYQ",
    "question": "In the following question there is a related pair of words given. Each pair is followed by four other pairs of words. Choose the pair from the given option the pair of words that best expresses the relationship like the original pair. Pernicious : Malignant",
    "options": [
      "Harmful : Helpful",
      "Noxious : Poisonous",
      "Destructive : Constructive",
      "Detrimental :Advantageous"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10840,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 29,
    "kind": "PYQ",
    "question": "Select the option that can be used as a one word substitute for the given group of words. The fear of aging",
    "options": [
      "Claustrophobia",
      "Gerascophobia",
      "Thanatophobia",
      "Acrophobia"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10841,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 30,
    "kind": "PYQ",
    "question": "Select the option that can be used as a one word substitute for the given group of words. A lover of mankind",
    "options": [
      "Chauvinist",
      "Altruist",
      "Recluse",
      "Termagant"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 289,
    "topic": "Mensuration",
    "source": "2024 II",
    "number": 31,
    "kind": "PYQ",
    "question": "If the square of the sum of two numbers is 90 and square of their difference of is 46, what is the product of the two numbers?",
    "options": [
      "11",
      "22",
      "30",
      "32"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 290,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 32,
    "kind": "PYQ",
    "question": "At what rate of compound interest per annumwillasumof`1200 become`1348.32 in 2 years?",
    "options": [
      "5%",
      "6%",
      "7.8%",
      "8.5% 14 AFCAT"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 291,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 33,
    "kind": "PYQ",
    "question": "If someone makes a profit of 30% by selling an article, then what would be the profit percent, if it will be calculated on the selling price instead of cost price?",
    "options": [
      "21.8%",
      "20%",
      "25%",
      "23.07%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 95,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2024 II",
    "number": 34,
    "kind": "PYQ",
    "question": "A train covers a certain distance in 45 minutes. If its speed is reduced by 5 km/hr, it takes 3 minutes more to cover the same distance. The distance (in km ) is:",
    "options": [
      "50",
      "70",
      "60",
      "80"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 292,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2024 II",
    "number": 35,
    "kind": "PYQ",
    "question": "If a : b = 3 : 5 and b : c = 7 : 8, then 2 a : 3 b : 7 c is equal to ?",
    "options": [
      "42 : 105 : 320",
      "15 : 21 : 35",
      "6 : 15 : 40",
      "30 : 21 : 350"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 96,
    "topic": "Mensuration",
    "source": "2024 II",
    "number": 36,
    "kind": "PYQ",
    "question": "There are 4 semi-circular gardens on each side of a square-shaped pond with each side 21 m. The cost of fencing the entire plot at the rate of `12.50 per meter is",
    "options": [
      "`1650",
      "`1750",
      "`1800",
      "`1900"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 293,
    "topic": "Problems on Ages",
    "source": "2024 II",
    "number": 37,
    "kind": "PYQ",
    "question": "The average age of five persons is 28 yrs. If one of them is excluded the average decreases by 2 yrs. The age of the excluded person in yrs is:",
    "options": [
      "34",
      "28",
      "35",
      "36"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 294,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 38,
    "kind": "PYQ",
    "question": "Two kinds of daal at `18 and `24.8 per kg are mixed. In what ratio should they be mixed such that by selling at `30 per kg, a profit percentage of 50% is realized?",
    "options": [
      "12 : 5",
      "12 : 7",
      "4 : 7",
      "3 : 7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 295,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 39,
    "kind": "PYQ",
    "question": "A shopkeeper bought 80 kg of rice at a discount of 10%, besides 1 kg rice was offered free to him on the purchase of every 20 kgrice. If he sells the rice at the marked price, his profit percentage will be",
    "options": [
      "2 16 % 3",
      "15.25%",
      "1 8 % 3",
      "12%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 296,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 40,
    "kind": "PYQ",
    "question": "The compound Interest on `8000 in 1 year at 4% per annum the interest being compounded half yearly is:",
    "options": [
      "`752.45",
      "`632.65",
      "`323.20",
      "`783.45"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 97,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Two equal amounts were borrowed at 5% and 4% simple interest. The total interest after years amounted to `405. What was the total amount borrowed ?",
    "options": [
      "`1075",
      "`1100",
      "`1125",
      "`1150"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 297,
    "topic": "Number System and Divisibility",
    "source": "2024 II",
    "number": 42,
    "kind": "PYQ",
    "question": "Find the smallest 5-digit number divisible by 243.",
    "options": [
      "10345",
      "11450",
      "10106",
      "10206"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 298,
    "topic": "Percentage",
    "source": "2024 II",
    "number": 43,
    "kind": "PYQ",
    "question": "If the price of the cooking gas rises by 15%, by what percent should a family reduce its consumptionsoasnottoexceedthebudget on cooking gas?",
    "options": [
      "1 12 % 23",
      "1 13 % 23",
      "1 14 % 23",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 98,
    "topic": "Time and Work",
    "source": "2024 II",
    "number": 44,
    "kind": "PYQ",
    "question": "A is 50% more efficient as B. In one day, C can do half of the work done by A and B together. If C alone can do the work in 40 days, then A, B, and C together can do the work in how many days?",
    "options": [
      "44 days 3",
      "43 days 3",
      "40 days 3",
      "50 days 3"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 299,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 45,
    "kind": "PYQ",
    "question": "A sum of `8,400 is divided between Anuj and Brijesh such that Anuj's share at the end of 2 years is equal to Brijesh’s share at the end of 2 2 3 years at 15% p.a., interest compounded 8 - monthly. What is Aunj’s share (in `) in the given sum?",
    "options": [
      "4,400",
      "4,700",
      "5,600",
      "6000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 300,
    "topic": "Probability",
    "source": "2024 II",
    "number": 46,
    "kind": "PYQ",
    "question": "In a bag, there are 12 apples. Out of those 4 are rotten. If two apples are taken out at random from the bag, what is the probability to get exactly two rotten apples?",
    "options": [
      "2 15",
      "1 11",
      "1 15",
      "5 12"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 99,
    "topic": "Percentage",
    "source": "2024 II",
    "number": 47,
    "kind": "PYQ",
    "question": "When the price of an item was reduced by 20%, its sales increased by x%. If there is an increase of 25% in the receipt of the revenue, then the value of x is :",
    "options": [
      "56.25%",
      "53.84%",
      "61.5%",
      "55.75%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 100,
    "topic": "Time and Work",
    "source": "2024 II",
    "number": 48,
    "kind": "PYQ",
    "question": "A can finish the work in 25 days while B can finish the work in 16 days. If A started the work alone and B joined him after 5 days. Find out the total time taken to finish the work.",
    "options": [
      "10 days",
      "13 days",
      "15 days",
      "17 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 101,
    "topic": "Mensuration",
    "source": "2024 II",
    "number": 49,
    "kind": "PYQ",
    "question": "A cow is tied by a rope of 42 feet length. If it grazes 154 sqfeetperdaythenhowmuch days it will take to grave the area fully?",
    "options": [
      "27 Days",
      "32 Days",
      "36 Days",
      "40 Days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 301,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 50,
    "kind": "PYQ",
    "question": "A retailer purchases a machine at a discount of 10% and sells it for `5940 at a profit of 10%. The amount of discount received by the retailer from the wholesaler was",
    "options": [
      "`500",
      "`600",
      "`5500",
      "`650"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 10842,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 51,
    "kind": "PYQ",
    "question": "The rank of “Major” in the Indian Army is equivalent to which rank in the Indian Air Force?",
    "options": [
      "Wing Commander",
      "Squadron Leader",
      "Flight Lieutenant",
      "Group Captain"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10843,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 52,
    "kind": "PYQ",
    "question": "Match the List-I with List-II and select the correct answer using the code given below: List-I List-II A. Lord Dalhousie 1. Introduction of local self government in India B. Lord Ripon 2. Doctrine of Lapse C. Lord Curzon 3. Abolished sati system D. Lord William Bentinck 4. Partition of Bengal",
    "options": [
      "A-2, B-1, C-3, D-4",
      "A-3, B-4, C-1, D-2",
      "A-2, B-1, C-4, D-3",
      "A-2, B-4, C-1, D-3"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10844,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 53,
    "kind": "PYQ",
    "question": "Which of the following statements best describes the stellar day?",
    "options": [
      "The time it takes for the Earth to complete one orbit around the Sun.",
      "ThetimeittakesfortheEarthtorotate once on its axis relative to the Sun.",
      "ThetimeittakesfortheEarthtorotate onceonitsaxisrelativetodistantstars.",
      "The time between two consecutive sunrises."
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10845,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 54,
    "kind": "PYQ",
    "question": "Surya Kiran joint military exercise was commenced between India and which country?",
    "options": [
      "Myanmar",
      "Nepal",
      "Singapore",
      "Oman"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10846,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 55,
    "kind": "PYQ",
    "question": "Consider the following statements with reference to INS Jatayu: 1. INS Jatayu is the new naval base established by the Indian Navy in the Lakshadweep Islands. 2. It will serve as a naval detachment there, enhancing the Indian Navy’s operational reach in the region. Which of the above statements is/are correct?",
    "options": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10847,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 56,
    "kind": "PYQ",
    "question": "Who among the following became the new Prime Minister of Nepal in July 2024? (a) Raj Sharma (b) Ram Chandra (c) Sher Bahadur Deuba (d) KP Sharma Oli 15 AFCAT Solved Paper-II 2024 57. Nalanda University built by the which of the following dynasties? (a) Gupta Dynasty (b) Chola Dynasty (c) Kanva Dynasty (d) Chalukya Dynasty 58. Which of the following seas has the highest salinity? (a) Red sea (b) Dead Sea (c) Mediterranean Sea (d) Black Sea 59. Recentlyaddedtothe Ramsar List, the Nagi and Nakti Bird sanctuaries are situated in which state? (a) Uttar Pradesh (b) Bihar (c) Rajasthan (d) Haryana 60. What percentage of posts in the Supreme Court Bar Association (SCBA) must be reserved for women according to the recent Supreme Court directive? (a) 25% (b) 40% (c) 33% (d) 50% 61. Under which ministry is the Namami Gange Programme implemented? (a) Ministry of Environment, Forest, and Climate Change (b) Ministry of Water Resources, River Development, and Ganga Rejuvenation (c) Ministry of Urban Development (d) Ministry of Jal Shakti 62. How many players can be on a basketball court? (a) Four (b) Five (c) Six (d) Seven 63. Which international alliance is heavily involved in the Orion 23 military exercise alongside the Indian Air Force? (a) NATO (b) OPEC (c) BRICS (d) ASEAN 64. Which among the following sectors includes the industries where finished products are made from natural materials? (a) Primary Sector (b) Secondary Sector (c) Tertiary Sector (d) Quaternary Sector 65. “Dunk” term is associated with which of the following sports? (a) Table tennis (b) Golf (c) Volleyball (d) Basketball 66. What is the cultivation of woody plants called? (a) Sericulture (b) Horticulture (c) Viticulture (d) Arboriculture 67. Windmillsprimarilyconvertwhichtypeof energy into which other type of energy? (a) Kinetic energy into Electrical energy (b) Solar energy into Thermal energy (c) Mechanical energy into Chemical energy (d) Potential energy into Nuclear energy 68. The 46 th Antarctic Treaty Consultative Meeting (ATCM) was organised in which of the following countries? (a) Greenland (b) Norway (c) India (d) Switzerland 69. Which of the following books was not written by an Indian author? (a) The God of Small Things (b) The White Tiger (c) To Kill a Mockingbird (d) Midnight’s Children 70. With reference to Ecosystem, consider the following statements: 1. Producer is a starting point of any Ecosystem. 2. Flow of nutrients in Ecosystem is cyclic. Which of the statements given above is/are correct? (a) 1 only (b) 2 only (c) Both 1 and 2 (d) Neither 1 nor 2 71. Which is the first state in India to impose an agriculture tax? (a) Uttar Pradesh (b) Bihar (c) Madhya Pradesh (d) Maharashtra 72. What is the length of the Atal Setu bridge in Maharashtra in kilometers? (a) 17.8 km (b) 18.8 km (c) 19.8 km (d) 21.8 km 73. What are the core values of the Indian Air Force (IAF)? (a) Mission, Integrity, Excellence (b) Touch the Sky with Glory (c) Strength, Honor, Valor (d) Service Before Self 74. INS Garuda is an Indian naval air station located in which Indian state? (a) Tamil Nadu (b) Kerala (c) Karnataka (d) Andhra Pradesh 75. “Sangeet Natak Akademi recognised Sattriya Nritya as one of the classical dance forms of India”, which among the following states represents the origin of the Sattriya Nritya dance form? (a) Odisha (b) Manipur (c) Assam (d) West Bengal Reasoning and Military Aptitude Test 76. Identifythefigurewhichsatisfiesthesame condition of placement of dots as in given figure. (a) (b) (c) (d) 77. In a certain code language, ‘SWISS’ is written as ‘HDRHH’, and ‘TABOO’ is written as ‘GZYLL’. How will ‘REHAB’ be written in that language? (a) HHGAK (b) IGASH (c) IVSZY (d) BAHRE 78. In a certain code language, “ADD” is written as “8” and “SUB” is written as “41”. How is “MUL” written in that code language? (a) 44 (b) 45 (c) 43 (d) 42 79. If 23@5=56; 6@7=26; 5@2=14; then what is the value of 7 @ 5= ? (a) 26 (b) 24 (c) 19 (d) 52 80. In a certain coded language, Red is called Blue, Blue is called Black, Black is called White, White is called Yellow, Yellow is called Pink, Pink is called Brown, and Brown is called Orange. What will be the name of the movie “Sky is Pink” in the same coded language? (a) Sky is Yellow (b) Sky is Orange (c) Sky is White (d) Sky is Brown 81. Between 2 and 3 o’clock, at what time will the hands of the clock coincide. (a) 2:10 10 11 (b) 2:10 9 11 (c) 2:10 8 11 (d) 2:10 7 11 82. My parents’ wedding anniversary was celebrated on 4 th December 2021 on Saturday, sowhatdaywilltheiranniversary be next year?",
    "options": [
      "Sunday",
      "Tuesday",
      "Thursday",
      "Saturday"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10848,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 57,
    "kind": "PYQ",
    "question": "Nalanda University built by the which of the following dynasties?",
    "options": [
      "Gupta Dynasty",
      "Chola Dynasty",
      "Kanva Dynasty",
      "ChalukyaDynasty"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10849,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 58,
    "kind": "PYQ",
    "question": "Which of the following seas has the highest salinity?",
    "options": [
      "Red sea",
      "Dead Sea",
      "Mediterranean Sea",
      "Black Sea"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10850,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 59,
    "kind": "PYQ",
    "question": "Recentlyaddedtothe Ramsar List, the Nagi and Nakti Bird sanctuaries are situated in which state?",
    "options": [
      "Uttar Pradesh",
      "Bihar",
      "Rajasthan",
      "Haryana"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10851,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 60,
    "kind": "PYQ",
    "question": "What percentage of posts in the Supreme Court Bar Association (SCBA) must be reserved for women according to the recent Supreme Court directive?",
    "options": [
      "25%",
      "40%",
      "33%",
      "50%"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10852,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 61,
    "kind": "PYQ",
    "question": "Under which ministry is the Namami Gange Programme implemented?",
    "options": [
      "Ministry of Environment, Forest, and Climate Change",
      "Ministry of Water Resources, River Development,andGangaRejuvenation",
      "Ministry of Urban Development",
      "Ministry of Jal Shakti"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10853,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 62,
    "kind": "PYQ",
    "question": "How many players can be on a basketball court?",
    "options": [
      "Four",
      "Five",
      "Six",
      "Seven"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10854,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 63,
    "kind": "PYQ",
    "question": "Which international alliance is heavily involved in the Orion 23 military exercise alongside the Indian Air Force?",
    "options": [
      "NATO",
      "OPEC",
      "BRICS",
      "ASEAN"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10855,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 64,
    "kind": "PYQ",
    "question": "Which among the following sectors includes the industries where finished products are made from natural materials?",
    "options": [
      "Primary Sector",
      "Secondary Sector",
      "Tertiary Sector",
      "Quaternary Sector"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10856,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 65,
    "kind": "PYQ",
    "question": "“Dunk” term is associated with which of the following sports?",
    "options": [
      "Table tennis",
      "Golf",
      "Volleyball",
      "Basketball"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10857,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 66,
    "kind": "PYQ",
    "question": "What is the cultivation of woody plants called?",
    "options": [
      "Sericulture",
      "Horticulture",
      "Viticulture",
      "Arboriculture"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10858,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 67,
    "kind": "PYQ",
    "question": "Windmillsprimarilyconvertwhichtypeof energy into which other type of energy?",
    "options": [
      "Kinetic energy into Electrical energy",
      "Solar energy into Thermal energy",
      "Mechanical energy into Chemical energy",
      "Potential energy into Nuclear energy"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10859,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 68,
    "kind": "PYQ",
    "question": "The 46 th Antarctic Treaty Consultative Meeting (ATCM) was organised in which of the following countries?",
    "options": [
      "Greenland",
      "Norway",
      "India",
      "Switzerland"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10860,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 69,
    "kind": "PYQ",
    "question": "Which of the following books was not written by an Indian author?",
    "options": [
      "The God of Small Things",
      "The White Tiger",
      "To Kill a Mockingbird",
      "Midnight’s Children"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10861,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 70,
    "kind": "PYQ",
    "question": "With reference to Ecosystem, consider the following statements: 1. Producer is a starting point of any Ecosystem. 2. Flow of nutrients in Ecosystem is cyclic. Which of the statements given above is/are correct?",
    "options": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10862,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 71,
    "kind": "PYQ",
    "question": "Which is the first state in India to impose an agriculture tax?",
    "options": [
      "Uttar Pradesh",
      "Bihar",
      "Madhya Pradesh",
      "Maharashtra"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10863,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 72,
    "kind": "PYQ",
    "question": "What is the length of the Atal Setu bridge in Maharashtra in kilometers?",
    "options": [
      "17.8 km",
      "18.8 km",
      "19.8 km",
      "21.8 km"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10864,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 73,
    "kind": "PYQ",
    "question": "What are the core values of the Indian Air Force (IAF)?",
    "options": [
      "Mission, Integrity, Excellence",
      "Touch the Sky with Glory",
      "Strength, Honor, Valor",
      "Service Before Self"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10865,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 74,
    "kind": "PYQ",
    "question": "INS Garuda is an Indian naval air station located in which Indian state?",
    "options": [
      "Tamil Nadu",
      "Kerala",
      "Karnataka",
      "Andhra Pradesh"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10866,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 75,
    "kind": "PYQ",
    "question": "“Sangeet Natak Akademi recognised Sattriya Nritya as one of the classical dance forms of India”, which among the following states represents the origin of the Sattriya Nritya dance form?",
    "options": [
      "Odisha",
      "Manipur",
      "Assam",
      "West Bengal"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10867,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 76,
    "kind": "PYQ",
    "question": "Identifythefigurewhichsatisfiesthesame condition of placement of dots as in given figure.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10868,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 77,
    "kind": "PYQ",
    "question": "In a certain code language, ‘SWISS’ is written as ‘HDRHH’, and ‘TABOO’ is written as ‘GZYLL’. How will ‘REHAB’ be written in that language?",
    "options": [
      "HHGAK",
      "IGASH",
      "IVSZY",
      "BAHRE"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10869,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 78,
    "kind": "PYQ",
    "question": "In a certain code language, “ADD” is written as “8” and “SUB” is written as “41”. How is “MUL” written in that code language?",
    "options": [
      "44",
      "45",
      "43",
      "42"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10870,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 79,
    "kind": "PYQ",
    "question": "If 23@5=56; 6@7=26; 5@2=14; then what is the value of 7 @ 5= ?",
    "options": [
      "26",
      "24",
      "19",
      "52"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10871,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 80,
    "kind": "PYQ",
    "question": "In a certain coded language, Red is called Blue, Blue is called Black, Black is called White, White is called Yellow, Yellow is called Pink, Pink is called Brown, and Brown is called Orange. What will be the name of the movie “Sky is Pink” in the same coded language?",
    "options": [
      "Sky is Yellow",
      "Sky is Orange",
      "Sky is White",
      "Sky is Brown"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10872,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 81,
    "kind": "PYQ",
    "question": "Between 2 and 3 o’clock, at what time will the hands of the clock coincide.",
    "options": [
      "2:10 10 11",
      "2:10 9 11",
      "2:10 8 11",
      "2:10 7 11"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10873,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 82,
    "kind": "PYQ",
    "question": "My parents’ wedding anniversary was celebrated on 4 th December 2021 on Saturday, sowhatdaywilltheiranniversary be next year? (a) Sunday (b) Tuesday (c) Thursday (d) Saturday 16 AFCAT Solved Papers & Practice Sets P W 83. Kaliyais 13th from the left side and Gabbar is 20 th from the right side in a row. They decided to interchange their positions, now Kaliya becomes 18 th from the left side. What will Gabbar’spositionfromtheright? (a) 22 (b) 24 (c) 25 (d) 26 84. Showing a man, a woman said, “his brother’s father is the only son of my grandfather”. How is the woman related to the man? (a) Aunt (b) Sister (c) Daughter (d) Mother 85. Select the Venndiagramthatbestillustrates the relationship between the following classes. Asia, India, Pakistan (a) (b) (c) (d) 86. Select the Venndiagramthatbestillustrates the relationship between the three given classes. Advocate, Males, Husband (a) (b) (c) (d) 87. In the given Venn diagram, the rectangle represents ‘women’, the pentagon represents ‘entrepreneurs’and the triangle represents ‘mothers’. The numbers given in the diagram represent the number of persons in that particular category. How many women are entrepreneurs but NOT mothers? (a) 21 (b) 74 (c) 50 (d) 46 88. Arrange these letters of each group to make a meaningful word and then find the odd one out. (a) RDAUSNO (b) EMOMCOROD (c) ANCEDOG (d) LARHSAM 89. If you arrange the following options, it will give you a meaningful word. Select the odd word from the given alternatives. (a) EEWRSTA (b) KCTAEJ (c) EECFEL (d) ENBIAE 90. Fourletter-clusters have been given, out of which three are alike in some manner and one is different. Select the letter-cluster that is different. (a) MN (b) GT (c) KP (d) L 91. In the following question, select the number which can be placed at the sign of question mark (?) from the given alternatives. 8 6 15 2 ? 5 96 2 60 2 120 6 (a) 3 (b) 4 (c) 8 (d) 14 92. In the following question, select the number which can be placed at the sign of question mark (?) from the given alternatives. 2 8 6 5 4 9 7 5 4 14 17 ? (a) 20 (b) 19 (c) 16 (d) 18 93. Select the option that is related to the third number in the same way as the second number is related to the first number and the sixth number is related to the fifth number. 21 : 112 :: 36 : ? :: 51 : 272 (a) 192 (b) 252 (c) 72 (d) 198 94. Select the option that is related to the fifth term in the same way as the second term is related to the first term and the fourth term is related to the third term. LOGO: PHPM:: MOCK: LDPN:: DEAR : ? (a) EFBS (b) SBFE (c) SCFE (d) SBEF 95. Select the related letter cluster from the given alternative. CFIL : ABCD :: ? : WXYZ (a) YBEH (b) DCBA (c) JHPS (d) XURO 96. Vilas went from his home to his college. He started his journey facing east. First, he went 2 km straight; then he turned to his right and went 3 km: finally, he turned left and walked 4 km to reach his college. To which direction is Vilas’s home located in relation to his college? (a) South-west (b) North-east (c) South-East (d) North-west 97. Select the number from among the given options that can replace the question mark (?) in the following series. 1, 6, 25, 76, ?, 154 (a) 153 (b) 134 (c) 164 (d) 123 98. Select the number from the given alternatives that can replace the question mark (?) in the following series. 20, 21, 25, 34, ?, 75 (a) 45 (b) 21 (c) 55 (d) 50 99. Which answer figure will complete the pattern in the question figure? (a) (b) (c) (d) 100. Which figure should replace the question mark (?)if the series were to be continued?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10874,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 83,
    "kind": "PYQ",
    "question": "Kaliyais 13th from the left side and Gabbar is 20 th from the right side in a row. They decided to interchange their positions, now Kaliya becomes 18 th from the left side. What will Gabbar’spositionfromtheright?",
    "options": [
      "22",
      "24",
      "25",
      "26"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10875,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 84,
    "kind": "PYQ",
    "question": "Showing a man, a woman said, “his brother’s father is the only son of my grandfather”. How is the woman related to the man?",
    "options": [
      "Aunt",
      "Sister",
      "Daughter",
      "Mother"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10876,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 85,
    "kind": "PYQ",
    "question": "Select the Venndiagramthatbestillustrates the relationship between the following classes. Asia, India, Pakistan",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10877,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 86,
    "kind": "PYQ",
    "question": "Select the Venndiagramthatbestillustrates the relationship between the three given classes. Advocate, Males, Husband",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10878,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 87,
    "kind": "PYQ",
    "question": "In the given Venn diagram, the rectangle represents ‘women’, the pentagon represents ‘entrepreneurs’and the triangle represents ‘mothers’. The numbers given in the diagram represent the number of persons in that particular category. How many women are entrepreneurs but NOT mothers?",
    "options": [
      "21",
      "74",
      "50",
      "46"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10879,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 88,
    "kind": "PYQ",
    "question": "Arrange these letters of each group to make a meaningful word and then find the odd one out.",
    "options": [
      "RDAUSNO",
      "EMOMCOROD",
      "ANCEDOG",
      "LARHSAM"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10880,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 89,
    "kind": "PYQ",
    "question": "If you arrange the following options, it will give you a meaningful word. Select the odd word from the given alternatives.",
    "options": [
      "EEWRSTA",
      "KCTAEJ",
      "EECFEL",
      "ENBIAE"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10881,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 90,
    "kind": "PYQ",
    "question": "Fourletter-clusters have been given, out of which three are alike in some manner and one is different. Select the letter-cluster that is different.",
    "options": [
      "MN",
      "GT",
      "KP",
      "L"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10882,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 91,
    "kind": "PYQ",
    "question": "In the following question, select the number which can be placed at the sign of question mark (?) from the given alternatives. 8 6 15 2 ? 5 96 2 60 2 120 6",
    "options": [
      "3",
      "4",
      "8",
      "14"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10883,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 92,
    "kind": "PYQ",
    "question": "In the following question, select the number which can be placed at the sign of question mark (?) from the given alternatives. 2 8 6 5 4 9 7 5 4 14 17 ?",
    "options": [
      "20",
      "19",
      "16",
      "18"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10884,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 93,
    "kind": "PYQ",
    "question": "Select the option that is related to the third number in the same way as the second number is related to the first number and the sixth number is related to the fifth number. 21 : 112 :: 36 : ? :: 51 : 272",
    "options": [
      "192",
      "252",
      "72",
      "198"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10885,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 94,
    "kind": "PYQ",
    "question": "Select the option that is related to the fifth term in the same way as the second term is related to the first term and the fourth term is related to the third term. LOGO: PHPM:: MOCK: LDPN:: DEAR : ?",
    "options": [
      "EFBS",
      "SBFE",
      "SCFE",
      "SBEF"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10886,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 95,
    "kind": "PYQ",
    "question": "Select the related letter cluster from the given alternative. CFIL : ABCD :: ? : WXYZ",
    "options": [
      "YBEH",
      "DCBA",
      "JHPS",
      "XURO"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10887,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 96,
    "kind": "PYQ",
    "question": "Vilas went from his home to his college. He started his journey facing east. First, he went 2 km straight; then he turned to his right and went 3 km: finally, he turned left and walked 4 km to reach his college. To which direction is Vilas’s home located in relation to his college?",
    "options": [
      "South-west",
      "North-east",
      "South-East",
      "North-west"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10888,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 97,
    "kind": "PYQ",
    "question": "Select the number from among the given options that can replace the question mark (?) in the following series. 1, 6, 25, 76, ?, 154",
    "options": [
      "153",
      "134",
      "164",
      "123"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10889,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 98,
    "kind": "PYQ",
    "question": "Select the number from the given alternatives that can replace the question mark (?) in the following series. 20, 21, 25, 34, ?, 75",
    "options": [
      "45",
      "21",
      "55",
      "50"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10890,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 99,
    "kind": "PYQ",
    "question": "Which answer figure will complete the pattern in the question figure?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10891,
    "topic": "Other sections",
    "source": "2024 II",
    "number": 100,
    "kind": "PYQ",
    "question": "Which figure should replace the question mark (?)if the series were to be continued?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  }
];
const questionSet12: AfcatQuestion[] = [
  {
    "id": 10892,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 1,
    "kind": "PYQ",
    "question": "Select the option that can be used as a one-word substitute for the given group of words: A person who has both introvert and extrovert qualities.",
    "options": [
      "Philanthropist",
      "Ambivert",
      "Altruist",
      "Misanthrope"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10893,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 2,
    "kind": "PYQ",
    "question": "Choose the word which is most opposite in meaning to “Malevolent”.",
    "options": [
      "Vindictive",
      "Benevolent",
      "Spiteful",
      "Malicious"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10894,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 3,
    "kind": "PYQ",
    "question": "Choose the option that best explains the meaning of the idiom: “To take/carry coal to Newcastle”",
    "options": [
      "To engage in a profitable business",
      "To do something superfluous or unnecessary",
      "To take risk in a dangerous place",
      "To supply a scarce commodity"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10895,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 4,
    "kind": "PYQ",
    "question": "Choose the option that best explains the meaning of the idiom: “To throw up the sponge”",
    "options": [
      "To surrender or give up a contest",
      "To insult an opponent",
      "To hide one’s true feelings",
      "To celebrate a victory"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10896,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 5,
    "kind": "PYQ",
    "question": "Select the option that can be used as a one-word substitute for the given group of words: A person who is fearless and adventurous is called –",
    "options": [
      "Pusillanimous",
      "Intrepid",
      "Timorous",
      "Diffident"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10897,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 6,
    "kind": "PYQ",
    "question": "Choose the word which is the most appropriate synonym of “Quash”.",
    "options": [
      "Perpetuate",
      "Nullify",
      "Substantiate",
      "Endorse"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10898,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 7,
    "kind": "PYQ",
    "question": "Spot the error in the following sentence: The two (A)/ brother in laws (B)/ attended the wedding ceremony together. (C)/ No error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10899,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 8,
    "kind": "PYQ",
    "question": "Select the option that can be used as a one-word substitute for the given group of words: An act of violating or showing disrespect towards something sacred or holy is called–",
    "options": [
      "Heresy",
      "Sacrilege",
      "Discrimination",
      "Defamation"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10900,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 9,
    "kind": "PYQ",
    "question": "Choose the synonym of “Cognoscenti”",
    "options": [
      "Connoisseurs",
      "Novices",
      "Laymen",
      "Amateurs"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10901,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 10,
    "kind": "PYQ",
    "question": "Choose the word which is the most appropriate synonym of “Reckless”.",
    "options": [
      "Rash",
      "Prudent",
      "Circumspect",
      "Wary Directions (11-15): Read the following passage and answer the given questions. The concept of zero, often taken for granted in modern mathematics, is a relatively recent intellectual achievement in the long history of human civilization. While ancient cultures like the Babylonians used a placeholder symbol to indicate an empty position in their sexagesimal system, this was not equivalent to our modern notionofzeroasanumber.Thetruemathematical zero, representing both “nothingness” and functioning as an independent number with arithmeticproperties,wasfirstdevelopedinIndia around the 5th century CE. The Indian scholar Brahmagupta formalized rules for arithmetic involving zero, including addition, subtraction, and multiplication, though he struggled with division by zero. From India, the idea spread to the Islamic world, where scholars translated and expanded upon Indian texts, integrating zero into the Arabic numeralsystem.TheArabicterm“ ifr,”meaning empty, eventually evolved into the word “zero” inEuropeanlanguages.Bythe12thcentury,with thetranslationofArabicmathematicalworksinto Latin,zeroenteredEuropeanthought,profoundly transforming mathematics, commerce, and science. Zero’s adoption met resistance in Europe; it was considered mysterious and even dangerous, partlybecauseitwaslinkedtoArabiccultureand partly because its abstraction defied common sense. Yet, once fully accepted, zero became indispensable,enablingadvancementsinalgebra, calculus, and eventually, modern computing. Thus, what began as a humble placeholder evolved into a cornerstone of human intellectual progress."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10902,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 11,
    "kind": "PYQ",
    "question": "The Babylonians’use of zero was primarily as:",
    "options": [
      "Atrue number with independent value",
      "Aplaceholder in positional notation",
      "Asymbol of infinity",
      "Arepresentation of division by zero"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10903,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 12,
    "kind": "PYQ",
    "question": "Who is credited with formalizing the arithmetic rules of zero?",
    "options": [
      "Aryabhata",
      "Euclid",
      "Brahmagupta",
      "Al-Khwarizmi"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10904,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 13,
    "kind": "PYQ",
    "question": "The word “zero” in European languages evolved from:",
    "options": [
      "Latin “nihil”",
      "Greek “kenon”",
      "Arabic “ ifr”",
      "Sanskrit “shunya”"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10905,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 14,
    "kind": "PYQ",
    "question": "Resistancetozeroinmedieval Europewas due to:",
    "options": [
      "Lack of translation of Indian texts",
      "Its association withArabic culture and abstract nature",
      "Itsinabilitytobeusedinmultiplication",
      "The prohibition of symbols in mathematics"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10906,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 15,
    "kind": "PYQ",
    "question": "According to the passage, zero’sacceptance was crucial in the advancement of:",
    "options": [
      "Geometry and Trigonometry",
      "Algebra, Calculus, and Computing",
      "Astronomy andArchitecture",
      "Literature and Philosophy Directions (16-18) Read the following passage and answer the given questions. Thefollowingquestionconsistsofanincomplete sentence or a sentence which is split into four parts. All four parts are jumbled up and are named as P, Q, R and S. These four parts are not given in their proper order.Arrange the jumbled parts of the sentence and find out which of the four combinations from the given options will correctly complete the sentence."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10907,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 16,
    "kind": "PYQ",
    "question": "India has been a land ________________ than the warrior or the administrator. P: but in the sense that learning has always been very highly valued Q: not indeed, in the sense that education has been universal 2 AFCAT Solved Papers & Practice Sets P W R: and the learned man has been held in higher esteem S: of learning throughout the ages, (a) SPRQ (b) RQPS (c) RSQP (d) SQPR 17. While the recent ________________. P: century show that the June rainfall is Q: \u0007 of a drought, India’s rainfall data for over a R: rain may have soothed concerns S: no predictor of the monsoon’s outcome (a) PSRQ (b) RQPS (c) PQRS (d) RSPQ 18. For some people patriotism ___________ as much as to any one country. P: today man belongs to the whole world Q: should be condemned because R: type of patriotism is an evil and it S: means hatred for other countries, but this (a) SRQP (b) PQSR (c) RSPQ (d) QPSR Directions (19-21): Read the following passage and answer the given questions. In the following question, there is a related pair of words given. Each pair is followed by four other pairs of words. Choose the pair from the given option that best expresses the relationship like the original pair. 19. Bee : Honey :: Cow : ____ (a) Grass (b) Milk (c) Horns (d) Farm 20. Oven : Bake :: Knife : ____ (a) Slice (b) Cook (c) Kitchen (d) Heat 21. Finger : Hand :: Leaf : ____ (a) Plant (b) Branch (c) Tree (d) Flower Directions (22-24): Read the following passage and answer the given questions. Each item in this section has a sentence with three parts (A),(B), and (C). Read each sentence to find out whether there is any error in any underlined part and indicate your response on the answer sheet against the corresponding letter, i.e., (A) or (B) or (C). If you find no error, your response should be indicated as (D). 22. Tenkilometers (A)/are along distance (B)/ to walk on foot. (C)/ No error (D) (a) A (b) B (c) C (d) D 23. Neitherofthestudents (A)/have completed (B)/ the assignment yet. (C)/ No error (D) (a) A (b) B (c) C (d) D 24. She did not know (A)/ to whom should she (B)/ address the letter. (C)/ No error (D) (a) A (b) B (c) C (d) D Directions (25-27): Each of the following sentences in this section has a blank space and four words are given after the sentence. Select whichever word you consider most appropriate for the blank space and indicate your response on the Answer Sheet accordingly. 25. The judge remained completely _____ while giving his verdict. (a) impartial (b) biased (c) emotional (d) hesitant 26. Hardly _____ the train left the platform when it began to rain heavily. (a) has (b) will (c) had (d) does 27. During his visit to the museum, he ________ some rare paintings of the Mughal period. (a) came across (b) came by (c) came out (d) came into Directions (28-30): Read the following passage and answer the given questions in the blanks given in the passage with a proper words: Most of our food comes from agriculture, so we tend to believe that it is independent of natural biota. This is not true. In nature, both plants and animals ________(1)_______ to the rigours of natural selection. Only the fittest survive. Consequently, wild populations have numerous traits for competitiveness, resistance to parasites, ______(2)______ to adverse conditions, and other aspects of vigour. In contrast, populations grown for many generations under the pampered conditions of agriculture tend to lose these traits, because they are selected for production, not resilience. For example, a high-producing plant that lacks resistance to drought is ______ (3)______ and the resistance to drought is ignored. Also, in the process of breeding plants for maximum production, all genetic variation is eliminated. 28. What will come in blank (1)? (a) had been continuously subjected (b) will be continuously subject (c) continuously subjected (d) are continuously subjected 29. What will come in blank (2)? (a) withdrawal (b) tolerance (c) adaptable (d) compliance 30. What will come in blank (3)? (a) heated (b) irrigated (c) showered (d) deserted General Awareness 31. The languages used in the inscriptions of Ashoka is: (a) Sanskrit (b) Prakrit (c) Pali (d) Hindi 32. Consider the following statements regarding the Nidhi Scheme: 1. \u0007 The scheme was launched in 2014 by the Ministry of Human Resource Development. 2. \u0007 It aims to support higher education institutions to set up start-ups through incubation and innovation. 3. \u0007 The full form of NIDHI is National Initiative for Developing and Harnessing Innovations. 4. \u0007 The scheme is implemented by the Department of Science & Technology. Which of the above statements is/are correct? (a) 1, 2 and 3 (b) 1, 3 and 4 (c) 2, 3 and 4 (d) 1, 2, 3 and 4 33. The Rail One App, launched by Indian Railways in 2025, primarily aims to: (a) Provide passengers with a single- window platform for integrated services. (b) Replacethe IRCT Ce-ticketingwebsite completely. (c) Facilitate only freight and cargo tracking. (d) Operate as an exclusive platform for railway staff communication. 34. General Bipin Rawat, the first Chief of Defence Staff (CDS) of India, was commissioned into which regiment of the Indian Army? (a) Rajput Regiment (b) Gorkha Rifles (c) Sikh Regiment (d) Jat Regiment 35. Which of the following is the primary cause of acid rain formation? (a) Carbon monoxide emissions (b) Deforestation (c) Sulfur dioxide and nitrogen oxides emissions (d) Ozone depletion 36. Which Indian writer was awarded the International Booker Prize for the year 2025? (a) Girish Karnad (b) Geetanjali Sri (c) Banu Mushtaq (d) K. Shivaram Karanth 37. Exercise PRALAY was carried out by which armed force?",
    "options": [
      "IndianArmy",
      "Indian Navy",
      "IndianAir Force",
      "Indian Coast Guard"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10908,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 17,
    "kind": "PYQ",
    "question": "While the recent ________________. P: century show that the June rainfall is Q: \u0007 of a drought, India’s rainfall data for over a R: rain may have soothed concerns S: no predictor of the monsoon’s outcome",
    "options": [
      "PSRQ",
      "RQPS",
      "PQRS",
      "RSPQ"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10909,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 18,
    "kind": "PYQ",
    "question": "For some people patriotism ___________ as much as to any one country. P: today man belongs to the whole world Q: should be condemned because R: type of patriotism is an evil and it S: means hatred for other countries, but this",
    "options": [
      "SRQP",
      "PQSR",
      "RSPQ",
      "QPSR Directions (19-21): Read the following passage and answer the given questions. In the following question, there is a related pair of words given. Each pair is followed by four other pairs of words. Choose the pair from the given option that best expresses the relationship like the original pair."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10910,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 19,
    "kind": "PYQ",
    "question": "Bee : Honey :: Cow : ____",
    "options": [
      "Grass",
      "Milk",
      "Horns",
      "Farm"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10911,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 20,
    "kind": "PYQ",
    "question": "Oven : Bake :: Knife : ____",
    "options": [
      "Slice",
      "Cook",
      "Kitchen",
      "Heat"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10912,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 21,
    "kind": "PYQ",
    "question": "Finger : Hand :: Leaf : ____ (a) Plant (b) Branch (c) Tree (d) Flower Directions (22-24): Read the following passage and answer the given questions. Each item in this section has a sentence with three parts (A),(B), and (C). Read each sentence to find out whether there is any error in any underlined part and indicate your response on the answer sheet against the corresponding letter, i.e.,",
    "options": [
      "or",
      "or",
      ". If you find no error, your response should be indicated as",
      "."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10913,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 22,
    "kind": "PYQ",
    "question": "Tenkilometers (A)/are along distance (B)/ to walk on foot. (C)/ No error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10914,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 23,
    "kind": "PYQ",
    "question": "Neitherofthestudents (A)/have completed (B)/ the assignment yet. (C)/ No error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10915,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 24,
    "kind": "PYQ",
    "question": "She did not know (A)/ to whom should she (B)/ address the letter. (C)/ No error (D)",
    "options": [
      "A",
      "B",
      "C",
      "D Directions (25-27):Each of the following sentences in this section has a blank space and four words are given after the sentence. Select whichever word you consider most appropriate for the blank space and indicate your response on theAnswer Sheet accordingly."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10916,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 25,
    "kind": "PYQ",
    "question": "The judge remained completely _____ while giving his verdict.",
    "options": [
      "impartial",
      "biased",
      "emotional",
      "hesitant"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10917,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 26,
    "kind": "PYQ",
    "question": "Hardly _____ the train left the platform when it began to rain heavily.",
    "options": [
      "has",
      "will",
      "had",
      "does"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10918,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 27,
    "kind": "PYQ",
    "question": "During his visit to the museum, he ________ some rare paintings of the Mughal period.",
    "options": [
      "came across",
      "came by",
      "came out",
      "came into Directions (28-30): Read the following passage and answer the given questions in the blanks given in the passage with a proper words: Most of our food comes from agriculture, so we tend to believe that it is independent of natural biota. This is not true. In nature, both plants and animals ________(1)_______ to the rigours of natural selection. Only the fittest survive. Consequently, wild populations have numerous traitsforcompetitiveness,resistancetoparasites, ______(2)______ to adverse conditions, and other aspects of vigour. In contrast, populations grownformanygenerationsunderthepampered conditions of agriculture tend to lose these traits, because they are selected for production, not resilience. For example, a high-producing plant that lacks resistance to drought is ______ (3)______ and the resistance to drought is ignored. Also, in the process of breeding plants for maximum production, all genetic variation is eliminated."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10919,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 28,
    "kind": "PYQ",
    "question": "What will come in blank (1)?",
    "options": [
      "had been continuously subjected",
      "will be continuously subject",
      "continuously subjected",
      "are continuously subjected"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10920,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 29,
    "kind": "PYQ",
    "question": "What will come in blank (2)?",
    "options": [
      "withdrawal",
      "tolerance",
      "adaptable",
      "compliance"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10921,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 30,
    "kind": "PYQ",
    "question": "What will come in blank (3)?",
    "options": [
      "heated",
      "irrigated",
      "showered",
      "deserted"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10922,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 31,
    "kind": "PYQ",
    "question": "The languages used in the inscriptions of Ashoka is:",
    "options": [
      "Sanskrit",
      "Prakrit",
      "Pali",
      "Hindi"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10923,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 32,
    "kind": "PYQ",
    "question": "Consider the following statements regarding the Nidhi Scheme: 1. \u0007 The scheme was launched in 2014 by the Ministry of Human Resource Development. 2. \u0007 It aims to support higher education institutions to set up start-ups through incubation and innovation. 3. \u0007 The full form of NIDHI is National Initiative for Developing and Harnessing Innovations. 4. \u0007 The scheme is implemented by the Department of Science & Technology. Which of the above statements is/are correct?",
    "options": [
      "1, 2 and 3",
      "1, 3 and 4",
      "2, 3 and 4",
      "1, 2, 3 and 4"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10924,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 33,
    "kind": "PYQ",
    "question": "The Rail One App, launched by Indian Railways in 2025, primarily aims to:",
    "options": [
      "Provide passengers with a single- window platform for integrated services.",
      "ReplacetheIRCTCe-ticketingwebsite completely.",
      "Facilitate only freight and cargo tracking.",
      "Operate as an exclusive platform for railway staff communication."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10925,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 34,
    "kind": "PYQ",
    "question": "General Bipin Rawat, the first Chief of Defence Staff (CDS) of India, was commissioned into which regiment of the Indian Army?",
    "options": [
      "Rajput Regiment",
      "Gorkha Rifles",
      "Sikh Regiment",
      "Jat Regiment"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10926,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 35,
    "kind": "PYQ",
    "question": "Which of the following is the primary cause of acid rain formation?",
    "options": [
      "Carbon monoxide emissions",
      "Deforestation",
      "Sulfur dioxide and nitrogen oxides emissions",
      "Ozone depletion"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10927,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 36,
    "kind": "PYQ",
    "question": "Which Indian writer was awarded the International Booker Prize for the year 2025?",
    "options": [
      "Girish Karnad",
      "Geetanjali Sri",
      "Banu Mushtaq",
      "K. Shivaram Karanth"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10928,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 37,
    "kind": "PYQ",
    "question": "Exercise PRALAY was carried out by which armed force? (a) Indian Army (b) Indian Navy (c) Indian Air Force (d) Indian Coast Guard 3 AFCAT Solved Paper-II 2025 38. Project 75, under which India is constructing Scorpene–class submarines, is being executed by which company? (a) Hindustan Aeronautics Limited (HAL) (b) Mazagon Dock Shipbuilders Limited (MDL) (c) Bharat Electronics Limited (BEL) (d) Garden Reach Shipbuilders & Engineers (GRSE) 39. Which rocket is used to launch the Axiom Mission 4(Ax-4)to the International Space Station? (a) PSLV (b) GSLV Mk III (c) Ariane 5 (d) Falcon 9 Block 5 40. Recently launched, which among the following was the purpose of ‘Operation Sindhu’? (a) To send relief material to flood affected areas. (b) To protect the sea coasts. (c) To hold peace talks in Afghanistan. (d) To safely evacuate Indians stranded in Iran. 41. Who established the Archaeological Survey of India (ASI)? (a) Lord Dalhousie (b) Sir Alexander Cunningham (c) Lord Curzon (d) James Prinsep 42. With reference to the “DAKSH” portal, consider the following statements: 1. \u0007 The portal was launched by the Reserve Bank of India. 2. \u0007‘DAKSH’stands for the Reserve Bank’s Advanced Supervisory Monitoring System. 3. \u0007 It is a web-based workflow application for monitoring compliance requirements of supervised entities. Which of the statements given above is/ are correct? (a) 1 and 2 only (b) 2 and 3 only (c) 1 and 3 only (d) 1, 2 and 3 43. What is the primary aim of the“100 Million for 100 Million” campaign launched in 2016? (a) To provide free meals to 100 million children worldwide (b) To mobilize 100 million youth to support 100 million children denied basic rights and freedom (c) To vaccinate 100 million children against deadly diseases (d) To build schools for 100 million poor children 44. Who is known as the “Father of the Lok Sabha”? (a) Ganesh Vasudev Mavalankar (b) Hukam Singh (c) Ananthasayanam Ayyangar (d) N. Sanjiva Reddy 45. The working principle of washing machine is– (a) Centrifugation (b) reverse osmosis (c) dialysis (d) diffusion 46. Cumulonimbus clouds are typically associated with which type of weather? (a) Fair weather (b) Thunderstorms (c) Drizzle (d) Fog 47. What was the position of the Indian football team in the 1956 Melbourne Olympics? (a) 1 st (b) 2 nd (c) 3 rd (d) 4 th 48. With reference to isotopes, isobars, and isotones, consider the following statements: 1. \u0007 Isotopes have the same atomic number but different mass numbers. 2. \u0007 Isobars have the same number of neutrons but different atomic numbers. 3. \u0007 Isotones have the same number of neutrons but different atomic and mass numbers. Which of the statements given above is/ are correct? (a) 1 and 2 only (b) 1 and 3 only (c) 2 and 3 only (d) 1, 2 and 3 49. The Pechorasurface-to-air missile system, currently in service with the Indian Air Force, was originally developed by which country? (a) United States of America (b) Israel (c) Russia (former Soviet Union) (d) France 50. The Subroto Cup was started in which year? (a) 1949 (b) 1958 (c) 1960 (d) 1965 51. Who persuaded Mahatma Gandhi to come to Champaran to take up the cause of exploited indigo planters? (a) Bal Gangadhar Tilak (b) Raj Kumar Shukla (c) Gopal Krishna Gokhale (d) A chary a J.B. Kripalani 52. Considerthefollowingstatementsregarding the DIKSHA (Digital Infrastructure for Knowledge Sharing) Scheme: 1. \u0007 It is a national platform developed by the Ministry of Education to provide digital resources for school education. 2. \u0007 It provides e-content and QR-coded Energised Textbooks (ET Bs) for teachers and students across states and U Ts. Which of the above statements is/are correct? (a) 1 only (b) 2 only (c) Both 1 and 2 (d) Neither 1 nor 2 53. Which of the following reactions involves a chain reaction mechanism that starts with a ketone group? (a) Aldol condensation (b) Wolff–Kishner reduction (c) Base-catalyzed haloform reaction (d) Tollen’s test 54. With reference to Biomagnification, consider the following statements: 1. \u0007 Biomagnification refers to the increase in the concentration of a toxic substance at successive trophic levels in a food chain. 2. \u0007 Water-soluble pollutants are more likely to undergo biomagnification than fat- soluble pollutants. 3. \u0007 Top carnivores are generally the most affected organisms in a food chain due to biomagnification. Which of the statements given above is/ are correct? (a) 1 and 2 only (b) 1 and 3 only (c) 2 and 3 only (d) 1, 2 and 3 55. Which of the following features best describes the Nirbhay missile? (a) Ballistic missile (b) Cruise missile (c) Anti-tank missile (d) Surface-to-air missile Numerical Ability 56. If the simple interest (SI) on a sum of money for 2 years at a rate of 5% per annum is `6000, what will be the compound interest (CI) on the same sum, at the same rate and time? (a) `6150 (b) `6000 (c) `5250 (d) `3150 57. 1234567891011121314151617181920 divided by 16 then remainder is? (a) 4 (b) 2 (c) 6 (d) 0 58. In a box 3 yellow balls,5 red balls,4 green balls are there. If 3 balls are taken out randomly then what is the probability of getting 2 green balls?",
    "options": [
      "4 15",
      "12 55",
      "8 15",
      "2 7"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10929,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 38,
    "kind": "PYQ",
    "question": "Project 75, under which India is constructing Scorpene–class submarines, is being executed by which company?",
    "options": [
      "HindustanAeronauticsLimited(HAL)",
      "Mazagon Dock Shipbuilders Limited (MDL)",
      "Bharat Electronics Limited (BEL)",
      "Garden Reach Shipbuilders & Engineers (GRSE)"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10930,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 39,
    "kind": "PYQ",
    "question": "Which rocket is used to launch the Axiom Mission 4(Ax-4)to the International Space Station?",
    "options": [
      "PSLV",
      "GSLV Mk III",
      "Ariane 5",
      "Falcon9Block5"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10931,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 40,
    "kind": "PYQ",
    "question": "Recently launched, which among the following was the purpose of ‘Operation Sindhu’?",
    "options": [
      "Tosendreliefmaterialtofloodaffected areas.",
      "To protect the sea coasts.",
      "To hold peace talks inAfghanistan.",
      "To safely evacuate Indians stranded in Iran."
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10932,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 41,
    "kind": "PYQ",
    "question": "Who established the Archaeological Survey of India (ASI)?",
    "options": [
      "Lord Dalhousie",
      "SirAlexander Cunningham",
      "Lord Curzon",
      "James Prinsep"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10933,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 42,
    "kind": "PYQ",
    "question": "With reference to the “DAKSH” portal, consider the following statements: 1. \u0007 The portal was launched by the Reserve Bank of India. 2. \u0007‘DAKSH’stands for the Reserve Bank’s Advanced Supervisory Monitoring System. 3. \u0007 It is a web-based workflow application for monitoring compliance requirements of supervised entities. Which of the statements given above is/ are correct?",
    "options": [
      "1 and 2 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10934,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 43,
    "kind": "PYQ",
    "question": "What is the primary aim of the“100 Million for 100 Million” campaign launched in 2016?",
    "options": [
      "To provide free meals to 100 million children worldwide",
      "To mobilize 100 million youth to support 100 million children denied basic rights and freedom",
      "To vaccinate 100 million children against deadly diseases",
      "To build schools for 100 million poor children"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10935,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 44,
    "kind": "PYQ",
    "question": "Who is known as the “Father of the Lok Sabha”?",
    "options": [
      "Ganesh Vasudev Mavalankar",
      "Hukam Singh",
      "AnanthasayanamAyyangar",
      "N. Sanjiva Reddy"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10936,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 45,
    "kind": "PYQ",
    "question": "The working principle of washing machine is–",
    "options": [
      "Centrifugation",
      "reverse osmosis",
      "dialysis",
      "diffusion"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10937,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 46,
    "kind": "PYQ",
    "question": "Cumulonimbus clouds are typically associated with which type of weather?",
    "options": [
      "Fair weather",
      "Thunderstorms",
      "Drizzle",
      "Fog"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10938,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 47,
    "kind": "PYQ",
    "question": "What was the position of the Indian football team in the 1956 Melbourne Olympics?",
    "options": [
      "1st",
      "2nd",
      "3rd",
      "4th"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10939,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 48,
    "kind": "PYQ",
    "question": "With reference to isotopes, isobars, and isotones, consider the following statements: 1. \u0007 Isotopes have the same atomic number but different mass numbers. 2. \u0007 Isobars have the same number of neutrons but different atomic numbers. 3. \u0007 Isotones have the same number of neutrons but different atomic and mass numbers. Which of the statements given above is/ are correct?",
    "options": [
      "1 and 2 only",
      "1 and 3 only",
      "2 and 3 only",
      "1, 2 and 3"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10940,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 49,
    "kind": "PYQ",
    "question": "The Pechorasurface-to-air missile system, currently in service with the Indian Air Force, was originally developed by which country?",
    "options": [
      "United States ofAmerica",
      "Israel",
      "Russia (former Soviet Union)",
      "France"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10941,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 50,
    "kind": "PYQ",
    "question": "The Subroto Cup was started in which year?",
    "options": [
      "1949",
      "1958",
      "1960",
      "1965"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10942,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 51,
    "kind": "PYQ",
    "question": "Who persuaded Mahatma Gandhi to come to Champaran to take up the cause of exploited indigo planters?",
    "options": [
      "Bal Gangadhar Tilak",
      "Raj Kumar Shukla",
      "Gopal Krishna Gokhale",
      "Acharya J.B. Kripalani"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10943,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 52,
    "kind": "PYQ",
    "question": "Considerthefollowingstatementsregarding the DIKSHA (Digital Infrastructure for Knowledge Sharing) Scheme: 1. \u0007 It is a national platform developed by the Ministry of Education to provide digital resources for school education. 2. \u0007 It provides e-content and QR-coded Energised Textbooks (ET Bs) for teachers and students across states and U Ts. Which of the above statements is/are correct?",
    "options": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10944,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 53,
    "kind": "PYQ",
    "question": "Which of the following reactions involves a chain reaction mechanism that starts with a ketone group?",
    "options": [
      "Aldol condensation",
      "Wolff–Kishner reduction",
      "Base-catalyzed haloform reaction",
      "Tollen’s test"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10945,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 54,
    "kind": "PYQ",
    "question": "With reference to Biomagnification, consider the following statements: 1. \u0007 Biomagnification refers to the increase in the concentration of a toxic substance at successive trophic levels in a food chain. 2. \u0007 Water-soluble pollutants are more likely to undergo biomagnification than fat- soluble pollutants. 3. \u0007 Top carnivores are generally the most affected organisms in a food chain due to biomagnification. Which of the statements given above is/ are correct?",
    "options": [
      "1 and 2 only",
      "1 and 3 only",
      "2 and 3 only",
      "1, 2 and 3"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10946,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 55,
    "kind": "PYQ",
    "question": "Which of the following features best describes the Nirbhay missile?",
    "options": [
      "Ballistic missile",
      "Cruise missile",
      "Anti-tank missile",
      "Surface-to-air missile"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 102,
    "topic": "Simple and Compound Interest",
    "source": "2025 II Shift 1",
    "number": 56,
    "kind": "PYQ",
    "question": "If the simple interest (SI) on a sum of money for 2 years at a rate of 5% per annum is `6000, what will be the compound interest (CI) on the same sum, at the same rate and time?",
    "options": [
      "`6150",
      "`6000",
      "`5250",
      "`3150"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 103,
    "topic": "Number System and Divisibility",
    "source": "2025 II Shift 1",
    "number": 57,
    "kind": "PYQ",
    "question": "1234567891011121314151617181920 divided by 16 then remainder is?",
    "options": [
      "4",
      "2",
      "6",
      "0"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 302,
    "topic": "Probability",
    "source": "2025 II Shift 1",
    "number": 58,
    "kind": "PYQ",
    "question": "In a box 3 yellow balls,5 red balls,4 green balls are there. If 3 balls are taken out randomly then what is the probability of getting 2 green balls?",
    "options": [
      "4 15",
      "12 55",
      "8 15",
      "2 7 4 AFCAT"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 303,
    "topic": "Mensuration",
    "source": "2025 II Shift 1",
    "number": 59,
    "kind": "PYQ",
    "question": "The area of the floor of a rectangular hall of length 40 m is 960 m². Carpets of size 6 m × 4 m are available. Then, how many carpets are required to cover the hall?",
    "options": [
      "20",
      "30",
      "40",
      "45"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 104,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 60,
    "kind": "PYQ",
    "question": "A person travels a certain distance at 3 km/ hrandreaches 15 minutes late. If he travels at 4 km/hr, he reaches 15 minutes earlier. The distance he has to travel is",
    "options": [
      "4.5 km",
      "6 km",
      "7.2 km",
      "12 km"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 105,
    "topic": "Mensuration",
    "source": "2025 II Shift 1",
    "number": 61,
    "kind": "PYQ",
    "question": "A rectangular sheet has a length of 30 cm and a breadth of 15 cm. A margin of 2.5 cm from the length side and 1.5 cm from the breadth side is cut out on all sides. What percentage of the original area is left for writing?",
    "options": [
      "66.66%",
      "50%",
      "80%",
      "75%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 106,
    "topic": "Percentage",
    "source": "2025 II Shift 1",
    "number": 62,
    "kind": "PYQ",
    "question": "Ram and Shyam weight ratio is 6 : 5. After 2 months Ram’s weight increases by 20% and overall average weight increase by 15%. By what percentage is Shyam’s weight increased?",
    "options": [
      "12%",
      "9%",
      "10%",
      "15%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 107,
    "topic": "Mixture and Alligation",
    "source": "2025 II Shift 1",
    "number": 63,
    "kind": "PYQ",
    "question": "2 mixtures of milk and water are given. One is 8 litrehas 2 litrewaterwhileanother mixture is 14 litre with ratio of milk and water 6 : 1.After mixing both find ratio of water to milk in a new mixture.",
    "options": [
      "2 : 9",
      "2 : 7",
      "5 : 7",
      "7 : 5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 108,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 64,
    "kind": "PYQ",
    "question": "Pcalculateshisprofit% on cost price while Q calculates his profit % on the selling price. They find that the difference in their profits is `600. If the selling price of both the men are the same, Q gets 50% profit and P gets 40% profit. Find their selling price.",
    "options": [
      "`3600",
      "`2500",
      "`2000",
      "`2800"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 109,
    "topic": "Problems on Ages",
    "source": "2025 II Shift 1",
    "number": 65,
    "kind": "PYQ",
    "question": "8 years ago a family of 5 members had an average age of 25 years. Since then, two children have been born with an age difference of 4 years. Currently, the average age of the family remains the same. What is the age of the youngest child?",
    "options": [
      "6 years",
      "3 years",
      "2 years",
      "5 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 110,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 66,
    "kind": "PYQ",
    "question": "A truck travelling at 70 kilometresperhour uses 30% more diesel to travel a certain distance than it does when it travels at the speed of 50 kilometres per hour. If the truck can travel 19.5 kilometres on a litre of diesel at 50 kilometres per hour, then how far can the truck travel on 10 litres of diesel at a speed of 70 kilometresperhour?",
    "options": [
      "150 km",
      "200 km",
      "250 km",
      "300 km"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 111,
    "topic": "Clocks",
    "source": "2025 II Shift 1",
    "number": 67,
    "kind": "PYQ",
    "question": "At what time between 2 and 3 o’clock will the minute hand be exactly 1 minute space ahead of the hour hand?",
    "options": [
      "2:12",
      "2:15",
      "2:13",
      "2:14"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 112,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 68,
    "kind": "PYQ",
    "question": "Suppose, C 1, C 2, C 3, C 4, and C 5 are five companies. The profits made by C 1, C 2 and C 3 are in the ratio 9 : 10 : 8 while the profits made by C 2, C 4 and C 5 are in the ratio 18 : 19 : 20. If C 5 has made a profit of `19 crore more than C 1, then the total profit (in `.) made by all five companies is",
    "options": [
      "441 cr",
      "444 cr",
      "438 cr",
      "435 cr"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 113,
    "topic": "Problems on Ages",
    "source": "2025 II Shift 1",
    "number": 69,
    "kind": "PYQ",
    "question": "15 years ago the average age of a family of 4 members was 40 years, and during 15 years 2 children born but the average age remain same. If the older child is 8 years older than younger one then find the ratio of ages of both child.",
    "options": [
      "7:3",
      "8:5",
      "5:3",
      "3:2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 304,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 70,
    "kind": "PYQ",
    "question": "Rakesh and Ramesh both sell an article at the same selling price. Ramesh calculates profit on cost price i.e., 25% while Rakesh calculates profit on selling price i.e., 25%. If the difference in their profit is`100.Find the selling price?",
    "options": [
      "` 3000",
      "` 2000",
      "` 4000",
      "` 1000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 305,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 71,
    "kind": "PYQ",
    "question": "A person read 18 books in 2 3 days. How many books he can read in 1 4 days?",
    "options": [
      "5",
      "4",
      "27 4",
      "15 7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 306,
    "topic": "Boats and Streams",
    "source": "2025 II Shift 1",
    "number": 72,
    "kind": "PYQ",
    "question": "A boat goes 140 km upstream in 7 hours and a distance of 210 km downstream in 7 hours. Find the speed of the boat in still water.",
    "options": [
      "30 km/h",
      "25 km/h",
      "20 km/h",
      "24 km/h"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 307,
    "topic": "Mensuration",
    "source": "2025 II Shift 1",
    "number": 73,
    "kind": "PYQ",
    "question": "A circle of radius 21 cm is converted into a rectangle. If the length and breadth are in the ratio 6:5, find the area of the rectangle.",
    "options": [
      "1124 cm2",
      "1056 cm2",
      "1024 cm2",
      "1080 cm2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 308,
    "topic": "Percentage",
    "source": "2025 II Shift 1",
    "number": 74,
    "kind": "PYQ",
    "question": "Whatwillbethevalueofxinthefollowing? 3 1225 343 ÷ × 45% of 760 = x × 66.67% of 45",
    "options": [
      "48",
      "50",
      "57",
      "64"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 309,
    "topic": "Time and Work",
    "source": "2025 II Shift 1",
    "number": 75,
    "kind": "PYQ",
    "question": "A and B undertook a work for ` 4000. A alone can do that work in 20 days and B alone can do the same work in 30 days. If they work together, then what will be the difference in the amount they receive?",
    "options": [
      "` 800",
      "` 1050",
      "` 900",
      "` 880"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 4
  },
  {
    "id": 10947,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 76,
    "kind": "PYQ",
    "question": "At what time between 3 and 4 o’clock is the minute hand 7 minute ahead the hour hand?",
    "options": [
      "3:12",
      "3:24",
      "3:30",
      "3:42"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10948,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 77,
    "kind": "PYQ",
    "question": "Find the Next Set ST, ND, RD, TH, ?",
    "options": [
      "TH",
      "HT",
      "TN",
      "NT"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10949,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 78,
    "kind": "PYQ",
    "question": "From the following questions, choose the figure that best depicts the relationship between the three objects? River water, Liquid, Milk",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10950,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 79,
    "kind": "PYQ",
    "question": "If the first half of the English alphabet is reversed and then the second half is reversed, which letter will be the 10th from the right?",
    "options": [
      "Z",
      "D",
      "Q",
      "W"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10951,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 80,
    "kind": "PYQ",
    "question": "From the given options, select the option in which the dot can be placed in exactly the same way as shown in the figure (X) below. (X) (A) (B) (C) (D) (a) A (b) B (c) C (d) D 5 AFCAT Solved Paper-II 2025 81. Select the figure which satisfies the same condition of placement of the dots as figure–X. (X) (A) (B) (C) (D) (a) A (b) B (c) C (d) D 82. P and Q are brothers. P is the father of S. R is the only son of Q and is married to U. How is U related to S? (a) Sister-in-law (b) Mother-in-law (c) Sister (d) Mother 83. In the same manner that the second term is connected to the first term, pick the option that is associated with the third phrase. FNB V EMA S GPC Z : :: :? (a) EOB V (b) FOB W (c) GOB W (d) FOB V 84. In the question figure given below, two pairs of figures a regiven. Find the shape of the second pair based on the same relation as the shapes of the first pair are related to each other. ? (a) (b) (c) (d) 85. Threeofthefollowingfourwordsarealike in a certain way and one is different. Pick the odd word out. (a) Political Science (b) Biology (c) History (d) Sociology 86. Select the odd number from the given alternatives. (a) 10 (b) 20 (c) 15 (d) 30 87. In a certain code language, ‘MOBILE’ is coded as BJFZL Kand‘TABLET’is coded as QCIZXR.How will‘KINDLE’be coded in the same language? (a) BJALFI (b) BJBKFI (c) CIBKGC (d) CJBLGI 88. ‘A+ B’means ‘A is the brother of B’ ‘A– B’means ‘A is the wife of B’ ‘A× B’means ‘A is the son of B’ ‘A÷ B’means ‘A is the husband of B’ If P+Q–S+R×L÷M, then which of the following statements is correct? (a) Q is the sister of M. (b) P is S’s wife’s brother. (c) L is the father of P. (d) P is the brother of S. 89. Shilpagoestoaparkeverydayforwalking. One morning, she started walking from her home and walked 40 kmtowardsthenorth. Then she turned to the right and walked 60 km. Again, she turned right and walked 40 km. Lastly, she took a left turn and walked 30 km. How far is she from her home? (a) 140 km (b) 90 km (c) 100 km (d) 60 km 90. The water image of the given below figure is: (a) (b) (c) (d) 91. In the following figure, the triangle represents ‘football players’, the circle represents ‘kho-kho players’, and the rectangle represents ‘kabaddi players’. How many players play both kabaddi and football only? 3 9 7 5 8 12 10 13 (a) 9 (b) 26 (c) 13 (d) 19 92. Select the number from among the given options that can replace the question mark (?) in the following series. 39, 53, ?, 108, 149, 199 (a) 81 (b) 72 (c) 79 (d) 76 93. Select the figure from the given options that will replace the question mark (?) in the figure given below and complete the pattern. ? (a) (b) (c) (d) 94. What will come in the place of the question mark (?) in the following equation, if ‘+’ and‘×’are interchanged and‘–’and‘÷’are interchanged? 105 − 15 ÷ 13 + 3 × 27 = ? (a) 58 (b) –5 (c) 16 (d) 23 95. Select the option that will come next in the following figure series. S S S = = × × = × × S (a) S (b) S (c) (d) C × 96. Which figure should replace the question mark (?)if the series were to be continued? T N N A O E O T A Z A T O ? N O N A",
    "options": [
      "A N O E",
      "E A O N",
      "A E O N",
      "A E N O 97. Five girls, Amita, Fauzia, Gargi, Ranjita and Sucheta, are sitting in a straight line. All are facing the north direction. Sucheta sits second to the left of Gargi. Fauzia sits third to the right of Sucheta. Only one girl is sitting betweenAmita and Ranjita.Amita is notsittingatanyoftheextremeends.Which two girls are sitting at the extreme ends?"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10952,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 81,
    "kind": "PYQ",
    "question": "Select the figure which satisfies the same condition of placement of the dots as figure–X. (X) (A) (B) (C) (D)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10953,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 82,
    "kind": "PYQ",
    "question": "P and Q are brothers. P is the father of S. R is the only son of Q and is married to U. How is U related to S?",
    "options": [
      "Sister-in-law",
      "Mother-in-law",
      "Sister",
      "Mother"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10954,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 83,
    "kind": "PYQ",
    "question": "In the same manner that the second term is connected to the first term, pick the option that is associated with the third phrase. FNB V EMA S GPC Z : :: :?",
    "options": [
      "EOB V",
      "FOB W",
      "GOB W",
      "FOB V"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10955,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 84,
    "kind": "PYQ",
    "question": "In the question figure given below, two pairs of figures a regiven. Find the shape of the second pair based on the same relation as the shapes of the first pair are related to each other. ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10956,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 85,
    "kind": "PYQ",
    "question": "Threeofthefollowingfourwordsarealike in a certain way and one is different. Pick the odd word out.",
    "options": [
      "Political Science",
      "Biology",
      "History",
      "Sociology"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10957,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 86,
    "kind": "PYQ",
    "question": "Select the odd number from the given alternatives.",
    "options": [
      "10",
      "20",
      "15",
      "30"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10958,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 87,
    "kind": "PYQ",
    "question": "In a certain code language, ‘MOBILE’ is coded as BJFZL Kand‘TABLET’is coded as QCIZXR.How will‘KINDLE’be coded in the same language?",
    "options": [
      "BJALFI",
      "BJBKFI",
      "CIBKGC",
      "CJBLGI"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10959,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 88,
    "kind": "PYQ",
    "question": "‘A+ B’means ‘A is the brother of B’ ‘A– B’means ‘A is the wife of B’ ‘A× B’means ‘A is the son of B’ ‘A÷ B’means ‘A is the husband of B’ If P+Q–S+R×L÷M, then which of the following statements is correct?",
    "options": [
      "Q is the sister of M.",
      "P is S’s wife’s brother.",
      "L is the father of P.",
      "P is the brother of S."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10960,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 89,
    "kind": "PYQ",
    "question": "Shilpagoestoaparkeverydayforwalking. One morning, she started walking from her home and walked 40 kmtowardsthenorth. Then she turned to the right and walked 60 km. Again, she turned right and walked 40 km. Lastly, she took a left turn and walked 30 km. How far is she from her home?",
    "options": [
      "140 km",
      "90 km",
      "100 km",
      "60 km"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10961,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 90,
    "kind": "PYQ",
    "question": "The water image of the given below figure is:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10962,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 91,
    "kind": "PYQ",
    "question": "In the following figure, the triangle represents ‘football players’, the circle represents ‘kho-kho players’, and the rectangle represents ‘kabaddi players’. How many players play both kabaddi and football only? 3 9 7 5 8 12 10 13",
    "options": [
      "9",
      "26",
      "13",
      "19"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10963,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 92,
    "kind": "PYQ",
    "question": "Select the number from among the given options that can replace the question mark (?) in the following series. 39, 53, ?, 108, 149, 199",
    "options": [
      "81",
      "72",
      "79",
      "76"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10964,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 93,
    "kind": "PYQ",
    "question": "Select the figure from the given options that will replace the question mark (?) in the figure given below and complete the pattern. ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10965,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 94,
    "kind": "PYQ",
    "question": "What will come in the place of the question mark (?) in the following equation, if ‘+’ and‘×’are interchanged and‘–’and‘÷’are interchanged? 105 − 15 ÷ 13 + 3 × 27 = ?",
    "options": [
      "58",
      "–5",
      "16",
      "23"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10966,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 95,
    "kind": "PYQ",
    "question": "Select the option that will come next in the following figure series. S S S = = × × = × × S",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10967,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 96,
    "kind": "PYQ",
    "question": "Which figure should replace the question mark (?)if the series were to be continued? T N N A O E O T A Z A T O ? N O N A",
    "options": [
      "A N O E",
      "E A O N",
      "A E O N",
      "A E N O"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10968,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 97,
    "kind": "PYQ",
    "question": "Five girls, Amita, Fauzia, Gargi, Ranjita and Sucheta, are sitting in a straight line. All are facing the north direction. Sucheta sits second to the left of Gargi. Fauzia sits third to the right of Sucheta. Only one girl is sitting between Amita and Ranjita. Amita is not sitting at any of the extreme ends. Which two girls are sitting at the extreme ends? 6 AFCAT Solved Papers & Practice Sets P W (a) Ranjita and Fauzia (b) Gargi and Sucheta (c) Sucheta and Fauzia (d) Ranjita and Gargi 98. In the following question, three statements are given followed by two conclusions (I) and (II). You have to consider the three statements to be true even if they seem to be at variance from commonly known facts. You have to decide which of the given conclusions, if any, follow from the given statements. Statements: 50% windows are benches. Some benches are walls. 50% walls are bus. Conclusions: I.All bus are benches. II. At least some buses are bench is possibility. (a) Only I follows. (b) Only II follows. (c) Both I and II follow. (d) None of these follows. 99. Select the option figure in which the given figure is embedded (rotation is NOT allowed). (a) (b) (c) (d) 100. Select the option figure that can replace the ‘?’to complete the pattern in the question figure. ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10969,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 98,
    "kind": "PYQ",
    "question": "In the following question, three statements are given followed by two conclusions (I) and (II). You have to consider the three statements to be true even if they seem to be at variance from commonly known facts. You have to decide which of the given conclusions, if any, follow from the given statements. Statements: 50% windows are benches. Some benches are walls. 50% walls are bus. Conclusions: I.All bus are benches. II. At least some buses are bench is possibility.",
    "options": [
      "Only I follows.",
      "Only II follows.",
      "Both I and II follow.",
      "None of these follows."
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10970,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 99,
    "kind": "PYQ",
    "question": "Select the option figure in which the given figure is embedded (rotation is NOT allowed).",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10971,
    "topic": "Other sections",
    "source": "2025 II Shift 1",
    "number": 100,
    "kind": "PYQ",
    "question": "Select the option figure that can replace the ‘?’to complete the pattern in the question figure. ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  }
];
const questionSet13: AfcatQuestion[] = [
  {
    "id": 10972,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 1,
    "kind": "PYQ",
    "question": "Read the sentence to find out whether there is any grammatical error in it. The error, if any, will be part of the sentence. Spot the error from the given options. The chairperson of the ethics committee, (a)/ as well as several senior advisors, were present (b)/ during the confidential deliberations that followed the inquiry. (c)/ No error (d)",
    "options": [
      "a",
      "b",
      "d",
      "c"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10973,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 2,
    "kind": "PYQ",
    "question": "Select the option that best completes the analogy. CONSTITUTION : GOVERNANCE :: ________ : INTERPRETATION",
    "options": [
      "Lexicon",
      "Archive",
      "Canon",
      "Grammar AFCAT 01 2026 31st Jan 2026 Application Seq No AFCAT01260087263 Roll Number Participant Name Test Center Name iON Digital Zone iDZ Borjhar Test Date 31/01/2026 Test Time 10:00 AM - 12:00 PM Post Name Indian Air Force Section : AFCAT 01 2026 4. Grammar"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 10974,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 3,
    "kind": "PYQ",
    "question": "Select the correct one-word substitute for the given group of words. A remedy or solution believed to cure all diseases or resolve all problems.",
    "options": [
      "Palliative",
      "Panacea",
      "Succor",
      "Elixir"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10975,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 4,
    "kind": "PYQ",
    "question": "An idiom is given below, followed by four possible meanings. Select the option that best conveys the meaning of the idiom. To throw the helve after the hatchet",
    "options": [
      "To act impulsively without regard for long-term consequences",
      "To abandon a task midway due to excessive difficulty",
      "To worsen a situation by incurring further loss after an initial failure",
      "To escalate a dispute by responding with disproportionate force"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 10976,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 5,
    "kind": "PYQ",
    "question": "The following question consists of an incomplete sentence with a fixed beginning and a fixed ending. The middle portion of the sentence is divided into four parts labelled P, Q, R and S. These four parts are given in a jumbled order. Arrange P, Q, R and S in the correct sequence to form a meaningful and grammatically correct sentence. Choose the correct combination from the options given. To address the reviewer’s concerns,________________________________________________ coherence of the dissertation significantly. P) too many theoretical directions Q) the scholar revised two core arguments, R) simultaneously could weaken the overall S) yet acknowledged that pursuing",
    "options": [
      "R P Q S",
      "S P R Q",
      "P S R Q",
      "Q S P R"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10977,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 6,
    "kind": "PYQ",
    "question": "In the following sentence, choose the option that expresses the antonym of the underlined word. The narrative presents an <u>archetypal</u> hero whose journey conforms precisely to established mythic patterns rather than deviating into idiosyncratic or experimental forms of characterisation.",
    "options": [
      "fortuitous",
      "anomalous",
      "immutable",
      "recondite"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10978,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 7,
    "kind": "PYQ",
    "question": "In the following question, a complex sentence is given. Choose the option that best transforms it into a simple sentence without altering its meaning, logical emphasis, or syntactic correctness. Though the theoretical framework appeared robust, anomalies in empirical observations necessitated a reassessment of the underlying assumptions and methodological approach.",
    "options": [
      "The theoretical framework appeared robust, but anomalies in empirical observations necessitated reassessment of the underlying assumptions and methodological approach.",
      "The theoretical framework appeared robust, and anomalies in empirical observations necessitated reassessment of the underlying assumptions and methodological approach.",
      "Robust theoretical framework notwithstanding, anomalies in empirical observations necessitated",
      "Robust theoretical framework notwithstanding, anomalies in empirical observations necessitated reassessment of the underlying assumptions and methodological approach. 4. Appearing robust, anomalies in empirical observations necessitated reassessment of the underlying assumptions and methodological approach."
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 10979,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 8,
    "kind": "PYQ",
    "question": "Choose the option which best replaces the given group of words. The practice of gaining advantage through flattery or excessive compliance",
    "options": [
      "Normativity",
      "Sycophancy",
      "Equivocation",
      "Consequentialism"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10980,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 9,
    "kind": "PYQ",
    "question": "Select the best one word substitute for the given group of words. Someone who demands strict compliance with rules even when it is unnecessary",
    "options": [
      "Martinet",
      "Disciplinarian",
      "Dogmatic",
      "Iconoclast"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 10981,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 10,
    "kind": "PYQ",
    "question": "The following question consists of an incomplete sentence. The missing part of the sentence has been split into four parts. All four parts are jumbled up and labelled P, Q, R, S. Arrange the jumbled parts of the sentence and find out which of the four combinations from the given options will correctly complete the sentence. Postcolonial literary criticism has repeatedly challenged the neutrality of narrative voice _______________________________________________ within texts long regarded as formally objective. P. revealing how stylistic transparency can function as ideological concealment Q. when imperial epistemologies are naturalised as universal experience R. through close attention to perspective, silence, and narrative authority S. rather than as an absence of mediation",
    "options": [
      "P – R – Q – S",
      "Q – R – P – S",
      "R – Q – P – S",
      "R – P – S – Q"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10982,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 11,
    "kind": "PYQ",
    "question": "Read the sentence to find out whether there is any error in it. The error, if any, will be in one part of the sentence. Spot the error from the given options. The analyst cautioned against excessive (A) reliance on anecdotal indicators masquerading (B) as statistically representative evidence. (C) No Error (D)",
    "options": [
      "(B)",
      "(C)",
      "(A)",
      "(D)"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 10983,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 12,
    "kind": "PYQ",
    "question": "Select the most appropriate homonyms to complete the sentence. ______ the researcher went _____ a _____ review, she deliberately _____the outdated assumptions aside.",
    "options": [
      "Though /through / thorough / threw",
      "Through / thorough /threw / though",
      "Thorough / threw / though / through",
      "Threw / though / through / thorough"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10984,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 13,
    "kind": "PYQ",
    "question": "An idiom is given below, followed by four possible meanings. Select the option that best conveys the meaning of the idiom. To ride on Shank's mare",
    "options": [
      "To move independently without external support",
      "To undertake a journey without adequate preparation",
      "To rely on personal effort rather than material resources",
      "To travel on foot"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10985,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 14,
    "kind": "PYQ",
    "question": "Read the sentence carefully and choose the option that best completes both blanks. Only one option fits the intended evaluative meaning in both blanks. In the final review the panel deliberately avoided ______ language while offering ______ criticism so that the assessment conveyed intellectual rigour without appearing dismissive or ideologically entrenched to 4 the assessment conveyed intellectual rigour without appearing dismissive or ideologically entrenched to external evaluators.",
    "options": [
      "caustic / superficial",
      "equivocal / judicious",
      "acerbic / restrained",
      "trenchant / measured"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 10986,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 15,
    "kind": "PYQ",
    "question": "Read the sentence carefully to find out whether there is any grammatical error in it. The error, if any, will be in one part of the sentence. Spot the error from the given options. The supervisor disapproved of the researcher submitting sensitive data (a)/ without proper author is ation (b)/ during the preliminary phase of the study. (c)/ no error (d)/",
    "options": [
      "c",
      "d",
      "b",
      "a"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10987,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 16,
    "kind": "PYQ",
    "question": "In the following question, out of the given alternatives, choose the best one which expresses the synonym of the underlined word. The tribunal dismissed the preliminary indictment after the emergence of exculpatory evidence, whose <u>probative</u> force effectively dismantled the prosecution’s circumstantial narrative and undermined its inferential coherence.",
    "options": [
      "Tendentious",
      "Premonitory",
      "Duplicitous",
      "Exonerative"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 10988,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 17,
    "kind": "PYQ",
    "question": "Read the sentence carefully and fill in the blanks with the most appropriate words. Only one option correctly completes both blanks. The committee objected to the ______ of critical data during peer review, arguing that such ______ compromised transparency and academic integrity across institutions.",
    "options": [
      "researcher’s withholding / behaviour",
      "researchers withholding / behaviours",
      "researcher’s withhold / behaviour",
      "researcher withholding / behaviour"
    ],
    "subject": "Other subject",
    "sourcePage": 8
  },
  {
    "id": 10989,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 18,
    "kind": "PYQ",
    "question": "The following question consists of an incomplete sentence. The missing part of the sentence has been split into four parts. All four parts are jumbled up and labelled P, Q, R, S. Arrange the jumbled parts of the sentence and find out which of the four combinations from the given options will correctly complete the sentence. In policy debates on artificial intelligence, ethical oversight is frequently invoked ______________________________________ that lack both enforcement authority and democratic accountability. P. as a compensatory gesture for rapid technological deployment Q. that remains largely procedural rather than substantively transformative R. allowing innovation to proceed without structural restraint S. while responsibility is dispersed across advisory frameworks",
    "options": [
      "S – P – Q – R",
      "Q – P – S – R",
      "P – Q – S – R",
      "P – S – R – Q"
    ],
    "subject": "Other subject",
    "sourcePage": 8
  },
  {
    "id": 10990,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 19,
    "kind": "PYQ",
    "question": "In the following sentence, a phrase has been underlined. You are required to replace it with the most appropriate idiom. Excessive justification in the report threatened entirely to spoil what was already attractive during the final evaluation process.",
    "options": [
      "to drop like flies",
      "to sour the grapes",
      "to throw the baby out with the bathwater",
      "to take the gilt off the gingerbread"
    ],
    "subject": "Other subject",
    "sourcePage": 9
  },
  {
    "id": 10991,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 20,
    "kind": "PYQ",
    "question": "Read the sentence carefully and choose the option that best completes both blanks. Only one option results in grammatically correct subject verb concord throughout. An understanding of how competing theoretical paradigms intersect, rather than their individual merits alone, ______ shaped the committee’s evaluation and ______ decisive in determining the final recommendation.",
    "options": [
      "has / was",
      "have / were",
      "have / was",
      "has / were"
    ],
    "subject": "Other subject",
    "sourcePage": 9
  },
  {
    "id": 10992,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 21,
    "kind": "PYQ",
    "question": "Choose the option that correctly transforms the given complex sentence into a simple sentence without changing its meaning. When the researcher realised that the data were inconsistent, she revised the analytical framework.",
    "options": [
      "The researcher revised the analytical framework as the data had been inconsistent.",
      "The researcher revised the analytical framework because the data were inconsistent.",
      "On realising the inconsistency of the data, the researcher revised the analytical framework.",
      "The researcher revised the analytical framework while realising the data inconsistency."
    ],
    "subject": "Other subject",
    "sourcePage": 9
  },
  {
    "id": 10993,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 22,
    "kind": "PYQ",
    "question": "In the following sentence, choose the option that expresses the antonym of the underlined word. The researcher responded with notable <u>alacrity</u> to methodological criticism, demonstrating an eagerness that contrasted sharply with the usual deliberative pace of academic revision.",
    "options": [
      "disinclination",
      "buoyancy",
      "exuberance",
      "amelioration"
    ],
    "subject": "Other subject",
    "sourcePage": 10
  },
  {
    "id": 10994,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 23,
    "kind": "PYQ",
    "question": "Read the sentence carefully and choose the option that best completes both blanks. Only one option correctly completes the sentence. Managers ____________criticism but decide to _________training programs so teams improve performance, resilience, morale, and accountability across departments during rapid organisational change.",
    "options": [
      "bristle among / beef between",
      "bristle at / beef up",
      "bristle in / beef upto",
      "bristle on / beef on"
    ],
    "subject": "Other subject",
    "sourcePage": 10
  },
  {
    "id": 10995,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 24,
    "kind": "PYQ",
    "question": "Choose the most appropriate one-word substitute for the given phrase from the options provided. Study of election trends",
    "options": [
      "phraseology",
      "pyrology",
      "posology",
      "psephology"
    ],
    "subject": "Other subject",
    "sourcePage": 11
  },
  {
    "id": 10996,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 25,
    "kind": "PYQ",
    "question": "Select the most appropriate option to fill in blank (1).",
    "options": [
      "valorized",
      "subverted",
      "extolled",
      "perpetuated"
    ],
    "subject": "Other subject",
    "sourcePage": 11
  },
  {
    "id": 10997,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 26,
    "kind": "PYQ",
    "question": "Select the most appropriate option to fill in blank (2).",
    "options": [
      "dislocated",
      "enshrined",
      "fortified",
      "accentuated"
    ],
    "subject": "Other subject",
    "sourcePage": 12
  },
  {
    "id": 10998,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 27,
    "kind": "PYQ",
    "question": "Select the most appropriate option to fill in blank (3).",
    "options": [
      "obliterated",
      "mollified",
      "engendered",
      "obviated"
    ],
    "subject": "Other subject",
    "sourcePage": 13
  },
  {
    "id": 10999,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 28,
    "kind": "PYQ",
    "question": "Two statements labelled Assertion (A) and Reason (R) are given below. Read the statements carefully and select the correct option. Assertion (A): Confidence, as described in the passage, is compatible with the presence of doubt rather than dependent on its elimination. Reason (R): Confidence is presented as a regulated form of self-judgment that enables action even when certainty is incomplete.",
    "options": [
      "A is true, but R is false.",
      "Both A and R are true, and R is the correct explanation of A.",
      "Both A and R are true, but R is not the correct explanation of A.",
      "A is false, but R is true."
    ],
    "subject": "Other subject",
    "sourcePage": 14
  },
  {
    "id": 11000,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 29,
    "kind": "PYQ",
    "question": "How do confidence and determination function together within the framework outlined in the passage?",
    "options": [
      "By eliminating uncertainty through repeated affirmation",
      "By balancing initiation of action with sustained endurance",
      "By ensuring success through disciplined persistence",
      "By prioritizing emotional assurance over reflective judgment"
    ],
    "subject": "Other subject",
    "sourcePage": 14
  },
  {
    "id": 11001,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 30,
    "kind": "PYQ",
    "question": "Why does the passage reject the idea that confidence and determination inherently guarantee success?",
    "options": [
      "Because failure is described as irrelevant to personal development",
      "Because success is portrayed as structurally inaccessible in most contexts",
      "Because perseverance is shown to undermine adaptive judgment",
      "Because both qualities are framed as situational and ethically constrained practices"
    ],
    "subject": "Other subject",
    "sourcePage": 15
  },
  {
    "id": 11002,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 31,
    "kind": "PYQ",
    "question": "With reference to Flying Officer Nirmal Jit Singh Sekhon and the Param Vir Chakra, consider the following statements. 1. He was the first individual from the Indian Air Force to be awarded India’s highest gallantry award, the Param Vir Chakra. 2. The Param Vir Chakra is octagonal in shape, made of silver, and bears a single Vajra with the Ashoka Chakra embossed at the centre. Which of the statements given above is/are correct?",
    "options": [
      "Neither 1 nor 2",
      "1 only",
      "2 only",
      "Both 1 and 2"
    ],
    "subject": "Other subject",
    "sourcePage": 16
  },
  {
    "id": 11003,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 32,
    "kind": "PYQ",
    "question": "The Sumi tribe’s energetic war dance, performed to celebrate victory in battle, and the Lotha women’s Mungyanta harvest dance, performed during the Tokhu Emong festival, are mainly associated with which Indian state?",
    "options": [
      "Arunachal Pradesh",
      "Mizoram",
      "Odisha",
      "Nagaland"
    ],
    "subject": "Other subject",
    "sourcePage": 16
  },
  {
    "id": 11004,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 33,
    "kind": "PYQ",
    "question": "Which of the following is the primary function of AIL A, the AI agent introduced by IIT (Indian Institute of Technology) Delhi in 2025?",
    "options": [
      "Carrying out scientific experiments from start to finish, much like a human scientist",
      "Automating daily class schedule, routine laboratory maintenance, and equipment handling",
      "Assisting researchers with literature review and data collection",
      "Simulating virtual experiments without physical laboratory involvement"
    ],
    "subject": "Other subject",
    "sourcePage": 17
  },
  {
    "id": 11005,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 34,
    "kind": "PYQ",
    "question": "With reference to Aero India, Asia’s Largest Air Show, consider the following statements. 1. Aero India is an annual air show and aviation exhibition held in Bengaluru and is organised by the Defence Exhibition Organisation under the Department of Defence Production, Ministry of Defence. 2. Aero India 2025, the 15 th edition of the event, had a broad theme, “The Runway to a Billion Opportunities”. Which of the statements given above is/are correct?",
    "options": [
      "2 only",
      "Both 1 and 2",
      "1 only",
      "Neither 1 nor 2"
    ],
    "subject": "Other subject",
    "sourcePage": 17
  },
  {
    "id": 11006,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 35,
    "kind": "PYQ",
    "question": "\"Layup\" and \"Three-point shot\" are terms commonly associated with which of the following sports?",
    "options": [
      "Basketball",
      "Ice Hockey",
      "Volleyball",
      "Futsal"
    ],
    "subject": "Other subject",
    "sourcePage": 18
  },
  {
    "id": 11007,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 36,
    "kind": "PYQ",
    "question": "Siliserh Lake, which has been designated as a Ramsar site and recognised as India’s 96 th wetland of international importance, is located in which State?",
    "options": [
      "Rajasthan",
      "Madhya Pradesh",
      "Gujarat",
      "Haryana"
    ],
    "subject": "Other subject",
    "sourcePage": 18
  },
  {
    "id": 11008,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 37,
    "kind": "PYQ",
    "question": "The battle of Stalingrad was famously associated with which of the following events?",
    "options": [
      "Cold War",
      "World War II",
      "French Revolution",
      "Russian Revolution"
    ],
    "subject": "Other subject",
    "sourcePage": 18
  },
  {
    "id": 11009,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 38,
    "kind": "PYQ",
    "question": "Which of the following is a cartilaginous organ in the human body that helps in sound production and hence called the sound box?",
    "options": [
      "Bronchioles",
      "Pharynx",
      "Larynx",
      "Epiglottis"
    ],
    "subject": "Other subject",
    "sourcePage": 19
  },
  {
    "id": 11010,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 39,
    "kind": "PYQ",
    "question": "The 22 nd ASEAN–India Summit held in 2025 declared the year 2026 as which of the following?",
    "options": [
      "The ASEAN-India Year of Economic Collaboration",
      "The ASEAN-India Year of Digital Connectivity",
      "The ASEAN-India Year of Cultural Engagement",
      "The ASEAN-India Year of Maritime Cooperation"
    ],
    "subject": "Other subject",
    "sourcePage": 19
  },
  {
    "id": 11011,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 40,
    "kind": "PYQ",
    "question": "Which institution set up in 1990 under an Act of the Indian Parliament, acts as the principal financial institution for promotion, financing and development of the Micro, Small and Medium Enterprise (MSME) sector?",
    "options": [
      "Small Industries Development Bank of India",
      "National Bank For Agriculture And Rural Development",
      "Industrial Development Bank of India",
      "Small Industries Credit and Investment Corporation of India Ltd"
    ],
    "subject": "Other subject",
    "sourcePage": 20
  },
  {
    "id": 11012,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 41,
    "kind": "PYQ",
    "question": "What are the regions called that lie between the Tropic of Cancer and the Arctic Circle in the Northern Hemisphere, and between the Tropic of Capricorn and the Antarctic Circle in the Southern Hemisphere?",
    "options": [
      "Temperate Zones",
      "Equatorial Zones",
      "Frigid Zones",
      "Torrid Zones"
    ],
    "subject": "Other subject",
    "sourcePage": 20
  },
  {
    "id": 11013,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 42,
    "kind": "PYQ",
    "question": "Which of the following ocean relief features has pointed summits that rise from the seafloor but do not reach the ocean’s surface, often attaining heights of 3,000–4,500 metres?",
    "options": [
      "Continental shelf",
      "Seamount",
      "Mid-oceanic ridge",
      "Mid-oceanic ridge 4. Guyot"
    ],
    "subject": "Other subject",
    "sourcePage": 20
  },
  {
    "id": 11014,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 43,
    "kind": "PYQ",
    "question": "With reference to India’s legacy in United Nations peacekeeping operations, consider the following statements. 1. The term Blue Helmets for UN peacekeepers is derived from the light blue colour of the United Nations flag. 2. In 2023, the Dag Hammarskjöld Medal was posthumously awarded to Indian peacekeepers Shishupal Singh and Sanwala Ram Vishnoi, and civilian UN worker Shaber Taher Ali for their sacrifice in the Democratic Republic of the Congo. 3. Major Radhika Sen was named the UN’s “Military Gender Advocate of the Year 2023”. Which of the statements given above are correct?",
    "options": [
      "1 and 2 only",
      "2 and 3 only",
      "1, 2 and 3",
      "1 and 3 only"
    ],
    "subject": "Other subject",
    "sourcePage": 21
  },
  {
    "id": 11015,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 44,
    "kind": "PYQ",
    "question": "Which famous sports personality was awarded the Laureus World Comeback of the Year award in 2025?",
    "options": [
      "Rebeca Andrade",
      "Sky Brown",
      "Max Parrot",
      "Christian Eriksen"
    ],
    "subject": "Other subject",
    "sourcePage": 21
  },
  {
    "id": 11016,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 45,
    "kind": "PYQ",
    "question": "Match List-I (Air Exercise) with List-II (Participating Countries) and select the correct option. List-I (Air Exercise) List-II (Participating Countries) (A) Exercise Indradhanush (I) India and Japan (B) Exercise Desert Knight (II) India and Oman (C) Exercise Eastern Bridge (III) India and United Kingdom (D) Exercise Veer Guardian (IV) India, France and United Arab Emirates",
    "options": [
      "A- I B- IV C- III D- II",
      "A- III B- II C- IV D- I",
      "A- III B- IV C- II D- I",
      "A- IV B- III C- I D- II"
    ],
    "subject": "Other subject",
    "sourcePage": 22
  },
  {
    "id": 11017,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 46,
    "kind": "PYQ",
    "question": "Consider the following statements about the Rowlatt Satyagraha. (1) The Rowlatt Act authorized the British Government to arrest and imprison any Indian without trial. (2) In April 1917, Gandhiji gave a call for a satyagraha against the Rowlatt Act. Which of the above given statements is/are correct?",
    "options": [
      "2 only",
      "1 only",
      "Neither 1 nor 2",
      "Both 1 and 2"
    ],
    "subject": "Other subject",
    "sourcePage": 22
  },
  {
    "id": 11018,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 47,
    "kind": "PYQ",
    "question": "How does the Sustainable Harnessing and Advancement of Nuclear Energy for Transforming India (SHANTI) Bill, 2025, affect the involvement of private sector in India's nuclear industry?",
    "options": [
      "Enables limited private participation under regulatory oversight",
      "Authorises private firms to control all strategic nuclear assets for modernisation",
      "Strictly maintains Government monopoly without exceptions",
      "Permits private companies to independently undertake the full nuclear fuel-cycle, including enrichment, reprocessing, and waste management"
    ],
    "subject": "Other subject",
    "sourcePage": 23
  },
  {
    "id": 11019,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 48,
    "kind": "PYQ",
    "question": "Which Indian Navy vessel, an indigenously built traditional stitched sailing ship, undertook its maiden overseas voyage from Porbandar to Muscat in December 2025 to revive and celebrate India’s ancient maritime heritage?",
    "options": [
      "Indian Naval Sailing Vessel Tarangini",
      "Indian Naval Sailing Vessel Mhadei",
      "Indian Naval Sailing Vessel Sudarshini",
      "Indian Naval Sailing Vessel Kaundinya"
    ],
    "subject": "Other subject",
    "sourcePage": 23
  },
  {
    "id": 11020,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 49,
    "kind": "PYQ",
    "question": "World Polio Day is observed every year on October 24 to raise awareness about polio eradication. Which theme was selected for World Polio Day in 2025? 9",
    "options": [
      "End Polio: Every Child, Every Vaccine, Everywhere",
      "Eradicate Polio: Polio Free Future for All Families",
      "A Global Mission to Reach Every Child",
      "Vaccinate to Protect Every Generation"
    ],
    "subject": "Other subject",
    "sourcePage": 23
  },
  {
    "id": 11021,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 50,
    "kind": "PYQ",
    "question": "In the context of India’s maritime capability development, consider the following statements regarding Indian Coast Guard Ship (ICGS) Samudra Pratap. 1. ICGS Samudra Pratap is India’s first indigenously designed pollution control vessel, with more than 60% indigenous content. 2. It is the largest ship in the Indian Coast Guard fleet and was built by Goa Shipyard Limited. Which of the statements given above is/are correct?",
    "options": [
      "2 only",
      "Both 1 and 2",
      "1 only",
      "Neither 1 nor 2"
    ],
    "subject": "Other subject",
    "sourcePage": 24
  },
  {
    "id": 11022,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 51,
    "kind": "PYQ",
    "question": "In August 2025, a former Governor of the Reserve Bank of India was appointed as an Executive Director at the International Monetary Fund for a three-year term. Identify the person among the following.",
    "options": [
      "Raghuram Rajan",
      "Urjit Patel",
      "Shaktikanta Das",
      "Viral Acharya"
    ],
    "subject": "Other subject",
    "sourcePage": 24
  },
  {
    "id": 11023,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 52,
    "kind": "PYQ",
    "question": "In January 2026, Bulgaria became the 21 st member of the eurozone. Which of the following European Union countries have NOT adopted the euro by January 2026?",
    "options": [
      "Poland, Czech Republic, Hungary",
      "Slovenia, Slovakia, Croatia",
      "Slovenia, Latvia, Estonia",
      "Lithuania, Austria, Belgium"
    ],
    "subject": "Other subject",
    "sourcePage": 25
  },
  {
    "id": 11024,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 53,
    "kind": "PYQ",
    "question": "In December 2025, during a ceremony at Rashtrapati Bhavan, the President of India released a new edition of the Constitution written in the Ol Chiki script. In which language was this edition of the Constitution published?",
    "options": [
      "Santhali",
      "Bodo",
      "Dogri",
      "Konkani"
    ],
    "subject": "Other subject",
    "sourcePage": 25
  },
  {
    "id": 11025,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 54,
    "kind": "PYQ",
    "question": "Select the correct option based on the given Assertion (A) and Reason (R). . Assertion (A): The 43 rd Constitutional Amendment Act introduced the concept of Fundamental Duties into the Indian Constitution. Reason (R): Fundamental Duties were added to promote responsible citizenship and encourage individuals to contribute to national development.",
    "options": [
      "A is false but R is true.",
      "Both A and R are true, and R is the correct explanation of A.",
      "Both A and R are true, but R is not the correct explanation of A.",
      "A is true but R is false."
    ],
    "subject": "Other subject",
    "sourcePage": 25
  },
  {
    "id": 11026,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 55,
    "kind": "PYQ",
    "question": "Which two states secured the top two ranks at the Sixth National Water Awards in 2025?",
    "options": [
      "Maharashtra and Gujarat",
      "Uttar Pradesh and Kerala",
      "Gujarat and Rajasthan",
      "Maharashtra and Rajasthan"
    ],
    "subject": "Other subject",
    "sourcePage": 26
  },
  {
    "id": 11027,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 56,
    "kind": "PYQ",
    "question": "The simplified form of (6⁻¹ × √216)⁴ / 1296 is:",
    "options": [
      "1/6",
      "1/36",
      "1/1296",
      "1/216"
    ],
    "subject": "Other subject",
    "sourcePage": 26
  },
  {
    "id": 11028,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 57,
    "kind": "PYQ",
    "question": "A car covers a distance of 750 km at a constant speed. Had the car increased the speed by 10 kmph, it would have taken 2.5 hours less to cover the same distance. Find the original speed of the car.",
    "options": [
      "40 kmph",
      "75 kmph",
      "50 kmph",
      "60 kmph"
    ],
    "subject": "Other subject",
    "sourcePage": 27
  },
  {
    "id": 11029,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 58,
    "kind": "PYQ",
    "question": "Mehul buys an antique vase for ₹4,800. He sells it to Raghav at a loss of 20%. Raghav repairs it for ₹600 and then sells it to Farhan at a profit of 25% on his total cost. What is the final selling price?",
    "options": [
      "₹5,250",
      "₹5,600",
      "₹5,550",
      "₹5,680"
    ],
    "subject": "Other subject",
    "sourcePage": 27
  },
  {
    "id": 11030,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 59,
    "kind": "PYQ",
    "question": "If 12 workers can build a wall in 15 days, working 6 hours per day, then in how many days can 10 workers build two such walls, if they work for 4 hours per day?",
    "options": [
      "54 days",
      "52 days",
      "27 days",
      "26 days"
    ],
    "subject": "Other subject",
    "sourcePage": 28
  },
  {
    "id": 11031,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 60,
    "kind": "PYQ",
    "question": "A bakery sources flour from two mills; one supplies flour with 2% impurity, and the other with 8%. After mixing flour from both mills, the combined impurity rate is found to be 6.5%. What percentage of the total mixture of the flour came from the second mill?",
    "options": [
      "25%",
      "78%",
      "75%",
      "22%"
    ],
    "subject": "Other subject",
    "sourcePage": 28
  },
  {
    "id": 11032,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 61,
    "kind": "PYQ",
    "question": "A mixture of two sugar solutions contains 26% sugar in the first solution and 60% sugar in the second solution. The overall sugar concentration in the mixture is 43%. If 150 liters of the mixture is prepared, what is the quantity (in liters) of the second solution used? If the sugar concentration of the mixture was 55%, what would have been the quantity (in liters) of the second sugar solution in the mixture? (Round off your answer to the nearest integer.)",
    "options": [
      "75, 118",
      "75, 128",
      "72, 118",
      "72, 128"
    ],
    "subject": "Other subject",
    "sourcePage": 29
  },
  {
    "id": 11033,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 62,
    "kind": "PYQ",
    "question": "A researcher has a median “p” for the data set 15, 12, 14, 28, 16, 28, 32, 36, 13, 12, 34, 39. If the 16 is replaced by 19, and 13 by 31 in the above data set, then the median of the resulting data set is “q”. The arithmetic mean of “p” and “q” is:",
    "options": [
      "28",
      "25",
      "56",
      "50"
    ],
    "subject": "Other subject",
    "sourcePage": 29
  },
  {
    "id": 11034,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 63,
    "kind": "PYQ",
    "question": "The cost price of 6 articles is equal to the selling price of 10 articles. Find the gain or loss per cent.",
    "options": [
      "60% gain s",
      "40% gain",
      "60% loss",
      "40% loss"
    ],
    "subject": "Other subject",
    "sourcePage": 29
  },
  {
    "id": 11035,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 64,
    "kind": "PYQ",
    "question": "The simplified value of (7.2 × 0.28 × 5) / (0.8 × 0.12 × 0.25) is:",
    "options": [
      "4.2",
      "420",
      "0.42",
      "42"
    ],
    "subject": "Other subject",
    "sourcePage": 30
  },
  {
    "id": 11036,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 65,
    "kind": "PYQ",
    "question": "A solid cuboid of dimensions 20 cm × 15 cm × 10 cm is melted and recast into small cubes of side 2.5 cm each. If 10% of the material is lost during recasting, the number of whole (complete) cubes cast is:",
    "options": [
      "175",
      "172",
      "170",
      "173"
    ],
    "subject": "Other subject",
    "sourcePage": 30
  },
  {
    "id": 11037,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 66,
    "kind": "PYQ",
    "question": "A bag contains 3 red, 5 blue, and 2 green balls. Two balls are drawn one after another without replacement. Find the probability that both balls are blue.",
    "options": [
      "2/5",
      "5/18",
      "2/9",
      "1/6"
    ],
    "subject": "Other subject",
    "sourcePage": 31
  },
  {
    "id": 11038,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 67,
    "kind": "PYQ",
    "question": "Three numbers are in the ratio 2 : 3 : 4. If their LCM is 480, then their HCF is _______.",
    "options": [
      "2",
      "40",
      "20",
      "80"
    ],
    "subject": "Other subject",
    "sourcePage": 31
  },
  {
    "id": 11039,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 68,
    "kind": "PYQ",
    "question": "An amount of ₹5,000 is invested at 8% per annum for 2 years. If the investment is made under both compound interest and simple interest at the same rate and for the same period, what is the difference between the compound and simple interest?",
    "options": [
      "₹36",
      "₹35",
      "₹38",
      "₹32"
    ],
    "subject": "Other subject",
    "sourcePage": 31
  },
  {
    "id": 11040,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 69,
    "kind": "PYQ",
    "question": "The sum of two natural numbers, x and y, is 324, and the HCF of x and y is 18. If x < y, how many such possible pairs of x and y are there?",
    "options": [
      "2",
      "4",
      "5",
      "3"
    ],
    "subject": "Other subject",
    "sourcePage": 32
  },
  {
    "id": 11041,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 70,
    "kind": "PYQ",
    "question": "A can complete a piece of work in 10 days, and B can do the same work in 15 days. They work together for 5 days, and then C finishes the remaining work in 2 days. How long would C alone take to complete the entire work?",
    "options": [
      "12 days",
      "14 days",
      "18 days",
      "16 days"
    ],
    "subject": "Other subject",
    "sourcePage": 32
  },
  {
    "id": 11042,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 71,
    "kind": "PYQ",
    "question": "A tower stands vertically on the ground. From a point on the ground, the angle of elevation of the top of the tower is 60°. If the distance from the point to the foot of the tower is 27 m, find the height of the tower.",
    "options": [
      "22.95 meters",
      "25.65 meters",
      "45.9 meters",
      "43.2 meters"
    ],
    "subject": "Other subject",
    "sourcePage": 33
  },
  {
    "id": 11043,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 72,
    "kind": "PYQ",
    "question": "If a² + b² = 50 and a × b = 7, find (a − b) / (a + b), where a > b > 0.",
    "options": [
      "5/3",
      "3/4",
      "4/3",
      "3/5"
    ],
    "subject": "Other subject",
    "sourcePage": 33
  },
  {
    "id": 11044,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 73,
    "kind": "PYQ",
    "question": "A person spends 70% of his income in a month. In the next month, if his income increases by 40% and his expenditure increases by 30%, then his savings increase by ₹1,216. What is the person's original income?",
    "options": [
      "₹3,475",
      "₹8,960",
      "₹2,482",
      "₹6,400"
    ],
    "subject": "Other subject",
    "sourcePage": 34
  },
  {
    "id": 11045,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 74,
    "kind": "PYQ",
    "question": "Among three partners A, B and C in a business, the capital of B is equal to half the difference between thrice the capital of C and twice the capital of A. If at the end of the year, they received a profit of ₹27,460, what is the share of C (in ₹)?",
    "options": [
      "₹10,984",
      "₹9,976",
      "₹16,476",
      "₹12,484"
    ],
    "subject": "Other subject",
    "sourcePage": 34
  },
  {
    "id": 11046,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 75,
    "kind": "PYQ",
    "question": "A regular hexagon has the same perimeter as a square whose side is 36 m. Find the area (in m 2 ) of the hexagon.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 35
  },
  {
    "id": 11047,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 76,
    "kind": "PYQ",
    "question": "A dice has its faces named by two letters (P, Z), two numbers (2, 7) and two symbols (µ, Ω). Two positions of the same dice are given below. Which face is opposite to face µ?",
    "figure": "/question-figures/afcat-2026-q76.png",
    "options": [
      "P",
      "2",
      "7",
      "Ω"
    ],
    "subject": "Other subject",
    "sourcePage": 35
  },
  {
    "id": 11048,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 77,
    "kind": "PYQ",
    "question": "In a certain code language, ‘camera angle reverse settings’ is coded as ‘p 6 a 5 q 7 y 4’ and ‘methods shown before work’ is coded as ‘u 3 z 5 k 6 q 4’. What is the probable code for ‘venn diagram’?",
    "options": [
      "t3 b6",
      "u5 c6",
      "b6 u5",
      "c6 u3"
    ],
    "subject": "Other subject",
    "sourcePage": 35
  },
  {
    "id": 11049,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 78,
    "kind": "PYQ",
    "question": "Identify the figure given in the options which when put in place of the question mark (?) will logically complete the series.",
    "figure": "/question-figures/afcat-2026-q78.png",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 36
  },
  {
    "id": 11050,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 79,
    "kind": "PYQ",
    "question": "A dice has its faces marked by digits 1, 2, 5, 6, 8 and 9. Three positions of the dice are given below. One of the faces in the second image of the dice is masked by '#'. Which of the following statements is/are true? I) The product of the values of ‘#’ and the side opposite to it is 54. II) The sum of the values of ‘#’ and the side opposite to ‘6’ is a prime number. III) The square root of the sum of all the sides adjacent to ‘#’ gives a rational number.",
    "figure": "/question-figures/afcat-2026-q79.png",
    "options": [
      "Both II and III",
      "Only II",
      "Only III",
      "Both I and II"
    ],
    "subject": "Other subject",
    "sourcePage": 37
  },
  {
    "id": 11051,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 80,
    "kind": "PYQ",
    "question": "Study the given pattern carefully and select the number that is the product of P and Q. (Different operations when performed on the two numbers given in each of the sectors in figure X yield the same result P. Similarly, different operations when performed on the two numbers given in each of the sectors in figure Y yield the same result Q.)",
    "figure": "/question-figures/afcat-2026-q80.png",
    "options": [
      "54",
      "40",
      "88",
      "10"
    ],
    "subject": "Other subject",
    "sourcePage": 38
  },
  {
    "id": 11052,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 81,
    "kind": "PYQ",
    "question": "Which of the given options correctly defines the relationship between x and y, if ‘× means ÷’, ‘÷ means +’, ‘+ means −’, and ‘− means ×’? x= 40 × 5 ÷ 12 − 2 + 22 y= 60 × 10 ÷ 2 − 3 + 4",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 38
  },
  {
    "id": 11053,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 82,
    "kind": "PYQ",
    "question": "Four groups of letters are given in jumbled form in the options. In each of them, a meaningful English word can be made by rearranging the letters. Find the odd one out after making the meaningful words.",
    "options": [
      "RMOOT",
      "EGNIEN",
      "XARBOGE",
      "IENBRTU"
    ],
    "subject": "Other subject",
    "sourcePage": 39
  },
  {
    "id": 11054,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 83,
    "kind": "PYQ",
    "question": "In a certain code language, F @ G means ‘F is greater than G’, F % G means ‘F is less than G’ and F & G means ‘F is equal to G’. If: P = 14 × 5 − (10 × 4) ÷ 8 Q = 120 ÷ 3 − 40 + 15 × 2 R = 6 × 4 − 20 + 27 ÷ 3 Which of the following statements is/are true? Statement I: P & 2Q % 5R Statement II: P % 3Q % 7R",
    "options": [
      "Only II",
      "Neither I nor II",
      "Both I and II",
      "Only I"
    ],
    "subject": "Other subject",
    "sourcePage": 39
  },
  {
    "id": 11055,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 84,
    "kind": "PYQ",
    "question": "Study the given pattern carefully and select the letters that can replace the symbols in the last figure.",
    "figure": "/question-figures/afcat-2026-q84.png",
    "options": [
      "$ = U, % = Q, @ = O",
      "$ = V, % = P, @ = O",
      "$ = V, % = Q, @ = P",
      "$ = V, % = Q, @ = N"
    ],
    "subject": "Other subject",
    "sourcePage": 40
  },
  {
    "id": 11056,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 85,
    "kind": "PYQ",
    "question": "A malfunctioning analogue clock gains 5 minutes per hour of operation. Given that it was initially accurately set to 8:00 AM and subsequently shows 6:00 AM the following day, determine the additional angle traversed by the hour hand of the clock.",
    "options": [
      "86°",
      "62°",
      "55°",
      "75°"
    ],
    "subject": "Other subject",
    "sourcePage": 40
  },
  {
    "id": 11057,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 86,
    "kind": "PYQ",
    "question": "J is the father of L. N is the daughter of K. Z is the son of P. J is married to K. L is the brother of O. P is married to N. Which of the following statements is/are true? (I) J is the father-in-law of P. (II) Z is the niece of O. 6 (II) Z is the niece of O. (III) K is the grandmother of Z.",
    "options": [
      "Both I and III",
      "Both I and II",
      "All of them (I, II, and III)",
      "Only II"
    ],
    "subject": "Other subject",
    "sourcePage": 40
  },
  {
    "id": 11058,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 87,
    "kind": "PYQ",
    "question": "This question contains three categories. These categories may or may not be linked to one another. Each category may fit into one of the diagrams given below in the options. Select the diagram which most aptly represents the relationship among the given categories. Prime numbers, Even numbers, Perfect squares",
    "figure": "/question-figures/afcat-2026-q87.png",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 41
  },
  {
    "id": 11059,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 88,
    "kind": "PYQ",
    "question": "In a code language, 'TIMBER' is coded as “2064141121” and “JUNGLE” is coded as “7139152311”. Which of the following are correct matches as per the given code language? WORD CODE (i) STAR (X) 2220715 (ii) NEST (Y) 616413 (iii) LAND (Z) 2022220",
    "options": [
      "i-Z, ii-X only",
      "i-Z, ii-X, iii-Y",
      "iii-Y, i-Z only",
      "iii-Y only"
    ],
    "subject": "Other subject",
    "sourcePage": 42
  },
  {
    "id": 11060,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 89,
    "kind": "PYQ",
    "question": "In a row of students facing north, Rahul is 22 nd from the left end and Diya is 16 th from the right end. If there are exactly 8 people sitting between them, what are the maximum (x) and minimum (y) possible numbers of students in the row?",
    "options": [
      "x=46, y=28",
      "x=46, y=24",
      "x=44, y=24",
      "x=45, y=28"
    ],
    "subject": "Other subject",
    "sourcePage": 43
  },
  {
    "id": 11061,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 90,
    "kind": "PYQ",
    "question": "SILENT is related to ROCMGT in a certain way based on the English alphabetical order. In the same way, FRIDGE is related to CHBJPG. To which of the following is SHADOW related, following the same logic?",
    "options": [
      "BFTUPB",
      "UPBBFT",
      "VBFTVQ",
      "FTBBUP"
    ],
    "subject": "Other subject",
    "sourcePage": 43
  },
  {
    "id": 11062,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 91,
    "kind": "PYQ",
    "question": "Three of the following four figures are alike in a certain way and thus form a group. Which figure DOES NOT belong to that group?",
    "figure": "/question-figures/afcat-2026-q91.png",
    "options": [
      "A",
      "D",
      "B",
      "C"
    ],
    "subject": "Other subject",
    "sourcePage": 43
  },
  {
    "id": 11063,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 92,
    "kind": "PYQ",
    "question": "From the given options, select the option in which the dots can be placed in the same way as shown in the question figure below.",
    "figure": "/question-figures/afcat-2026-q92.png",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 44
  },
  {
    "id": 11064,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 93,
    "kind": "PYQ",
    "question": "In the given diagram, the square represents Technicians, the triangle represents Botanists, the circle represents Managers, and the pentagon represents Physicists. A research institute plans to recruit personnel for various positions based on the following criteria. (i) Managers who are also Botanists but not Technicians (ii) Technicians who are either Botanists or Physicists but not Managers. Find the number of people in the Venn diagram who are eligible according to the criteria.",
    "figure": "/question-figures/afcat-2026-q93.png",
    "options": [
      "35",
      "54",
      "36",
      "56"
    ],
    "subject": "Other subject",
    "sourcePage": 45
  },
  {
    "id": 11065,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 94,
    "kind": "PYQ",
    "question": "P + Q means P is the brother of Q, P % Q means P is the son of Q, P & Q means P is the wife of Q, P = Q means P is the husband of Q and P @ Q means P is the daughter of Q. If ‘S & T + U @ V = W @ X’, then which of the following statements is not correct?",
    "options": [
      "T is the son of W",
      "U is the granddaughter of X",
      "V is the mother of U",
      "S is the daughter-in-law of V"
    ],
    "subject": "Other subject",
    "sourcePage": 46
  },
  {
    "id": 11066,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 95,
    "kind": "PYQ",
    "question": "Choose the option which is related to the third word in the same way as the second word is related to the first word and the sixth word is related to the fifth word. Love : Tennis : : Chukker : ? : : Offside : Football",
    "options": [
      "Hockey",
      "Swimming",
      "Rugby",
      "Polo"
    ],
    "subject": "Other subject",
    "sourcePage": 46
  },
  {
    "id": 11067,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 96,
    "kind": "PYQ",
    "question": "Select the option figure that will replace the question mark (?) in the figure given below to complete the pattern.",
    "figure": "/question-figures/afcat-2026-q96.png",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 46
  },
  {
    "id": 11068,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 97,
    "kind": "PYQ",
    "question": "A scout starts walking in the forest starting from Point A towards the east for 5 m, then turns 60º left at Point P and walks for 15 m to reach Point C. She then turns 60º left and walks for 15 m to reach Point D. What is the shortest distance the scout can take to reach Point P again from Point D?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 47
  },
  {
    "id": 11069,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 98,
    "kind": "PYQ",
    "question": "Saravana drives 15 km West from his office to the gym. He then turns left and drives 10 km to a supermarket. Next, he turns left and drives 39 km to a petrol pump. Finally, he takes a right turn and drives 22 km to reach his friend's house. In which direction and at what shortest distance is Saravana's office from his friend’s house? (All turns are 90º unless specified.)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 48
  },
  {
    "id": 11070,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 99,
    "kind": "PYQ",
    "question": "If 14 November 1989 was a Tuesday, then what was the day of the week on 26 April 2013?",
    "options": [
      "Friday",
      "Sunday",
      "Saturday",
      "Thursday"
    ],
    "subject": "Other subject",
    "sourcePage": 48
  },
  {
    "id": 11071,
    "topic": "Other sections",
    "source": "2026 Candidate Response",
    "number": 100,
    "kind": "PYQ",
    "question": "In the following triads, each group of letters is related to the subsequent one following a certain logic. REST - THOO - PKMP FARM - HDNH - DGLI Which of the following are correct matches as per the given code language? (i) TRIM (W) VVFI (A) FOGQ \" (i) TRIM (W) VVFI (A) FOGQ (ii) HINT (X) JMJP (B) RXCI (Y) JLJO (C) QYCJ (Z) VUEH (D) FOHP",
    "options": [
      "(i)-(W)-(A) , (ii)-(Y)-(C)",
      "(i)-(X)-(A) , (ii)-(Y)-(B)",
      "(i)-(X)-(D) , (ii)-(Z)-(C)",
      "(i)-(Z)-(B) , (ii)-(Y)-(D)"
    ],
    "subject": "Other subject",
    "sourcePage": 48
  }
];
const questionSet14: AfcatQuestion[] = [
  {
    "id": 11072,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 1,
    "kind": "Practice",
    "question": "The commander went round the camp at midnight because he",
    "options": [
      "was too tired from the day’s battle to go to sleep",
      "wished to check if his soldiers had obeyed his order",
      "was too worried about the next day’s battle",
      "wished tocheck ifenemieshadentered hiscamp"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11073,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 2,
    "kind": "Practice",
    "question": "The commander entered his son’s tent because he",
    "options": [
      "wished to see and talk to his son",
      "suspected that enemies had entered his tent",
      "wished to send a message to his wife",
      "had to punish any soldier who disobeyed his order"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11074,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 3,
    "kind": "Practice",
    "question": "The son was writing a letter because he",
    "options": [
      "wanted towrite tohis mother about hisfather’s brave deeds in battle",
      "loved his mother somuch that he had towrite toher",
      "was eager to tell his mother about his own deeds",
      "did not care for orders, since his father was the commander"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11075,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 4,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Onefinemorning a (4) man knocked at the doors of the home for the aged run by nuns. Hetoldthenun in charge that a she was (5) to Delhi, he wanted to leave his servant-maid to the (6) of the nuns. He assured the nun of sending some money every month (7)she was an orphan. The nun (8) her saying that she had got an excellenmaster.",
    "options": [
      "gentle",
      "bad",
      "nice",
      "good"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11076,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 5,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Onefinemorning a (4) man knocked at the doors of the home for the aged run by nuns. Hetoldthenun in charge that a she was (5) to Delhi, he wanted to leave his servant-maid to the (6) of the nuns. He assured the nun of sending some money every month (7)she was an orphan. The nun (8) her saying that she had got an excellenmaster.",
    "options": [
      "moved",
      "shifted",
      "changed",
      "transferred"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11077,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 6,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Onefinemorning a (4) man knocked at the doors of the home for the aged run by nuns. Hetoldthenun in charge that a she was (5) to Delhi, he wanted to leave his servant-maid to the (6) of the nuns. He assured the nun of sending some money every month (7)she was an orphan. The nun (8) her saying that she had got an excellenmaster.",
    "options": [
      "care",
      "home",
      "custody",
      "protection"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11078,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 7,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Onefinemorning a (4) man knocked at the doors of the home for the aged run by nuns. Hetoldthenun in charge that a she was (5) to Delhi, he wanted to leave his servant-maid to the (6) of the nuns. He assured the nun of sending some money every month (7)she was an orphan. The nun (8) her saying that she had got an excellenmaster.",
    "options": [
      "because",
      "and",
      "though",
      "if"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11079,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 8,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Onefinemorning a (4) man knocked at the doors of the home for the aged run by nuns. Hetoldthenun in charge that a she was (5) to Delhi, he wanted to leave his servant-maid to the (6) of the nuns. He assured the nun of sending some money every month (7)she was an orphan. The nun (8) her saying that she had got an excellenmaster.",
    "options": [
      "loved",
      "praised",
      "consoled",
      "condoled"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11080,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 9,
    "kind": "Practice",
    "question": "Wily",
    "options": [
      "Angry",
      "Wise",
      "Stupid",
      "Cunning"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11081,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 10,
    "kind": "Practice",
    "question": "Temerity",
    "options": [
      "Paucity",
      "Verity",
      "Audacity",
      "Simplicity"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11082,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 11,
    "kind": "Practice",
    "question": "Fabricate",
    "options": [
      "Unearth",
      "Construct",
      "Demolish",
      "Renovate"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11083,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 12,
    "kind": "Practice",
    "question": "Gregarious (a) Sociable (b) Societal (c) Unsociable (d) Solitary INSTRUCTIONS 1. This practicesetcomprises four sections. Section A : Verbal Ability in English; Section B : Numerical Ability; Section C : Reasoning and Military Aptitude; Section D : General Awareness. 2. The set will consist of 100 questions and each questions will be of 3 marks. 3. Each questions have four options, of which one is correct. The students are advised to read all the options thoroughly. 4. The reis one-third negative marking in the set. Ti Time:2 hrs. Max. Marks: 300 Practice Set 1 Practice Set - 1 13. Pragmatic",
    "options": [
      "Indefinite",
      "Vague",
      "Optimistic",
      "Idealistic"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11084,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 13,
    "kind": "Practice",
    "question": "Pragmatic",
    "options": [
      "Indefinite",
      "Vague",
      "Optimistic",
      "Idealistic"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11085,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 14,
    "kind": "Practice",
    "question": "In the blues:",
    "options": [
      "Beingcolourful",
      "Melancholyandlowspirited",
      "Behavelikealord",
      "Cheerful and happy"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11086,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 15,
    "kind": "Practice",
    "question": "See eye to eye:",
    "options": [
      "State at each other",
      "Agree",
      "Depend on",
      "Makean effort"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11087,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 16,
    "kind": "Practice",
    "question": "Talkshop:",
    "options": [
      "Talk about one’s profession",
      "Talk about shopping",
      "Ridicule",
      "Treatlightly"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11088,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 17,
    "kind": "Practice",
    "question": "Bad blood:",
    "options": [
      "Infected blood",
      "Ill-feeling",
      "Unfaithful",
      "Suspicion"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11089,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 18,
    "kind": "Practice",
    "question": "Wear one’s heart on one’s sleeve:",
    "options": [
      "Lure passionately",
      "Dotherightthing",
      "Show one’s feelings",
      "Beintimate"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11090,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 19,
    "kind": "Practice",
    "question": "In the following questions, a word has been spelt in four different ways, one of which is correct. Choose the correctly spelt word.",
    "options": [
      "Dysentary",
      "Dysantery",
      "Dysentry",
      "Dysentery"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11091,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 20,
    "kind": "Practice",
    "question": "In the following questions, a word has been spelt in four different ways, one of which is correct. Choose the correctly spelt word.",
    "options": [
      "Rejevanation",
      "Rejuvenation",
      "Rejvenation",
      "Rejuenation"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11092,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 21,
    "kind": "Practice",
    "question": "In the following questions, a word has been spelt in four different ways, one of which is correct. Choose the correctly spelt word.",
    "options": [
      "accomodate",
      "acommodate",
      "accommodate",
      "accommodat"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11093,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 22,
    "kind": "Practice",
    "question": "In the following questions, a word has been spelt in four different ways, one of which is correct. Choose the correctly spelt word.",
    "options": [
      "vegeterian",
      "vegetarian",
      "vegetarean",
      "vegitarean"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11094,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 23,
    "kind": "Practice",
    "question": "I have seen as bad or a worse scenes of disorder b at the English fair than c in any other d Australian mining town.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11095,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 24,
    "kind": "Practice",
    "question": "The officers are now a perfectly b happy fishing, boating, shooting, playing cricket c and other sports d .",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11096,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 25,
    "kind": "Practice",
    "question": "While in conversation with a a high military officer he told me b that at the headquarters c nothing was known d . The subject should come before the verb. SECTION-B : NUMERICAL ABILITY",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 114,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 1",
    "number": 26,
    "kind": "Practice",
    "question": "465 coins consists of 1 rupee, 50 paiseand 25 paise coins. Their values a rein the ratio 5:3:1.The number of each type of coins respectively is",
    "options": [
      "155,186,124",
      "154,187,124",
      "154,185,126",
      "150,140,175"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 115,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 27,
    "kind": "Practice",
    "question": "A car covers four successive 6 km stretches at speeds of 25 kmph, 50 kmph,75 kmph and 150 kmph respectively. Its average speed over this distance is",
    "options": [
      "25kmph",
      "50kmph",
      "75kmph",
      "150kmph"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 116,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 1",
    "number": 28,
    "kind": "Practice",
    "question": "Kabirbuysanarticlewith 25% discount on its marked price. Hemakes a profit of 10% by selling it at `660.The marked price is",
    "options": [
      "`600",
      "`685",
      "`700",
      "`800"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 117,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 29,
    "kind": "Practice",
    "question": "In a class of 250 students, 75.8% took French and 49.4% took Latin. How many students took both Frenchand Latin?",
    "options": [
      "189.0",
      "123.0",
      "63.0",
      "90.0"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 310,
    "topic": "Time and Work",
    "source": "Practice Set 1",
    "number": 30,
    "kind": "Practice",
    "question": "A is 3 times more efficient than B.Hence, he takes 60 days less in painting a room. In how many days, work will be completed, if A and Bboth work together ?",
    "options": [
      "30 days",
      "45 days",
      "1 22 days 2",
      "1 17 days 2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 118,
    "topic": "Problems on Ages",
    "source": "Practice Set 1",
    "number": 31,
    "kind": "Practice",
    "question": "In a family, a couple has a son and daughter. The age of the father is three times that of his daughter and the age of the son is half of his mother. The wife is nineyears younger to her husband and the brother is seven years older than his sister. What is the age of the mother ?",
    "options": [
      "40 years",
      "45 years",
      "50 years",
      "60 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 119,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 1",
    "number": 32,
    "kind": "Practice",
    "question": "The monthly income of Komal and Ash a a rein the ratio of 4:3.Their monthly expenses a rein the ratio of 3:2.However, both save ` 600 per month. What is their total monthly income?",
    "options": [
      "`8,400",
      "`5,600",
      "`4,200",
      "`2,800"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 120,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 33,
    "kind": "Practice",
    "question": "A worker reaches his factory 3 minutes late if his speed from his house to the factory is 5 km/hr If he walks at a speed of 6 km/hr, then he reaches the factory 7 minutes early. The distance of the factory from his house is",
    "options": [
      "4km",
      "5km",
      "6km",
      "7km Practice Set - 1"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 311,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 34,
    "kind": "Practice",
    "question": "One local and another express train were proceeding in the same direction on parallel tracks at 29 km/hour and 65 km/hour respectively. The driver of the former noticed that it took exactly 16 seconds for the faster train to pass by him. What is the length of the faster train ?",
    "options": [
      "60m",
      "120m",
      "160m",
      "240m"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 121,
    "topic": "Mensuration",
    "source": "Practice Set 1",
    "number": 35,
    "kind": "Practice",
    "question": "A gardener increased the area of his rectangular garden by increasing its length by 40% and decreasing its width by 20%. The area of the new garden",
    "options": [
      "has increased by20%.",
      "has increased by12%.",
      "has increased by8%.",
      "is exactlythesameas the old area."
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 122,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 36,
    "kind": "Practice",
    "question": "There are two candidates Bhikuand Mhatreforanelection. Bhiku gets 65 % of the total valid votes. If the total votes were 6,000, what is the number of valid votes that the other candidate Mhatre gets if 25 % of the total votes were declared invalid ?",
    "options": [
      "1575",
      "1625",
      "1675",
      "1525"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 123,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 1",
    "number": 37,
    "kind": "Practice",
    "question": "A sum of`5,000 lent on simple interest amounts to `5,700 in two years. If the rate of interest is increased by four percentage, then what would the sum amount to in the same period ?",
    "options": [
      "`5,980",
      "`6,100",
      "`5,900",
      "`6,300"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 124,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 38,
    "kind": "Practice",
    "question": "Mira’s expenditure and savings are in the ratio 3 : 2. Her income increases by 10%. Her expenditure also increases by 12%. Byhowmuch % doher savings increase ?",
    "options": [
      "7%",
      "9%",
      "10%",
      "13%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 125,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 1",
    "number": 39,
    "kind": "Practice",
    "question": "The difference between the simple interest and the compound interest compounded annually at the rate of 12% perannum on Rs 5000 for two years will be:",
    "options": [
      "`47.50",
      "`63",
      "`45",
      "`72"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 126,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 1",
    "number": 40,
    "kind": "Practice",
    "question": "A pipe can fill a cistern in 6 hours. Due to a leak in its bottom, itis filled in 7 hours. When the cistern is full, in how much time will it be emptied by the leak ?",
    "options": [
      "42hours",
      "40hours",
      "43hours",
      "45hours"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 127,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 41,
    "kind": "Practice",
    "question": "A man in a train notices that he can count 21 telephone posts in one minute. If the yare known to be 50 metres apart, then at what speed is the train travelling ?",
    "options": [
      "45km/h",
      "60km/h",
      "63km/h",
      "65km/h"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 128,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 42,
    "kind": "Practice",
    "question": "A and Bruna 5 kmraceonaroundcourseof 400 m. If their speeds be in the ratio 5 : 4, how often does the winner pass the other?",
    "options": [
      "1 4 2 times",
      "3 2 4 times",
      "1 3 2 times",
      "1 2 2 times"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 129,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 1",
    "number": 43,
    "kind": "Practice",
    "question": "Which of the following pair of fractions add sup to a number greater than 5?",
    "options": [
      "6 11 , 5 13",
      "3 8 , 4 11",
      "5 11 , 3 7",
      "4 3 , 3 5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 130,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 1",
    "number": 44,
    "kind": "Practice",
    "question": "If the fractions 7 5 , 11 8 , 3 2 , 13 9 are arranged in ascending order, then the correct sequence is :",
    "options": [
      "7 5 , 11 8 , 3 2 , 13 9",
      "11 8 , 7 5 , 13 9 , 3 2",
      "13 9 , 7 5 , 11 8 , 3 2",
      "13 9 , 3 2 , 11 8 , 7 5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 131,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 1",
    "number": 45,
    "kind": "Practice",
    "question": "A cistern has three pipes, A, Band C.The pipes A and Bcan fill it in 4 and 5 hours respectively and pipe Ccanemptyitin 2 hours. If the pipes are opened in an order at 1, 2 and 3 A.M., when will the cistern be empty?",
    "options": [
      "3P.M.",
      "7P.M.",
      "4P.M.",
      "5P.M."
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 11097,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 46,
    "kind": "Practice",
    "question": "Identify the diagram that best represents the relationship among the classes given below : Liquids, Milk, Riverwater",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11098,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 47,
    "kind": "Practice",
    "question": "Identify the diagram that best represents the relationship among milk, goat, cow, hen? Answer figures : (a) (b) (c) (d) Practice Set - 1 48. Identify the figure which best represents the relationship among Tree, Plant, and House. Answer figures : (a) (b) (c) (d) 49. Identifythediagramwhichrepresenttherelationshipamong the following:- Capsules, Antibiotics, Injection. (a) (b) (c) (d) 50. Identifythe diagram which represents the best relationship amongathletes, football players and cricket-players.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11099,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 48,
    "kind": "Practice",
    "question": "Identify the figure which best represents the relationship among Tree, Plant, and House. Answer figures :",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11100,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 49,
    "kind": "Practice",
    "question": "Identifythediagramwhichrepresenttherelationshipamong the following:- Capsules, Antibiotics, Injection.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11101,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 50,
    "kind": "Practice",
    "question": "Identifythe diagram which represents the best relationship amongathletes, football players and cricket-players.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11102,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 51,
    "kind": "Practice",
    "question": "In each of the following questions, four words have been given out of which four are alike in some manner, while the fourth one is different. Choose the word which is different from the rest.",
    "options": [
      "Pear",
      "Apple",
      "Litchi",
      "Orange"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11103,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 52,
    "kind": "Practice",
    "question": "In each of the following questions, four words have been given out of which four are alike in some manner, while the fourth one is different. Choose the word which is different from the rest.",
    "options": [
      "Chameleon",
      "Crocodile",
      "Alligator",
      "Locust"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11104,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 53,
    "kind": "Practice",
    "question": "In each of the following questions, four words have been given out of which four are alike in some manner, while the fourth one is different. Choose the word which is different from the rest.",
    "options": [
      "Cumin",
      "Groundnut",
      "Cinnamon",
      "Pepper"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11105,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 54,
    "kind": "Practice",
    "question": "In each of the following questions, four words have been given out of which four are alike in some manner, while the fourth one is different. Choose the word which is different from the rest.",
    "options": [
      "Sleet",
      "Mist",
      "Hailstone",
      "Vapour"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11106,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 55,
    "kind": "Practice",
    "question": "In each of the following questions, four words have been given out of which four are alike in some manner, while the fourth one is different. Choose the word which is different from the rest.",
    "options": [
      "Zinc",
      "Iron",
      "Aluminium",
      "Mercury"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11107,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 56,
    "kind": "Practice",
    "question": "Microphone: Loud:: Microscope: ?",
    "options": [
      "Elongate",
      "Investigate",
      "Magnify",
      "Examine"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11108,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 57,
    "kind": "Practice",
    "question": "Poles: Magnet:: ?: Battery",
    "options": [
      "Cells",
      "Power",
      "Terminals",
      "Energy"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11109,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 58,
    "kind": "Practice",
    "question": "Cassock: Priest::?: Graduate",
    "options": [
      "Cap",
      "Tie",
      "Coat",
      "Gown"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11110,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 59,
    "kind": "Practice",
    "question": "Ornithologist: Bird:: Arc he a log ist :?",
    "options": [
      "Islands",
      "Mediators",
      "Archealogy",
      "Aquatic"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11111,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 60,
    "kind": "Practice",
    "question": "Cloth : Mill:: Newspaper :?",
    "options": [
      "Editor",
      "Reader",
      "Paper",
      "Press"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11112,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 61,
    "kind": "Practice",
    "question": "Which one of the following is always in 'Sentiment'?",
    "options": [
      "Cruelty",
      "Insight",
      "Neutrality",
      "Emotion"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11113,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 62,
    "kind": "Practice",
    "question": "Controversy always involves",
    "options": [
      "Dislike",
      "Injustice",
      "Disagreement",
      "Passion"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11114,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 63,
    "kind": "Practice",
    "question": "What is found necessarily in newspaper?",
    "options": [
      "Date",
      "Advertisement",
      "News",
      "Editor"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11115,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 64,
    "kind": "Practice",
    "question": "If we are going early in the morning towards the south the sun will be visible at our left:",
    "options": [
      "Always",
      "Never",
      "Often",
      "Sometimes"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11116,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 65,
    "kind": "Practice",
    "question": "Which one of the following is always associated with 'justice'?",
    "options": [
      "Hypocrisy",
      "Legitimate",
      "Magnanimity",
      "Diminutiveness"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11117,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 66,
    "kind": "Practice",
    "question": "Question-Figures Answer-Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11118,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 67,
    "kind": "Practice",
    "question": "Question-Figures Answer-Figures (a) (b) (c) (d) Practice Set - 1 68. Question-Figures Answer-Figures (a) (b) (c) (d) 69. Question-Figures Answer-Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11119,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 68,
    "kind": "Practice",
    "question": "Question-Figures Answer-Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11120,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 69,
    "kind": "Practice",
    "question": "Question-Figures Answer-Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11121,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 70,
    "kind": "Practice",
    "question": "Question-Figures : : :: ? Answer-Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11122,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 71,
    "kind": "Practice",
    "question": "Question-Figures : :: : Answer-Figures (1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11123,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 72,
    "kind": "Practice",
    "question": "In the following questions the reis some relationship between the two figure on the left of (::) the same relationship exists between the two terms on the right, of which one is missing. Find the missing one from the given alternative.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11124,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 73,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11125,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 74,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11126,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 75,
    "kind": "Practice",
    "question": "In each of the following questions four figures are given. One of these figures does not fit with the rest of the figures. Find out that correct serial number.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11127,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 76,
    "kind": "Practice",
    "question": "A F Z B",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11128,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 77,
    "kind": "Practice",
    "question": "(1) (2) (3) (4) (a) (b) (c) (d) Practice Set - 1 78. (1) (2) (3) (4) (a) (b) (c) (d) 79. (a) (b) (c) (d) 80. ? (a) (b) (c) (d) SECTION-D : GENERAL AWARENESS 81. Under which Article of the Constitution can an individual move to the Supreme Courtdirectlyin case of any violation of Fundamental Rights? (a) Article 31 (b) Article 32 (c) Article 28 (d) Article 29 82. The Dandi Marchof Gandhi-is an example of (a) Non-Coopefation (b) Direct Action (c) Boycott (d) Civil Disobedience 83. Which one of the following inscriptions relate to the Chalukyaking, Pulakesin II? (a) Nasik (b) Maski (c) Hathigumpha (d) Aihole 84. The filtration unit of kidney is (a) yellowfiber (b) axon (c) nephron (d) neuron 85. Yeast is an important source of (a) protein (b) vitamin B (c) invertase (d) vitamin C 86. The longest river of peninsular India is (a) Godavari (b) Krishna (c) Kaveri (d) Narmada 87. Minorities Rights Dayis observed in India on (a) 18 th December (b) 23 rd December (c) 5 th September (d) 1 st December 88. \"Sattriya Nritya” recognised as a classical dance form of Indiabythe Sangeet Natak Aka demi only in 2000, originated from (a) Tripura (b) Assam (c) Karnataka (d) Gujarat 89. Which one of the following National Park/Sanctuaryisnot in Rajasthan ? (a) Sariska National Park (b) Sambar Wildlife Sanctuary (c) Rajaji National Park (d) Rhanthambore National Park 90. Which of the following is associated with Panchayati Raj? (a) Nanavati Commission (b) Balwant Rai Mehta Committee (c) Librahan Commission (d) Shah Commission 91. ‘Pehli Udaan’ is a name given to (a) Launchingof Air Asiain India (b) SBI's Savings Account Schemefor children (c) Proposed Bullet Train in India (d) Satellitesent to Mars 92. Jean Tirole has won Nobel Prize in which of the below category? (a) Literature (b) Physics (c) Chemistry (d) Economics 93. What does ‘Ozone Layer’ absorb? (a) g-rays (b) Infraredrays (c) Ultravioletrays (d) X-rays 94. Who among the following is the author of\"The scatter here is too great\"? (a) Kedarnath Singh (b) Bilal Tanweer (c) Deepti Kapoor (d) Mahesh Rao 95. The Pilotlesstarget aircraft, fabricated at the Aeronautical Development Establishment, Bengaluru, is:",
    "options": [
      "Lakshya",
      "Cheetah",
      "Nishant",
      "Arjun"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11129,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 78,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11130,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 79,
    "kind": "Practice",
    "question": "In each of the questions, the reis a big figure at the top having a vacant chamber. Identify one figure from the given choices which will fit into the vacant chamber.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11131,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 80,
    "kind": "Practice",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11132,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 81,
    "kind": "Practice",
    "question": "Under which Article of the Constitution can an individual move to the Supreme Courtdirectlyin case of any violation of Fundamental Rights?",
    "options": [
      "Article31",
      "Article32",
      "Article28",
      "Article29"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11133,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 82,
    "kind": "Practice",
    "question": "The Dandi Marchof Gandhi-is an example of",
    "options": [
      "Non-Coopefation",
      "DirectAction",
      "Boycott",
      "CivilDisobedience"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11134,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 83,
    "kind": "Practice",
    "question": "Which one of the following inscriptions relate to the Chalukyaking, Pulakesin II?",
    "options": [
      "Nasik",
      "Maski",
      "Hathigumpha",
      "Aihole"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11135,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 84,
    "kind": "Practice",
    "question": "The filtration unit of kidney is",
    "options": [
      "yellowfiber",
      "axon",
      "nephron",
      "neuron"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11136,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 85,
    "kind": "Practice",
    "question": "Yeast is an important source of",
    "options": [
      "protein",
      "vitaminB",
      "invertase",
      "vitaminC"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11137,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 86,
    "kind": "Practice",
    "question": "The longest river of peninsular India is",
    "options": [
      "Godavari",
      "Krishna",
      "Kaveri",
      "Narmada"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11138,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 87,
    "kind": "Practice",
    "question": "Minorities Rights Dayis observed in India on",
    "options": [
      "18th December",
      "23rd December",
      "5th September",
      "1st December"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11139,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 88,
    "kind": "Practice",
    "question": "\"Sattriya Nritya” recognised as a classical dance form of Indiabythe Sangeet Natak Aka demi only in 2000, originated from",
    "options": [
      "Tripura",
      "Assam",
      "Karnataka",
      "Gujarat"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11140,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 89,
    "kind": "Practice",
    "question": "Which one of the following National Park/Sanctuaryisnot in Rajasthan ?",
    "options": [
      "SariskaNationalPark",
      "SambarWildlifeSanctuary",
      "RajajiNationalPark",
      "RhanthamboreNationalPark"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11141,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 90,
    "kind": "Practice",
    "question": "Which of the following is associated with Panchayati Raj?",
    "options": [
      "NanavatiCommission",
      "BalwantRaiMehtaCommittee",
      "LibrahanCommission",
      "ShahCommission"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11142,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 91,
    "kind": "Practice",
    "question": "‘Pehli Udaan’ is a name given to",
    "options": [
      "LaunchingofAir AsiainIndia",
      "SBI'sSavingsAccount Schemefor children",
      "ProposedBulletTrain inIndia",
      "Satellitesent toMars"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11143,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 92,
    "kind": "Practice",
    "question": "Jean Tirole has won Nobel Prize in which of the below category?",
    "options": [
      "Literature",
      "Physics",
      "Chemistry",
      "Economics"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11144,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 93,
    "kind": "Practice",
    "question": "What does ‘Ozone Layer’ absorb?",
    "options": [
      "g-rays",
      "Infraredrays",
      "Ultravioletrays",
      "X-rays"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11145,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 94,
    "kind": "Practice",
    "question": "Who among the following is the author of\"The scatter here is too great\"?",
    "options": [
      "KedarnathSingh",
      "BilalTanweer",
      "DeeptiKapoor",
      "Mahesh Rao"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11146,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 95,
    "kind": "Practice",
    "question": "The Pilotlesstarget aircraft, fabricated at the Aeronautical Development Establishment, Bengaluru, is: (a) Lakshya (b) Cheetah (c) Nishant (d) Arjun Practice Set - 1 96. Which of the following statements are true about the impact of Alexander’sinvasion of India? (a) Alexander destroyed the power of petty states in the north (b) The invasion opened up four distinct routes by land and sea (c) Greek settlements such as Buoukephala on the Ind us were established (d) His invasion helps as to build Indian chronology for subsequent events on a definite basis. 97. The Blue Revolution is related with (a) Fish production (b) Foodgrain production (c) Oilseed production (d) Milkproduction 98. Which one of the following is not a line of demarcation between two countries ? (a) Durand Line (b) Mac Mahon Line (c) Plimsoll Line (d) Maginot Line 99. Who among the following first propounded the idea of Basic Education? (a) Jawahar Lal Nehru (b) Raja Ram Mohan Roy (c) Mahatma Gandhi (d) Dayanand Saraswati 100. Which of the following Countrieswill the host for the 2020 Olympic Games?",
    "options": [
      "SouthAfrica",
      "Netherlands",
      "Japan",
      "Italy ANSWERS &SOLUTIONS 1. (b) Thecommander hadorderedthelights tobeputoffby 7 :00 pm, hetook a round tocheck ifhissoldiers had obeyed his orders or not. 2. (d) Refer to the last two lines of the passage. 3. (c) As written in the passage. 4. (a) 5. (d) 6. (c) 7. (a) 8. (c) 9. (d) 'Wily' means 'cunning' which also means skillful or clever. 10. (c) 'Audacity' best expresses the meaning of 'temerity' which alsomeans'arrogance' 11. (c) Fabricatemeansmakeupsomethingartificialoruntrue whiledemolish meansdestroycompletelywhich isjust opposite. 12. (c) Gregariousdenotestendingtoformagroupwithothers of the same species and unsociable is the opposite. 13. (d) Pragmaticmeansconcernedwithpracticalmatterswhile idealislicmeansboundedwithlimits. 14. (b) ‘Blues’ refer to bad moods,melancholy, lowspirit, ill temper. 15. (b) Seeing eye to eye means approving of each other or agreeing with each other. 16. (a) This means to talk about one’s profession in a dry, boring way. 17. (b) Bad - blood reefers to the element of animosity in a person and, thus, ill - feeling. 18. (c) This means to express openly one’s desires or emotions. 19. (b) 20. (d) 21. (c) 22. (b) 23. (a) The underlined portion should be deleted. 24. (d) and indulging in other sports. 25. (b) I was told 26. (a) Theratioofnumber ofcoins =5:6 :4 \\Thenumberofonerupeecoins 465 5 155 5 6 4 = ´ = + + Thenumber of50 paisecoins 465 6 186 5 6 4 = ´ = + + Thenumber of25 paisecoins 465 4 124 5 6 4 = ´ = + + 27. (b) Total Distance Covered Average Speed = Total Time Taken 6+6+6+6 24 = 6 6 6 6 1 1 1 1 6 25 50 75 150 25 50 75 150 Þ é ù + + + + + + ê ú ë û 24 150 50 km/hr 6 12 ´ = Þ ´ 28. (d) Letthemarked pricebe`x. Q C.P. =(x–25% ofx)= 3 4 x 3x 3x 33 S.P. 10% of x 4 4 40 æ ö Þ = + = ç ÷ è ø But, 33 660 40 x = Þx=800. 29. (c) Fr L A B A B A B È = + - Ç"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11147,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 96,
    "kind": "Practice",
    "question": "Which of the following statements are true about the impact of Alexander’sinvasion of India?",
    "options": [
      "Alexander destroyed the power of petty states in the north",
      "The invasion opened up four distinct routes by land and sea",
      "Greek settlements such as Buoukephala on the Indus were established",
      "His invasion helps as to build Indian chronology for subsequent events on a definite basis."
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11148,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 97,
    "kind": "Practice",
    "question": "The Blue Revolution is related with",
    "options": [
      "Fish production",
      "Foodgrain production",
      "Oilseed production",
      "Milkproduction"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11149,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 98,
    "kind": "Practice",
    "question": "Which one of the following is not a line of demarcation between two countries ?",
    "options": [
      "DurandLine",
      "MacMahon Line",
      "PlimsollLine",
      "MaginotLine"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11150,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 99,
    "kind": "Practice",
    "question": "Who among the following first propounded the idea of Basic Education?",
    "options": [
      "JawaharLalNehru",
      "RajaRamMohanRoy",
      "MahatmaGandhi",
      "DayanandSaraswati"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11151,
    "topic": "Other sections",
    "source": "Practice Set 1",
    "number": 100,
    "kind": "Practice",
    "question": "Which of the following Countrieswill the host for the 2020 Olympic Games?",
    "options": [
      "SouthAfrica",
      "Netherlands",
      "Japan",
      "Italy ANSWERS &SOLUTIONS 1. (b) Thecommander hadorderedthelights tobeputoffby 7 :00 pm, hetook a round tocheck ifhissoldiers had obeyed his orders or not. 2. (d) Refer to the last two lines of the passage. 3. (c) As written in the passage. 4. (a) 5. (d) 6. (c) 7. (a) 8. (c) 9. (d) 'Wily' means 'cunning' which also means skillful or clever. 10. (c) 'Audacity' best expresses the meaning of 'temerity' which alsomeans'arrogance' 11. (c) Fabricatemeansmakeupsomethingartificialoruntrue whiledemolish meansdestroycompletelywhich isjust opposite. 12. (c) Gregariousdenotestendingtoformagroupwithothers of the same species and unsociable is the opposite. 13. (d) Pragmaticmeansconcernedwithpracticalmatterswhile idealislicmeansboundedwithlimits. 14. (b) ‘Blues’ refer to bad moods,melancholy, lowspirit, ill temper. 15. (b) Seeing eye to eye means approving of each other or agreeing with each other. 16. (a) This means to talk about one’s profession in a dry, boring way. 17. (b) Bad - blood reefers to the element of animosity in a person and, thus, ill - feeling. 18. (c) This means to express openly one’s desires or emotions. 19. (b) 20. (d) 21. (c) 22. (b) 23. (a) The underlined portion should be deleted. 24. (d) and indulging in other sports. 25. (b) I was told 26. (a) Theratioofnumber ofcoins =5:6 :4 \\Thenumberofonerupeecoins 465 5 155 5 6 4 = ´ = + + Thenumber of50 paisecoins 465 6 186 5 6 4 = ´ = + + Thenumber of25 paisecoins 465 4 124 5 6 4 = ´ = + + 27. (b) Total Distance Covered Average Speed = Total Time Taken 6+6+6+6 24 = 6 6 6 6 1 1 1 1 6 25 50 75 150 25 50 75 150 Þ é ù + + + + + + ê ú ë û 24 150 50 km/hr 6 12 ´ = Þ ´ 28. (d) Letthemarked pricebe`x. Q C.P. =(x–25% ofx)= 3 4 x 3x 3x 33 S.P. 10% of x 4 4 40 æ ö Þ = + = ç ÷ è ø But, 33 660 40 x = Þx=800. 29. (c) Fr L A B A B A B È = + - Ç"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  }
];
const questionSet15: AfcatQuestion[] = [
  {
    "id": 11152,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 1,
    "kind": "Practice",
    "question": "Auctions are public (1) of goods, conducted by an (2) auctioneer. He encourages buyers to (3) higher prices and finally names the (4) bidder as the buyer of the goods. This is called ‘knocking down’ the goods, for when the bidding ends the auctioneer (5) a small hammer on a table in front of him. Choose the word for blank (1).",
    "options": [
      "sale",
      "marketing",
      "promotion",
      "viewing"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11153,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 2,
    "kind": "Practice",
    "question": "Auctions are public (1) of goods, conducted by an (2) auctioneer. He encourages buyers to (3) higher prices and finally names the (4) bidder as the buyer of the goods. This is called ‘knocking down’ the goods, for when the bidding ends the auctioneer (5) a small hammer on a table in front of him. Choose the word for blank (2).",
    "options": [
      "authoritative",
      "allowed",
      "authentic",
      "approved"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11154,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 3,
    "kind": "Practice",
    "question": "Auctions are public (1) of goods, conducted by an (2) auctioneer. He encourages buyers to (3) higher prices and finally names the (4) bidder as the buyer of the goods. This is called ‘knocking down’ the goods, for when the bidding ends the auctioneer (5) a small hammer on a table in front of him. Choose the word for blank (3).",
    "options": [
      "bid",
      "buy",
      "get",
      "bargain"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11155,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 4,
    "kind": "Practice",
    "question": "Auctions are public (1) of goods, conducted by an (2) auctioneer. He encourages buyers to (3) higher prices and finally names the (4) bidder as the buyer of the goods. This is called ‘knocking down’ the goods, for when the bidding ends the auctioneer (5) a small hammer on a table in front of him. Choose the word for blank (4).",
    "options": [
      "smartest",
      "highest",
      "biggest",
      "strongest"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11156,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 5,
    "kind": "Practice",
    "question": "Auctions are public (1) of goods, conducted by an (2) auctioneer. He encourages buyers to (3) higher prices and finally names the (4) bidder as the buyer of the goods. This is called ‘knocking down’ the goods, for when the bidding ends the auctioneer (5) a small hammer on a table in front of him. Choose the word for blank (5).",
    "options": [
      "bangs",
      "thrashes",
      "smashes",
      "hits"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11157,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 6,
    "kind": "Practice",
    "question": "Apprise:",
    "options": [
      "Praise",
      "Inform",
      "Conceal",
      "Assess"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11158,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 7,
    "kind": "Practice",
    "question": "Periodic:",
    "options": [
      "Infrequent",
      "Continuous",
      "Occasional",
      "Regular"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11159,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 8,
    "kind": "Practice",
    "question": "Gruesome:",
    "options": [
      "Sullen",
      "Hideous",
      "Exhausting",
      "Insulting"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11160,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 9,
    "kind": "Practice",
    "question": "Knack:",
    "options": [
      "Talent",
      "Dullness",
      "Dexterity",
      "Balance"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11161,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 10,
    "kind": "Practice",
    "question": "Pernicious:",
    "options": [
      "Prolonged",
      "Ruinous",
      "Ruthless",
      "Beneficial"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11162,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 11,
    "kind": "Practice",
    "question": "Opulence:",
    "options": [
      "Luxury",
      "Transparency",
      "Weath",
      "Poverty"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11163,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 12,
    "kind": "Practice",
    "question": "Anyone can free himself from the clutches of difficulties, if he",
    "options": [
      "eliminatesnarrowoutlook",
      "fulfilshisresponsibilities",
      "discards idleness",
      "discharges his obligations"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11164,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 13,
    "kind": "Practice",
    "question": "What has freedom undeniably offered to the citizens of India? (a) New opportunities (b) New outlook (c) Newresponsibilities (d) New values INSTRUCTIONS 1. This practicesetcomprises four sections. Section A : Verbal Ability in English; Section B : Numerical Ability; Section C : Reasoning and Military Aptitude; Section D : General Awareness. 2. The set will consist of 100 questions and each questions will be of 3 marks. 3. Each questions have four options, of which one is correct. The students are advised to read all the options thoroughly. 4. The reis one-third negative marking in the set. Ti Time:2 hrs. Max. Marks: 300 Practice Set 2 Practice Set - 2 14. One thing needs to be stressed more than anything else in this new set-up. It is that people should (a) discard narrowness of outlook (b) discipline themselves suitably (c) work to their full capacity (d) substitute old values with new ones 15. Work should be the motto of our citizens. (a) Resourceful (b) Incessant (c) Productive (d) Ingenious 16. Nothing else can give us joy except",
    "options": [
      "service",
      "idleness",
      "wealth",
      "freedom"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11165,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 14,
    "kind": "Practice",
    "question": "One thing needs to be stressed more than anything else in this new set-up. It is that people should",
    "options": [
      "discard narrowness of outlook",
      "discipline themselves suitably",
      "worktotheir fullcapacity",
      "substitute old values with new ones"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11166,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 15,
    "kind": "Practice",
    "question": "Work should be the motto of our citizens.",
    "options": [
      "Resourceful",
      "Incessant",
      "Productive",
      "Ingenious"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11167,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 16,
    "kind": "Practice",
    "question": "Nothing else can give us joy except",
    "options": [
      "service",
      "idleness",
      "wealth",
      "freedom"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11168,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 17,
    "kind": "Practice",
    "question": "To be above board.",
    "options": [
      "To have a good height",
      "To be honest in any business deal",
      "Having no debts",
      "To tryto be beautiful"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11169,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 18,
    "kind": "Practice",
    "question": "To cry wolf.",
    "options": [
      "Tolisten eagerly",
      "Togivefalsealarm",
      "Toturn pale",
      "To keep off starvation"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11170,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 19,
    "kind": "Practice",
    "question": "He is on the wrong side of seventy.",
    "options": [
      "more than seventy years old",
      "less than seventy years old",
      "seventy years old",
      "eighty years old"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11171,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 20,
    "kind": "Practice",
    "question": "To have an axe to grind.",
    "options": [
      "a private end to serve",
      "to fail to arouse interest",
      "to have no result",
      "to work for both sides"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11172,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 21,
    "kind": "Practice",
    "question": "To drive home.",
    "options": [
      "To find one’s root",
      "To return to place of rest",
      "Backtooriginalposition",
      "To emphasise"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11173,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 22,
    "kind": "Practice",
    "question": "In the following questions four words are given in each question, out of which only one word is correctly spelt. Find the correctly spelt word and indicate it in the Answer-Sheet by blackening the appropriate rectangle [ ].",
    "options": [
      "garulous",
      "garrulous",
      "garullous",
      "garrullous"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11174,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 23,
    "kind": "Practice",
    "question": "In the following questions four words are given in each question, out of which only one word is correctly spelt. Find the correctly spelt word and indicate it in the Answer-Sheet by blackening the appropriate rectangle [ ].",
    "options": [
      "marquee",
      "markue",
      "marquei",
      "marquie"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11175,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 24,
    "kind": "Practice",
    "question": "In the following questions four words are given in each question, out of which only one word is correctly spelt. Find the correctly spelt word and indicate it in the Answer-Sheet by blackening the appropriate rectangle [ ].",
    "options": [
      "puissant",
      "puiscant",
      "puiscent",
      "puissent"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11176,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 25,
    "kind": "Practice",
    "question": "In the following questions four words are given in each question, out of which only one word is correctly spelt. Find the correctly spelt word and indicate it in the Answer-Sheet by blackening the appropriate rectangle [ ].",
    "options": [
      "disconncerting",
      "disconserting",
      "discuncerting",
      "disconcerting SECTION-B :"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 312,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 2",
    "number": 26,
    "kind": "Practice",
    "question": "Divide 50 into two parts sot hat the sum of their reciprocals is 1/12.",
    "options": [
      "28,22",
      "35,15",
      "20,30",
      "24,36"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 313,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 27,
    "kind": "Practice",
    "question": "Rakesh got 273 marks in an examination and scored 5% more than the pass %. If Lokesh got 312 marks, then by what % above the pass mark did he pass the examination?",
    "options": [
      "20%",
      "27%",
      "25%",
      "15%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 314,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 2",
    "number": 28,
    "kind": "Practice",
    "question": "A man sold an article at a loss of 20%.If he sells the article for `12 more, he would have gained 10%. The cost price of the article is",
    "options": [
      "`60",
      "`40",
      "`30",
      "`22"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 315,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 2",
    "number": 29,
    "kind": "Practice",
    "question": "What is the least fraction which, when added to or subtracted from 29 15 12 16 + , will make the result a whole number?",
    "options": [
      "38 21",
      "38 31",
      "48 31",
      "48 17"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 316,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 2",
    "number": 30,
    "kind": "Practice",
    "question": "Among the goods purchased by a trader, two-fifth were sold at 20% loss, and there amain ing were sold at a profit. If on the whole 10% profit is made, what per cent of profit did the trader make on the remaining goods?",
    "options": [
      "15%",
      "20%",
      "30%",
      "40%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 317,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 2",
    "number": 31,
    "kind": "Practice",
    "question": "Twoequal sums of money were invested, one at 4% and the other at 4.5%. At the end of 7 years, the simple interest received from the latter exceeded to that received from the former by`31.50. Each sum was:",
    "options": [
      "`1,200",
      "`600",
      "`750",
      "`900"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 318,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 2",
    "number": 32,
    "kind": "Practice",
    "question": "Threebrothers A, Band Cdividedasumamongthemselves and their mother in the ratio 3 : 3 : 3 :4. If their mother got ` 5,000 more than each son, how much amount did all the three brothers get ?",
    "options": [
      "`15,000",
      "`65,000",
      "`30,000",
      "`45,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 319,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 33,
    "kind": "Practice",
    "question": "A train 100 metres long meets a man going in opposite Directionsat 5 km/hr and passes him in 1 7 5 seconds. What is the speed of the train in km/hr ?",
    "options": [
      "45km/hr",
      "60km/hr",
      "55km/hr",
      "50km/hr"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 320,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 2",
    "number": 34,
    "kind": "Practice",
    "question": "Ifx+ y> 5 and x–y> 3, then which of the following gives all possible values of x ?",
    "options": [
      "x>3",
      "x>4",
      "x>5",
      "x<5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 132,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 35,
    "kind": "Practice",
    "question": "After having spent 35% of the money on machinery, 40% on raw material and 10% on staff, a person is left with ` 60,000. The total amount of money spent on machinery and raw material is :",
    "options": [
      "`1,76,000",
      "`1,70,000",
      "`3,00,000",
      "`3,40,000"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 133,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 36,
    "kind": "Practice",
    "question": "An aero plane travels distances 2500 km,1200 kmand 500 km at the rate of 500 km/hr,400 km/hr, and 250 km/hr, respectively. The average speed is",
    "options": [
      "420km/hr",
      "405km/hr",
      "410km/hr",
      "575km/hr"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 134,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 37,
    "kind": "Practice",
    "question": "The population of a village is 10,000. If the population increases by 10% in the first year, by 20% in the second year and due to mass exodus, it decreases by 5 % in the third year, what will be its population after 3 years?",
    "options": [
      "13,860",
      "11,540",
      "12,860",
      "12,540"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 135,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 38,
    "kind": "Practice",
    "question": "A plane left 30 min later than its scheduled time to reach its destination 1500 kmaway. In order toreachintimeitincrea ses its speed by 250 km/h. What is its original speed ?",
    "options": [
      "1000km/h",
      "750km/h",
      "600km/h",
      "800km/h Practice Set - 2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 321,
    "topic": "Time and Work",
    "source": "Practice Set 2",
    "number": 39,
    "kind": "Practice",
    "question": "X and Y can do a piece of work in 30 days. They work together for 6 days and then Xquits and Yfinishesthework in 32 more days. In how many days can Y do the piece of work alone ?",
    "options": [
      "30 days",
      "32 days",
      "34 days",
      "40 days"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 322,
    "topic": "Mensuration",
    "source": "Practice Set 2",
    "number": 40,
    "kind": "Practice",
    "question": "The ratio of two numbers is 3 : 4. If 5 is added to both the numbers, the ratio becomes 4:5.The product of the numbers added to the sum of the squares of the numbers is",
    "options": [
      "950",
      "925",
      "700",
      "725"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 136,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 2",
    "number": 41,
    "kind": "Practice",
    "question": "A cistern has a leak which would empty it in 8 hours. A tap is turned on which admits 6 lit res a minute into the cistern and it is now emptied in 12 hours. The cistern can hold",
    "options": [
      "7860litres",
      "6840litres",
      "8640litres",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 323,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 42,
    "kind": "Practice",
    "question": "If a% of xis equaltob% ofy, then c% ofyiswhat % of x ?",
    "options": [
      "c%",
      "% b ac",
      "% a bc",
      "abc%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 137,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 43,
    "kind": "Practice",
    "question": "In a class, the average score of girls in an examination is 73 and that of boys is 71. The average score of the whole class is 71.8. The percentage of the girls in the class is :",
    "options": [
      "60%",
      "40%",
      "1.8%",
      "18%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 324,
    "topic": "Mensuration",
    "source": "Practice Set 2",
    "number": 44,
    "kind": "Practice",
    "question": "Two numbers are such as that square of one is 224 less than 8 times the square of the other. If the numbers are in the ratio of 3:4, the yare:",
    "options": [
      "12,16",
      "6,8",
      "9,12",
      "Noneofthese"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 325,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 45,
    "kind": "Practice",
    "question": "A train 300 m long is running at a speed of 90 km/hr. How many seconds will it take to cross a 200 m long train running in the opposite direction at a speed of 60 km/hr ?",
    "options": [
      "1 7 5 sec",
      "60 sec",
      "12 sec",
      "20 sec"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 11177,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 46,
    "kind": "Practice",
    "question": "YVP, WTN, URL,?",
    "options": [
      "SPJ",
      "TQLS",
      "VSP",
      "SRJ"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11178,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 47,
    "kind": "Practice",
    "question": "BD, FH, JL, NP,?",
    "options": [
      "PQ",
      "RS",
      "SU",
      "RT"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11179,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 48,
    "kind": "Practice",
    "question": "If A=1, ACE= 9, then ART=?",
    "options": [
      "29",
      "38",
      "10",
      "39"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11180,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 49,
    "kind": "Practice",
    "question": "If A=26, SUN=27, then CAT=_________",
    "options": [
      "27",
      "72",
      "57",
      "58"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11181,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 50,
    "kind": "Practice",
    "question": "If O= 16, FOR=42, then what is FRON Tequalto?",
    "options": [
      "61",
      "65",
      "73",
      "78"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11182,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 51,
    "kind": "Practice",
    "question": "Choose the word which is least like the other words in the group.",
    "options": [
      "Skull",
      "Appendix",
      "Pelvis",
      "Fibula"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11183,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 52,
    "kind": "Practice",
    "question": "Choose the word which is least like the other words in the group.",
    "options": [
      "Island",
      "Coast",
      "Harbour",
      "Oasis"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11184,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 53,
    "kind": "Practice",
    "question": "Choose the word which is least like the other words in the group.",
    "options": [
      "Tonnes",
      "Quintals",
      "Kilometres",
      "Kilograms"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11185,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 54,
    "kind": "Practice",
    "question": "Choose the word which is least like the other words in the group.",
    "options": [
      "Tomato",
      "Carrot",
      "Ginger",
      "Potato"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11186,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 55,
    "kind": "Practice",
    "question": "Choose the word which is least like the other words in the group.",
    "options": [
      "Verse",
      "Rhyme",
      "Couplet",
      "Rhetoric"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11187,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 56,
    "kind": "Practice",
    "question": "Ice: Coldness:: Earth :?",
    "options": [
      "Weight",
      "Jungle",
      "Gravitation",
      "Sea"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11188,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 57,
    "kind": "Practice",
    "question": "Physician : Treatment:: Judge:?",
    "options": [
      "Punishment",
      "Judgement",
      "Lawyer",
      "Court"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11189,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 58,
    "kind": "Practice",
    "question": "Flow: River:: Stagnant:?",
    "options": [
      "Rain",
      "Stream",
      "Pool",
      "Canal"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11190,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 59,
    "kind": "Practice",
    "question": "Country: President :: State :?",
    "options": [
      "Governor",
      "M.P",
      "Legislator",
      "Minister"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11191,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 60,
    "kind": "Practice",
    "question": "Melt: Liquid:: Freeze:?",
    "options": [
      "Ice",
      "Condense",
      "Solid",
      "Force"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11192,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 61,
    "kind": "Practice",
    "question": "Statement: The situation of this area still continues to be tense and out of control. Peoplearerequestedtobein their homes only. Assumptions: I. There had been someserious incidents. II.Peoplewill not gototheoffice. III.Normalcywillberestoredshortly.",
    "options": [
      "OnlyIisimplicit",
      "OnlyIandIIareimplicit",
      "OnlyIandIIIareimplicit",
      "Allareimplicit"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11193,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 62,
    "kind": "Practice",
    "question": "Statement: To improve the employment situation in India, there is a need to recast the present educational system towardsimplementation of scientific discoveries in daily life. Assumptions: I. The students after completingsuch education maybe able to earn theirlivelihood. II. This may bring meaning of education in the minds of the youth. III. The state may earn more revenue as more and more people will engage themselves in self-employment.",
    "options": [
      "OnlyIandIIareimplicit",
      "OnlyIIIisimplicit",
      "OnlyIandIIIareimplicit",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11194,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 63,
    "kind": "Practice",
    "question": "Statement: Pramod decided to get the railwayreservation in May, for the journey he wants to make in July, to Madras. Practice Set - 2 Assumptions: I. The railways issuesreservationstwomonths in advance. II. There are more than one trains to Madras. III. There will be vacancy in the desired class.",
    "options": [
      "OnlyIisimplicit",
      "OnlyIIandIIIareimplicit",
      "OnlyIandIIIareimplicit",
      "Allareimplicit"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11195,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 64,
    "kind": "Practice",
    "question": "(A) To forgive is divine. Divinefactsarerare. Forgiveness is rare. (B) G is the brother of A and the father of L. B is the wife of A. L is the daughter of G. (C) Pepsi contains added flavour. Coke contains permitted colours. Pepsi and Coke are cold drinks. (D) Some beer is wine and some beer is vodka. All wine is vodka. All beer must be vodka or wine.",
    "options": [
      "Only A",
      "A & B",
      "C & A",
      "Only D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11196,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 65,
    "kind": "Practice",
    "question": "(A) All Jadoo is Magic. Some magic is witchcraft. Some Jadoo is witchcraft. (B) Floor C is two storeys above floor D. Floor E & A are adjacent and above the floor C. In the Storey complex, Floor D is the ground Floor. (C) In the Kingdomof Lemon Grass, Tom Yarnis 400 km from Jom Yarn. Tom Kha is 300 km from Jom Yorn, and away from Tom Yarn. Tom Kha and Tom Yarn are 700 km apart. (D) Ford 1 km is a josh machine. Hyundai Santro is the complete family car. There is little josh in Santro.",
    "options": [
      "A & C",
      "Only B",
      "A & D",
      "B & C"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11197,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 66,
    "kind": "Practice",
    "question": "? X",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11198,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 67,
    "kind": "Practice",
    "question": "? X",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11199,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 68,
    "kind": "Practice",
    "question": "X",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11200,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 69,
    "kind": "Practice",
    "question": "? X",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11201,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 70,
    "kind": "Practice",
    "question": "In each of the questions, a part of the figure is given. Select one from the given four figures in which that part is embedded.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11202,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 71,
    "kind": "Practice",
    "question": "In each of the questions, a part of the figure is given. Select one from the given four figures in which that part is embedded.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11203,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 72,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11204,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 73,
    "kind": "Practice",
    "question": "In each of the questions, a part of the figure is given. Select one from the given four figures in which that part is embedded.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11205,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 74,
    "kind": "Practice",
    "question": "In these tests find the odd figure out.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11206,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 75,
    "kind": "Practice",
    "question": "In these tests find the odd figure out.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11207,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 76,
    "kind": "Practice",
    "question": "(1) (2) (3) (4) (a) (b) (c) (d) Practice Set - 2 77. (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11208,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 77,
    "kind": "Practice",
    "question": "(2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11209,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 78,
    "kind": "Practice",
    "question": "In each of the questions, which one of the four numbered figures from the right side row will replace the question mark in the left side row so as to maintain the sequence ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11210,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 79,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11211,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 80,
    "kind": "Practice",
    "question": "(1)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11212,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 81,
    "kind": "Practice",
    "question": "In context to India's defence structure ‘Agni missile’ is _____.",
    "options": [
      "Surface-to-air",
      "Air-to-air",
      "Air-to-surface",
      "Surface-to-surface"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11213,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 82,
    "kind": "Practice",
    "question": "The programme of‘Operation Flood’was concentrated on",
    "options": [
      "increasingirrigation facilities.",
      "flood control.",
      "increasingthemilkproduction.",
      "increase the flood grains production."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11214,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 83,
    "kind": "Practice",
    "question": "Article 324 of the Indian Constitution deals with the",
    "options": [
      "imposition ofPresident’s Rulein States.",
      "appointmentofFinanceCommission.",
      "powers and functions of the Chief Election Commissioner.",
      "functionsoftheUnion PublicServiceCommission."
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11215,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 84,
    "kind": "Practice",
    "question": "The founder of the Lodi Dynasty was",
    "options": [
      "BahlulLodi",
      "SikandarShah Lodi",
      "JalalKhanLodi",
      "IbrahimLodi"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11216,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 85,
    "kind": "Practice",
    "question": "Which General, who commanded the British forcesagainst the Americans in their War of Independence later became Governor-Generalof India?",
    "options": [
      "Dalhousie",
      "WilliamBentinck",
      "Wellesley",
      "Cornwallis"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11217,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 86,
    "kind": "Practice",
    "question": "The Constitutional Amendment Act that has introduced safeguards against the misuse of proclamation of national emergency is the",
    "options": [
      "42ndAmendmentAct",
      "43rdAmendmentAct",
      "44thAmendmentAct",
      "45thAmendmentAct"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11218,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 87,
    "kind": "Practice",
    "question": "The Fundamental Rights can be suspended by the",
    "options": [
      "Governor",
      "President",
      "LawMinister",
      "PrimeMinister"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11219,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 88,
    "kind": "Practice",
    "question": "Prithvi Raj Chauhan was defeated in the Second Battle of Tarain by",
    "options": [
      "MahmudGhazni",
      "MuhammadGhori",
      "QutbuddinAibak",
      "Yalduz"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11220,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 89,
    "kind": "Practice",
    "question": "The city of Prayagwasnamed Allahabad-the city of Godby",
    "options": [
      "Aurangzeb",
      "Akbar",
      "Shahjahan",
      "BahadurShah Zafar"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11221,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 90,
    "kind": "Practice",
    "question": "Which one of the following wars decided the fate of the French in India?",
    "options": [
      "Battle of Plassey",
      "BattleofWandiwash",
      "FirstCarnaticWar",
      "BattleofBuxar"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11222,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 91,
    "kind": "Practice",
    "question": "Which one of the following is a warm ocean current ?",
    "options": [
      "GulfStream",
      "Kurile",
      "Canary",
      "Labrador"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11223,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 92,
    "kind": "Practice",
    "question": "The main advantage of Rain Water Harvesting (RWH)is",
    "options": [
      "Avoid soil erosion",
      "Rechargeground water",
      "Avoid floods",
      "Reduce the loss of water"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11224,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 93,
    "kind": "Practice",
    "question": "Who was the first posthumous recipient of Bharat Ratna?",
    "options": [
      "M.G.Ramachandran",
      "B.R.Ambedkar",
      "K.Kamraj",
      "LalBahadur Shastri"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11225,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 94,
    "kind": "Practice",
    "question": "Which day is observed as “International Day of Non-Violence”",
    "options": [
      "1 st May",
      "2 nd October",
      "24th October",
      "30th January"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11226,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 95,
    "kind": "Practice",
    "question": "Lakshmibai National Institute of Physical Education (LNIPE) is in:",
    "options": [
      "Patiala",
      "Gwalior",
      "Indore",
      "Jhansi"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11227,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 96,
    "kind": "Practice",
    "question": "Amuktamalyadaistheworkof:",
    "options": [
      "KrishnadevaRaya",
      "Vachcharaj",
      "Kharavela",
      "AllasaniPeddana"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11228,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 97,
    "kind": "Practice",
    "question": "Yakshaganaisa folk dance-drama of:",
    "options": [
      "Maharashtra",
      "Karnataka",
      "Gujarat",
      "W. Bengal"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11229,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 98,
    "kind": "Practice",
    "question": "The ‘Panch Prayag’ which connotes the five sacred river confluences is in the state of ___________.",
    "options": [
      "HimachalPradesh",
      "Madhya Pradesh",
      "Uttarakhand",
      "Andhra Pradesh"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11230,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 99,
    "kind": "Practice",
    "question": "The‘Yashsvini Health Insurance’scheme is associated with which of the following states?",
    "options": [
      "Punjab",
      "Karnataka",
      "TamilNadu",
      "Andhra Pradesh"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11231,
    "topic": "Other sections",
    "source": "Practice Set 2",
    "number": 100,
    "kind": "Practice",
    "question": "Which of the following pairs is incorrect ?",
    "options": [
      "Amirkhusro– Sarod",
      "BhimSen Joshi–Vocalmusic",
      "UtpalDutt–Films",
      "ShambhuMaharaj–Kathak"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  }
];
const questionSet16: AfcatQuestion[] = [
  {
    "id": 11232,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 1,
    "kind": "Practice",
    "question": "The dome of St. Peter's Basilica:",
    "options": [
      "bears no relation tothe onein themodel",
      "was destroyed after the model was built",
      "israised morethan the onein themodel",
      "followstheplan ofthemodel"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11233,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 2,
    "kind": "Practice",
    "question": "According to the passage, Michelangelo is :",
    "options": [
      "a private person",
      "one of the greatest artists in the world",
      "themostfamous architect in Rome",
      "screamingin horror"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11234,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 3,
    "kind": "Practice",
    "question": "Why did Michelangelo destroy so many drawings before he died?",
    "options": [
      "Nobody knows",
      "Theywereunimportant",
      "They were only drafts",
      "He had changed the drawings"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11235,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 4,
    "kind": "Practice",
    "question": "Which of the following is meaning to word ‘dome’ as used in passage?",
    "options": [
      "Floor",
      "Archedpartofceiling",
      "Foot",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11236,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 5,
    "kind": "Practice",
    "question": "Which of these fits gap 7?",
    "options": [
      "authorised",
      "alerted",
      "signalled",
      "cautioned"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11237,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 6,
    "kind": "Practice",
    "question": "Which of these fits gap 5?",
    "options": [
      "supervised",
      "solo",
      "team",
      "shared"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11238,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 7,
    "kind": "Practice",
    "question": "Which of these fits gap 8?",
    "options": [
      "suppressed",
      "captive",
      "trapped",
      "entangled"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11239,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 8,
    "kind": "Practice",
    "question": "Which of these fits gap 6?",
    "options": [
      "beath-taking",
      "fail-safe",
      "stimulating",
      "life-changing"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11240,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 9,
    "kind": "Practice",
    "question": "That which has a double meaning",
    "options": [
      "doubtless",
      "uncertain",
      "controversial",
      "ambiguous"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11241,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 10,
    "kind": "Practice",
    "question": "Incapable of making errors (a) infallible (b) incorrigible (c) impervious (d) inexplicable INSTRUCTIONS 1. This practicesetcomprises four sections. Section A : Verbal Ability in English; Section B : Numerical Ability; Section C : Reasoning and Military Aptitude; Section D : General Awareness. 2. The set will consist of 100 questions and each questions will be of 3 marks. 3. Each questions have four options, of which one is correct. The students are advised to read all the options thoroughly. 4. The reis one-third negative marking in the set. Ti Time:2 hrs. Max. Marks: 300 Practice Set 3 Practice Set - 3 11. Governed by a sense of duty (a) conscious (b) sensible (c) intelligent (d) conscientious 12. The depository where state records and documents are preserved (a) museum (b) library (c) emporium (d) archive 13. That which is nolonger fashionable or in use (a) unused (b) ancient (c) obsolete (d) old 14. Murder of a king",
    "options": [
      "homicide",
      "fratricide",
      "regicide",
      "parricide"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11242,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 11,
    "kind": "Practice",
    "question": "Governed by a sense of duty",
    "options": [
      "conscious",
      "sensible",
      "intelligent",
      "conscientious"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11243,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 12,
    "kind": "Practice",
    "question": "The depository where state records and documents are preserved",
    "options": [
      "museum",
      "library",
      "emporium",
      "archive"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11244,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 13,
    "kind": "Practice",
    "question": "That which is nolonger fashionable or in use",
    "options": [
      "unused",
      "ancient",
      "obsolete",
      "old"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11245,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 14,
    "kind": "Practice",
    "question": "Murder of a king",
    "options": [
      "homicide",
      "fratricide",
      "regicide",
      "parricide"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11246,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 15,
    "kind": "Practice",
    "question": "To turn over a new leaf",
    "options": [
      "To change completely one’s course of action",
      "To shift attention to new problems",
      "To cover up one’s faults by wearing new marks",
      "To change the old habits and adopt new ones"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11247,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 16,
    "kind": "Practice",
    "question": "To wrangle over an ass’s shadow",
    "options": [
      "To act in a foolish way",
      "Toquarrel over trifles",
      "To waste time on petty things",
      "To do something funny"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11248,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 17,
    "kind": "Practice",
    "question": "All Agog",
    "options": [
      "Everybody",
      "Allready",
      "Restless",
      "Almighty"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11249,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 18,
    "kind": "Practice",
    "question": "To take with a grain of salt",
    "options": [
      "Totakewith somereservation",
      "Totakewith total disbelief",
      "Totakewholeheartedly",
      "To take seriously"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11250,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 19,
    "kind": "Practice",
    "question": "Hobson’s choice",
    "options": [
      "Feelingofinsecurity",
      "Accept or leave the other",
      "Feeling of strength",
      "Excellentchoice"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11251,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 20,
    "kind": "Practice",
    "question": "To take through one’s hat",
    "options": [
      "To speak fluently",
      "To talk nonsense",
      "Totalkwisdom",
      "Tospeakat random"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11252,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 21,
    "kind": "Practice",
    "question": "Choose the correct spelling of the given word.",
    "options": [
      "Efflorascence",
      "Efflorescence",
      "Efllorescence",
      "Eflorescence"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11253,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 22,
    "kind": "Practice",
    "question": "Choose the correct spelling of the given word.",
    "options": [
      "Aliennate",
      "Allienate",
      "Alienate",
      "Alienatte"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11254,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 23,
    "kind": "Practice",
    "question": "Choose the correct spelling of the given word.",
    "options": [
      "Forefiet",
      "Forefeit",
      "Forfeit",
      "Forfiet"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11255,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 24,
    "kind": "Practice",
    "question": "Choose the correct spelling of the given word.",
    "options": [
      "Comemorate",
      "Commemmorate",
      "Momemmorate",
      "Commemorate"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11256,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 25,
    "kind": "Practice",
    "question": "Choose the correct spelling of the given word.",
    "options": [
      "Exemple",
      "Exampel",
      "Example",
      "Exampal SECTION-B :"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 138,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 3",
    "number": 26,
    "kind": "Practice",
    "question": "The prize money of `1,800 is divided among 3 students A, Band Cin such away that 4 times the share of A is equal to 6 times the share of B, which is equal to 3 times the share of C. Then A’s share is",
    "options": [
      "`400",
      "`600",
      "`700",
      "`800"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 139,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 27,
    "kind": "Practice",
    "question": "The average of 5 consecutivenumbers is n. If the next two numbers are also included, the average of the 7 numbers will",
    "options": [
      "increase by 2",
      "increase by 1",
      "remainthesame",
      "increaseby1.4"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 140,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 3",
    "number": 28,
    "kind": "Practice",
    "question": "The compound interest on a certain sum for two years is ` 618, whereas the simple interest on the same sum at the same rate for two years is ` 600. The rate of interest per annumis",
    "options": [
      "18%",
      "9%",
      "6%",
      "3%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 141,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 29,
    "kind": "Practice",
    "question": "If the numerator and the denominator of a proper fraction are increased by the same quantity, then the resulting fraction is:",
    "options": [
      "alwaysgreater than theoriginalfraction",
      "alwaysless than the original fraction",
      "alwaysequal totheoriginal fraction",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 142,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 30,
    "kind": "Practice",
    "question": "Outof 40 boys in a class, average weight of 30 is 60 kgand the average weight of the remaining is 56 kg. The average weight (in kilogram)of the whole classis",
    "options": [
      "58.5",
      "58",
      "57",
      "59"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 143,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 31,
    "kind": "Practice",
    "question": "AC Dwassoldat a profit of 1 12 % 2 . If it had been sol data profit of 15%, it would have gained him `10 more. The cost prices of CD is (in `)",
    "options": [
      "450",
      "500",
      "400",
      "550"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 144,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 32,
    "kind": "Practice",
    "question": "Mr. X’ssalaryisincreasedby 20%.On the increase, the tax rate is 10% higher. The percentage increase in his tax liability is:",
    "options": [
      "20",
      "22",
      "23",
      "cannotbedetermined"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 145,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 3",
    "number": 33,
    "kind": "Practice",
    "question": "Halfthegirlsandone-third of the boy sofa college reside in the hostel. Whatfractionalpartofthestudentbodyishostle dwellers if the total number of girls in the college is 100 and is 4 1 of the total student strength ?",
    "options": [
      "5 3",
      "8 5",
      "5 2",
      "None of these Practice Set - 3"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 326,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 3",
    "number": 34,
    "kind": "Practice",
    "question": "A train covers 180 km distance in 4 hours. Another train covers the same distance in 1 hour less. What is the differ- ence in the distances covered by these trains in one hour ?",
    "options": [
      "45km",
      "9km",
      "40km",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 146,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 35,
    "kind": "Practice",
    "question": "A man sells an article at 5% profit. If he had bought it at 5% less and sold it for `1 less, he would have gained 10%.The cost price of the article is :",
    "options": [
      "`200",
      "`150",
      "`240",
      "`280"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 147,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 3",
    "number": 36,
    "kind": "Practice",
    "question": "A bag contains `216 in the form of one rupee,50 paiseand 25 paisecoinsintheratioof 2:3:4.The number of 50 paise coins is :",
    "options": [
      "96",
      "144",
      "114",
      "141"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 148,
    "topic": "Time and Work",
    "source": "Practice Set 3",
    "number": 37,
    "kind": "Practice",
    "question": "A can do 50% more work as B can do in the same time. B alone can doa piece of work in 20 hours. A, with help of B, can finish the same work in how many hours ?",
    "options": [
      "12Hours",
      "8 Hours",
      "1 13 3 Hours",
      "1 5 2 Hours"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 149,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 3",
    "number": 38,
    "kind": "Practice",
    "question": "Anil calculated that it will take 45 minutes to cover a distance of 60 km by his car. How long will it take to cover the same distance if the speed of his car is reduced by 15 km/hr?",
    "options": [
      "36min",
      "55.38min",
      "48min",
      "40min"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 150,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 39,
    "kind": "Practice",
    "question": "A trader has a weighing balance that shows 1,200 gm for a kilogram. Hefurthermarksuphiscostpriceby 10%.Then the net profit percentage is",
    "options": [
      "32%",
      "23%",
      "31.75%",
      "23.5%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 151,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 3",
    "number": 40,
    "kind": "Practice",
    "question": "` 6500 were divided equally among a certain number of persons. Hadtherebeen 15 more persons each would have got ` 30 less. Find the original number of persons.",
    "options": [
      "45",
      "50",
      "55",
      "48"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 152,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 3",
    "number": 41,
    "kind": "Practice",
    "question": "A number of friends decided to goon a picnic and planned to spend `96 on eatables. Four of them, did not turn up. As a consequence, the remaining ones had to contribute ` 4 each extra. The number of those who attended the picnic was ?",
    "options": [
      "8",
      "16",
      "12",
      "24"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 153,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 42,
    "kind": "Practice",
    "question": "Ravi’ssalaryis 150% of Amit’ssalary. Amit’ssalaryis 80% of Ram’ssalary. What is the ratio of Ram’s salary to Ravi’s salary?",
    "options": [
      "1:2",
      "2:3",
      "5:6",
      "6:5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 154,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 3",
    "number": 43,
    "kind": "Practice",
    "question": "` 5,887 is divided between Shyam and Ram, such that Shyam’ssh are at the end of 9 years is equal to Ram’ssh are at the end of 11 years, compounded annually at the rate of 5%. The share of Shyamis",
    "options": [
      "`2,088",
      "`2,000",
      "`3,087",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 155,
    "topic": "Time and Work",
    "source": "Practice Set 3",
    "number": 44,
    "kind": "Practice",
    "question": "The average monthly salary of employees, consisting of officers and workers, of an organisation is ` 6000. The average salary of an officer is `15000 while that of a worker is`4000 per month. If there area total 600 employees in the organisation, find the number of Workers.",
    "options": [
      "491",
      "320",
      "400",
      "432"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 156,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 45,
    "kind": "Practice",
    "question": "A car owner buys petrol at ` 7.50, ` 8.00 and ` 8.50 per litre for three successive years. What approximately is his average cost per litre of petrol if he spends ` 4000 each year ?",
    "options": [
      "` 8",
      "` 9",
      "`7.98",
      "`8.50"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 11257,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 46,
    "kind": "Practice",
    "question": "'Rabbit'is related to'Burrow'in the same way as'Lunatic'is related to:",
    "options": [
      "Prison",
      "Cell",
      "Barrack",
      "Asylum"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11258,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 47,
    "kind": "Practice",
    "question": "'Smoke' is related to'Pollution' in the same way as 'War' is related to:",
    "options": [
      "Victory",
      "Treaty",
      "Defeat",
      "Destruction"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11259,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 48,
    "kind": "Practice",
    "question": "Walk'is related to'Run'in the same way as'Breeze'is related to:",
    "options": [
      "Cold",
      "Dust",
      "Wind",
      "Air"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11260,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 49,
    "kind": "Practice",
    "question": "Wheat, Barley, Rice",
    "options": [
      "Food",
      "Agriculture",
      "Farm",
      "Gram"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11261,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 50,
    "kind": "Practice",
    "question": "Clutch, Brake, Horn",
    "options": [
      "Car",
      "Scooter",
      "Accident",
      "Vehicle"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11262,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 51,
    "kind": "Practice",
    "question": "Thermometer: Temperature",
    "options": [
      "Millimeter:Scale",
      "Length :Breadth",
      "SolarEnergy:Sun",
      "Cardiograph:Heartrate"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11263,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 52,
    "kind": "Practice",
    "question": "Sound : Muffled",
    "options": [
      "Moisture:Humid",
      "Colour: Faded",
      "Despair:Anger",
      "Odour : Pungent"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11264,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 53,
    "kind": "Practice",
    "question": "Platform: Train (a) Aero plane: Aerodrome (b) Hotel: Tourist (c) Quay: Ship (d) Footpath : Traveller Practice Set - 3 54. Scales: Fish (a) Bear: Fur (b) Woman: Dress (c) Skin: Man (d) Tree: Leaves 55. Numismatist: Coins",
    "options": [
      "Jeweller:Jewels",
      "Cartographer :Maps",
      "Philatelist: Stamps",
      "Geneticist :Chromosomes"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11265,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 54,
    "kind": "Practice",
    "question": "Scales: Fish",
    "options": [
      "Bear:Fur",
      "Woman: Dress",
      "Skin:Man",
      "Tree: Leaves"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11266,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 55,
    "kind": "Practice",
    "question": "Numismatist: Coins",
    "options": [
      "Jeweller:Jewels",
      "Cartographer :Maps",
      "Philatelist: Stamps",
      "Geneticist :Chromosomes"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11267,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 56,
    "kind": "Practice",
    "question": "Mammals, Cows, Crows",
    "options": [
      "E",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11268,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 57,
    "kind": "Practice",
    "question": "Women, Mothers, Engineers",
    "options": [
      "E",
      "C",
      "D",
      "A"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11269,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 58,
    "kind": "Practice",
    "question": "Family, Sons, Daughters",
    "options": [
      "E",
      "B",
      "C",
      "A"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11270,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 59,
    "kind": "Practice",
    "question": "Colour, Cloth, Merchant",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11271,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 60,
    "kind": "Practice",
    "question": "Konark, Pushkar, India",
    "options": [
      "E",
      "D",
      "C",
      "B"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11272,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 61,
    "kind": "Practice",
    "question": "Find the odd letter group from the alternatives.",
    "options": [
      "LPXOY",
      "RQST",
      "FBDLX",
      "MPONL"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11273,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 62,
    "kind": "Practice",
    "question": "Find the odd number pair from the alternatives.",
    "options": [
      "14-16",
      "56-64",
      "77-88",
      "80-93"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11274,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 63,
    "kind": "Practice",
    "question": "Find the missing (?)figure? Questionfigures : . . . :: : ? Answer figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11275,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 64,
    "kind": "Practice",
    "question": "In the following questions number of letters skipped in between adjacent letters in the series increased by one. Which of the following series observe the rule ?",
    "options": [
      "KORYBGJ",
      "LMEYTPK",
      "KMPTYEL",
      "KPTYELM DIRECTION (Q. 65) : Find the odd number / letters/ number pair from the given alternatives."
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11276,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 65,
    "kind": "Practice",
    "question": "Find the odd word from the alternatives.",
    "options": [
      "Pathology",
      "Geology",
      "Cardiology",
      "Radiology"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11277,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 66,
    "kind": "Practice",
    "question": "(b) 67. (b) 68. (b) 69. (c) 70. (c) Practice Set - 3 71. (b) 72. (d) 73. (d) 74. (a) 75. (c) 76. (c) In fig. (X), one of the dots lies in the region common to the square and the triangle and another dot lies in the region common to the circle and the triangle. In each of the alternatives (1),(2)and (4), the region common to the square and the triangle lies within the circle. Therefore, in each of these figures, there is noregion common to the square and the triangle only. Only the alternative (3) consists of a region common to the square and the triangle only and another region common to the circle and the triangle only. Hence, fig. (3)is the answer. 77. (c) In fig.(X), one of the dots lies in the region common to the circle and the triangle only, another dot lies in the circle alone and the third dot lies in the region common to the circle and the square only. In fig.(1)thereisnoregion common to the circle and the triangle only, in fig.(2), there isnoregion common to the circle and the square and in fig. (4), thereisnoregionwhich lies in the circle alone. Only, fig. (3)consists of all the three types of regions. 78. (d) In fig. (X), one of the dots lies in the region common to the circle and the rectangle only and the other dot lies in the region common to the circle, the square and the triangle only. In each of the figures (1)and (2), the reis noregioncommon to the circle and the rectangle only. In fig. (3), thereisnoregioncommon to the circle, the square and the triangle only. Only fig. (4) consists of both the types of regions. 79. (a) In fig. (X), one of the dots lies in the square alone, another dot lies in the triangle alone and the third dot lies in the region common to the circle and the square. In fig. (2) there is no region that lies in the square alone, in fig.(3)thereisnoregionthatliesinthetriangle alone and in fig. (4) there is noregion that lies in the region common to the circle and the square only. Only fig. (1) consists of all the three types of regions. 80. (c) In fig. (X), one of the dots lies in the square alone, another dot lies in the region common to the square and the triangle only and the third dot lies in the region common to the circle and the triangle. In fig. (1), there is noregion which lies in the square alone. In each of the figures (2) and (4), there is no region common to the circle and the triangle only. Only, fig. (3) consists of all the three types of regions. 81. (a) According to the Indian Constitution, 14 members can be nominated to both the houses of parliament by the President. This is the legislative power of the President where he nominates 12 members to the Rajya Sabha and if not adequately represented 2 Anglo-Indian members to the Lok Sabha. 82. (d) A presidential system is a republican system of government where a head of government is also head of state and leads an executive branch that is separate from the legislative branch. The United States, for instance, has a presidential system. Popular election of President, nooverlapinmembershipandfixedterm of office are the main criteria of Presidential form of Government. 83. (d) Akbar introduced the Mansabdari system. This system came under the military reforms of Akbar. Under this system each officer was assigned a rank (mansab). Varying from 10 to 10,000, the mansab carried the Zat (the personal status and salary) and Sawar (the number of cavalrymen to be maintained. 84. (d) Moraines are formed in glacial regions. Moraine is accumulation of rock debris (till)carried or deposited by a glacier. The material, which ranges in size from blocks or boulders (usually faceted or striated)to sand and clay, is unstratified when dropped by the glacier and shows no sorting or bedding. 85. (d) 86. (c) 87. (d) Agniisa surface to surface missile developed in India under Integrated Guided Missile Programme. 88. (b) 89. (a) Mahabalipuramtempleisknown as‘Seven-Pagodas’. 90. (d) 91. (d) 92. (a) Ministry of Culture and the Rupayan Sansthan has signed an Mo U to set up a National Cultural Audio- Visual Archives in Jodhpur with the aim to preserve cultural heritage of the country. 93. (c) 94. (c) 95. (d) 96. (d) 97. (d) 98. (c) 99. (a) 100.(d)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 9
  },
  {
    "id": 11278,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 67,
    "kind": "Practice",
    "question": "(X) (b) (c) (a) (d)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11279,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 68,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11280,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 69,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11281,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 70,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11282,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 71,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11283,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 72,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11284,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 73,
    "kind": "Practice",
    "question": "? (X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11285,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 74,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11286,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 75,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11287,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 76,
    "kind": "Practice",
    "question": "(X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11288,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 77,
    "kind": "Practice",
    "question": "(X) (1) (2) (3) (4) (a) 1 (b) 2 (c) 3 (d) 4 Practice Set - 3 78. Select the figure which satisfies the same conditions of placement of the dots a sin Figure-X. (X) (1) (2) (3) (4) (a) 1 (b) 2 (c) 3 (d) 4 79. (X) (1) (2) (3) (4) (a) 1 (b) 2 (c) 3 (d) 4 80. (X) (1) (2) (3) (4) (a) 1 (b) 2 (c) 3 (d) 4 SECTION-D : GENERAL AWARENESS 81. How many members can be nominated to both the Houses of the Parliament by the President ? (a) 14 (b) 16 (c) 10 (d) 12 82. Presidential form of government consists of the following : (a) Popular election of the President (b) Nooverlap in membershipbetween the executive and the legislature (c) Fixedtermofoffice (d) All of the above 83. Who among the following introduced the Mansabdari system ? (a) Jahangir (b) Shah Jahan (c) Sher Shah (d) Akbar 84. Morainesareformedin (a) Monsoon region (b) Riverdeltas (c) Aridregions (d) Glacialregions 85. Who has won the 55 th Jnanpith Award 2019? (a) AP Gour (b) Vikram Seth (c) Piyush Govind (d) Akkitham Achuthan Namboothiri 86. Longest cell in human body is: (a) Bloodcell (b) Bonecell (c) Nervecell (d) Musclecell 87. Which is NOT the name of the missile developed by the Defense Research and Development Organisation (DRDO)? (a) Shaurya (b) Pinaka (c) Brahmos (d) Agni 88. ‘New Horizons’spacecraft was launched by NAS A to Study which of the following Planet? (a) Mars (b) Pluto (c) Jupiter (d) Mercury 89. Which of the following is known as ‘Seven Pagodas’? (a) Mahabalipuramtemple (b) Karlecaves (c) Chaityas (d) Elephanta caves 90. Who is the author of the book India 2020? (a) Nibal Singh (b) R.K.Narayan (c) Sidney Shelton (d) Dr. A.P.J.Abdul Kalam 91 When is the World Population Day observed? (a) May 31 (b) October 4 (c) December 10 (d) July 11 92. The Government of India has decided to set up National Cultural Audio-Visual Archives at (a) Jodhpur (b) Vadodara (c) Jalandhar (d) Ernakulam 93. Who has been crowned miss universe of the year 2019? (a) Modison Anderson (b) Ashley Alvidrez (c) Zozibini Tunzi (d) None of the above 94. The study of lake is called (a) Topology (b) Hydrology (c) Limnology (d) Potomology 95. Which countries are separated by the Mc Mahon line? (a) India and Bangladesh (b) India and Pakistan (c) China and Tibet (d) India and China 96. The ‘Chipko Movement’ is related to (a) Wildlifepreservation (b) Scientificagriculture (c) Forest conservation (d) Deforestation 97. Israel built \"Spike\", which has been decided to be bought by India is a/an (a) Radar system (b) Anti-aircraft missile (c) Stealth ship (d) Antitankmissile 98. With how many permanent members of United Nations Security Council India has civil nuclear pact signed? (a) Two (b) Three (c) Four (d) Five 99. What is the name given to military exercises conducted between India and Nepal? (a) Surya Kiran (b) Malabar (c) Indra (d) Varuna Exercise 100. The union government has announced a nationwide scheme “Rashtriya Gokul Mission” which aims to",
    "options": [
      "Eliminate diseases ofcattle",
      "Increasemilkproduction",
      "Curbslaughtering ofcattle",
      "Protect the indigenous breed of cows"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11289,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 78,
    "kind": "Practice",
    "question": "Select the figure which satisfies the same conditions of placement of the dots a sin Figure-X. (X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11290,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 79,
    "kind": "Practice",
    "question": "(X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11291,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 80,
    "kind": "Practice",
    "question": "(X) (1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4 SECTION-D :"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11292,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 81,
    "kind": "Practice",
    "question": "How many members can be nominated to both the Houses of the Parliament by the President ?",
    "options": [
      "14",
      "16",
      "10",
      "12"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11293,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 82,
    "kind": "Practice",
    "question": "Presidential form of government consists of the following :",
    "options": [
      "Popular election ofthePresident",
      "Nooverlap in membershipbetween theexecutiveand thelegislature",
      "Fixedtermofoffice",
      "All of the above"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11294,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 83,
    "kind": "Practice",
    "question": "Who among the following introduced the Mansabdari system ?",
    "options": [
      "Jahangir",
      "ShahJahan",
      "SherShah",
      "Akbar"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11295,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 84,
    "kind": "Practice",
    "question": "Morainesareformedin",
    "options": [
      "Monsoon region",
      "Riverdeltas",
      "Aridregions",
      "Glacialregions"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11296,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 85,
    "kind": "Practice",
    "question": "Who has won the 55 th Jnanpith Award 2019?",
    "options": [
      "APGour",
      "VikramSeth",
      "Piyush Govind",
      "AkkithamAchuthan Namboothiri"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11297,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 86,
    "kind": "Practice",
    "question": "Longest cell in human body is:",
    "options": [
      "Bloodcell",
      "Bonecell",
      "Nervecell",
      "Musclecell"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11298,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 87,
    "kind": "Practice",
    "question": "Which is NOT the name of the missile developed by the Defense Research and Development Organisation (DRDO)?",
    "options": [
      "Shaurya",
      "Pinaka",
      "Brahmos",
      "Agni"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11299,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 88,
    "kind": "Practice",
    "question": "‘New Horizons’spacecraft was launched by NAS A to Study which of the following Planet?",
    "options": [
      "Mars",
      "Pluto",
      "Jupiter",
      "Mercury"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11300,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 89,
    "kind": "Practice",
    "question": "Which of the following is known as ‘Seven Pagodas’?",
    "options": [
      "Mahabalipuramtemple",
      "Karlecaves",
      "Chaityas",
      "Elephanta caves"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11301,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 90,
    "kind": "Practice",
    "question": "Who is the author of the book India 2020?",
    "options": [
      "NibalSingh",
      "R.K.Narayan",
      "SidneyShelton",
      "Dr.A.P.J.AbdulKalam"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11302,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 91,
    "kind": "Practice",
    "question": "91 When is the World Population Day observed?",
    "options": [
      "May31",
      "October 4",
      "December10",
      "July11"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11303,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 92,
    "kind": "Practice",
    "question": "The Government of India has decided to set up National Cultural Audio-Visual Archives at",
    "options": [
      "Jodhpur",
      "Vadodara",
      "Jalandhar",
      "Ernakulam"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11304,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 93,
    "kind": "Practice",
    "question": "Who has been crowned miss universe of the year 2019?",
    "options": [
      "Modison Anderson",
      "AshleyAlvidrez",
      "ZozibiniTunzi",
      "None of the above"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11305,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 94,
    "kind": "Practice",
    "question": "The study of lake is called",
    "options": [
      "Topology",
      "Hydrology",
      "Limnology",
      "Potomology"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11306,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 95,
    "kind": "Practice",
    "question": "Which countries are separated by the Mc Mahon line?",
    "options": [
      "India and Bangladesh",
      "India and Pakistan",
      "China and Tibet",
      "India and China"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11307,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 96,
    "kind": "Practice",
    "question": "The ‘Chipko Movement’ is related to",
    "options": [
      "Wildlifepreservation",
      "Scientificagriculture",
      "Forest conservation",
      "Deforestation"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11308,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 97,
    "kind": "Practice",
    "question": "Israel built \"Spike\", which has been decided to be bought by India is a/an",
    "options": [
      "Radar system",
      "Anti-aircraftmissile",
      "Stealth ship",
      "Antitankmissile"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11309,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 98,
    "kind": "Practice",
    "question": "With how many permanent members of United Nations Security Council India has civil nuclear pact signed?",
    "options": [
      "Two",
      "Three",
      "Four",
      "Five"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11310,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 99,
    "kind": "Practice",
    "question": "What is the name given to military exercises conducted between India and Nepal?",
    "options": [
      "SuryaKiran",
      "Malabar",
      "Indra",
      "VarunaExercise"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11311,
    "topic": "Other sections",
    "source": "Practice Set 3",
    "number": 100,
    "kind": "Practice",
    "question": "The union government has announced a nationwide scheme “Rashtriya Gokul Mission” which aims to",
    "options": [
      "Eliminate diseases ofcattle",
      "Increasemilkproduction",
      "Curbslaughtering ofcattle",
      "Protect the indigenous breed of cows"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  }
];
const questionSet17: AfcatQuestion[] = [
  {
    "id": 11312,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 1,
    "kind": "Practice",
    "question": "A suitable title for the passage could be :",
    "options": [
      "ElementsofPatriotism",
      "HistoricalDevelopment of aNation",
      "TheroleofReligion and Historyin Patriotism",
      "ReligionandPatriotism"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11313,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 2,
    "kind": "Practice",
    "question": "Describing the element of worship \"Open to attack\", the author implies that it:",
    "options": [
      "is unnecessary",
      "leadstonational sacrifice",
      "has no historical basis",
      "cannot be justified on rational grounds"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11314,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 3,
    "kind": "Practice",
    "question": "The tone of the passage can best be described as :",
    "options": [
      "critical",
      "descriptive",
      "persuasive",
      "analytical"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11315,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 4,
    "kind": "Practice",
    "question": "Which of the following can clearly be grouped under \"intellectual convictions\" the author mentions in the opening sentence?",
    "options": [
      "Loveoffamily",
      "Love of compatriots",
      "Theelementofworship",
      "None of the above"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11316,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 5,
    "kind": "Practice",
    "question": "Which one of the following statements is false?",
    "options": [
      "We tend to like our own countrymen better than we likeforeigners",
      "Nations always stand for ideals that are important to thehuman race",
      "It isthe religiouselement in patriotism that motivates us for sacrificing ourselves for our nation",
      "Our pride of the community is bound with the community's success"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11317,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 6,
    "kind": "Practice",
    "question": "DISCOMFIT",
    "options": [
      "litigate",
      "ease",
      "conflict",
      "frustrate"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11318,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 7,
    "kind": "Practice",
    "question": "WRATH",
    "options": [
      "violence",
      "anger",
      "hatred",
      "displeasing"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11319,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 8,
    "kind": "Practice",
    "question": "ABSTINENCE",
    "options": [
      "synchronic",
      "torrential",
      "restraint",
      "gluttony DIRECTION (Qs. 9 - 10) : Choose the word which is nearly opposite in meaning to the given word."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11320,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 9,
    "kind": "Practice",
    "question": "Insipid",
    "options": [
      "Tasty",
      "Colourful",
      "Colourless",
      "Dull"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11321,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 10,
    "kind": "Practice",
    "question": "Relinquish",
    "options": [
      "Relish",
      "Continue",
      "Vanish",
      "Quench INSTRUCTIONS 1. This practicesetcomprises four sections. SectionA :VerbalAbilityin English; Section B : NumericalAbility; SectionC :"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11322,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 11,
    "kind": "Practice",
    "question": "Hasanplays",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11323,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 12,
    "kind": "Practice",
    "question": "Moreyou",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11324,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 13,
    "kind": "Practice",
    "question": "My father gave me",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11325,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 14,
    "kind": "Practice",
    "question": "Kalidasis",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11326,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 15,
    "kind": "Practice",
    "question": "The teacher a swell as his students,",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11327,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 16,
    "kind": "Practice",
    "question": "The human mind seems to have built-in ________against original thought.",
    "options": [
      "prejudices",
      "ideas",
      "interests",
      "safeguards"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11328,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 17,
    "kind": "Practice",
    "question": "The statue _________ a global symbol of freedom",
    "options": [
      "stands against",
      "stands to",
      "stands for",
      "stands as"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11329,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 18,
    "kind": "Practice",
    "question": "A child is the future of a family_________ nation.",
    "options": [
      "just as",
      "as a",
      "likea",
      "as well as of a"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11330,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 19,
    "kind": "Practice",
    "question": "If strict security measures were taken, the tragedy might have been ________",
    "options": [
      "restrained",
      "averted",
      "removed",
      "controlled"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11331,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 20,
    "kind": "Practice",
    "question": "The deceased left _______ children.",
    "options": [
      "behind",
      "for",
      "with",
      "by"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11332,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 21,
    "kind": "Practice",
    "question": "To take through one’s hat",
    "options": [
      "To speak fluently",
      "To talk nonsense",
      "Totalkwisdom",
      "Tospeakat random"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11333,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 22,
    "kind": "Practice",
    "question": "To snap one’s fingers",
    "options": [
      "To speak abruptly",
      "Toacceptimmediately",
      "To grasp eagerly",
      "To become contemptuous of"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11334,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 23,
    "kind": "Practice",
    "question": "To take the bull by the horns",
    "options": [
      "To punish a person severlyfor his arrogance",
      "Tograpplecourageouslywitha difficultythat lies in our way",
      "Tohandleitbyfierceattack",
      "To bypass the legal process and take action accord- ingtoone’sown whims."
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11335,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 24,
    "kind": "Practice",
    "question": "To be in abeyance",
    "options": [
      "To be in trouble",
      "Dualminded",
      "Ina fightingmood",
      "Insuspense"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11336,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 25,
    "kind": "Practice",
    "question": "To cast pearls before a swine",
    "options": [
      "To spend recklessly",
      "Tospend a lot ofmoneyon the unkeep of domestic hogs",
      "Towastemonkeyover trifles",
      "To offer to a person a thing which he cannot appreciate. SECTION-B :"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 157,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 4",
    "number": 26,
    "kind": "Practice",
    "question": "A student was asked to divide a number by 6 and add 12 to the quotient. He, however, first added 12 to the number and then divided it by 6, getting 112 as the answer. The correct answer should have been :",
    "options": [
      "122",
      "118",
      "114",
      "124"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 158,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 4",
    "number": 27,
    "kind": "Practice",
    "question": "One-fourth of Nikhil’s money is equal to one-sixth of Yogesh’s money. If both together have Rs 600, what is the difference between their amounts?",
    "options": [
      "`160",
      "`240",
      "`200",
      "`120"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 159,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 28,
    "kind": "Practice",
    "question": "Ram spends 20% of his monthly income on his household expenditure, 15% of the rest on books, 30% of the rest on clothes and saves the rest. On counting, he comes to know that he has finallysaved `9,520.Find his monthly income.",
    "options": [
      "`15,000",
      "`10,000",
      "`20,000",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 160,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 29,
    "kind": "Practice",
    "question": "The price of petrol is increased by 25%.How much percent must a car owner reduce his consumption of petrol so as not to increase his expenditure on petrol ?",
    "options": [
      "50%",
      "30%",
      "25%",
      "20%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 161,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 4",
    "number": 30,
    "kind": "Practice",
    "question": "If books bought at prices ranging from ` 150 to ` 300 are sold at prices ranging from`250 to`350, what is the greatest possible profit that might be made in selling 15 books?",
    "options": [
      "`3,000",
      "Cannotbedetermined",
      "`750",
      "`4,250"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 162,
    "topic": "Average",
    "source": "Practice Set 4",
    "number": 31,
    "kind": "Practice",
    "question": "The average of 30 numbers is 40 and that of other 40 numbers is 30. The average of all the numbers is",
    "options": [
      "34.5",
      "2 34 7",
      "35",
      "34"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 163,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 4",
    "number": 32,
    "kind": "Practice",
    "question": "A man sold two articles at`375 each. On one, he gains 25% and on the other, he loses 25%. The gain or loss% on the whole transaction is:",
    "options": [
      "6%",
      "1 4 % 6",
      "7%",
      "1 6 % 4 Practice Set - 4"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 327,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 4",
    "number": 33,
    "kind": "Practice",
    "question": "In a school, the ratio of boys to girls is 4: 3 and the ratio of girls to teachers is 8 : 1. The ratio of student to teachers is:",
    "options": [
      "56:3",
      "55:1",
      "49:3",
      "56:1"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 164,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 34,
    "kind": "Practice",
    "question": "Rand S start walkingeach other at 10 AM at the speeds of 3 km/hrand 4 km/hrrespectively. They were initially 17.5 km apart. At what time dotheymeet ?",
    "options": [
      "2:30PM",
      "11:30AM",
      "1:30PM",
      "12:30PM"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 165,
    "topic": "Mensuration",
    "source": "Practice Set 4",
    "number": 35,
    "kind": "Practice",
    "question": "The length and breadth of a square are increased by 30% and 20% respectively. The area of the rectangle so formed exceeds the area of the square by:",
    "options": [
      "46%",
      "66%",
      "42%",
      "56%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 166,
    "topic": "Boats and Streams",
    "source": "Practice Set 4",
    "number": 36,
    "kind": "Practice",
    "question": "The average weight of 12 crewmen in a boat is increased by 1 3 kg, when one of the crewmen whose weight is 55 kg is replaced by a new man. What is the weight of that new men ?",
    "options": [
      "58",
      "60",
      "57",
      "59"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 167,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 4",
    "number": 37,
    "kind": "Practice",
    "question": "A sum of ` 8,000 lent on simple interest amounts to`8,800 in two years. If the rate of interest is decreased by two percentage, then what would the sum amount to in the same period ?",
    "options": [
      "`8,680",
      "`8,480",
      "`8,280",
      "`8,340"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 168,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 38,
    "kind": "Practice",
    "question": "Twotrainsare 2 kmapartandtheirlengthsare 200 mand 300 m. The yare approaching towards each other with a speed of 20 m/sand 30 m/s, respectively. After how much time will they cross each other ?",
    "options": [
      "50s",
      "100s",
      "25/3s",
      "150s"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 169,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 39,
    "kind": "Practice",
    "question": "When the price of a radio was reduced by 20%, its sale increased by 80%. What was the net effect on the sale?",
    "options": [
      "44%increase",
      "44%decrease",
      "66%increase",
      "75%increase"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 170,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 40,
    "kind": "Practice",
    "question": "Deepak and Sanjeet run a 10 km race on a round course of 200 m. If their speeds be in the ratio 5:4, how often does the winner pass the other ?",
    "options": [
      "8times",
      "12times",
      "14times",
      "10times"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 171,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 4",
    "number": 41,
    "kind": "Practice",
    "question": "Twopipes Pand Qwouldfillacisternin 24 and 32 minutes, respectively. Both pipes are kept open. When should the first pipe be turned offsothat the cistern maybe just filled in 16 minutes?",
    "options": [
      "After 10minutes",
      "After 12minutes",
      "After 14minutes",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 172,
    "topic": "Mensuration",
    "source": "Practice Set 4",
    "number": 42,
    "kind": "Practice",
    "question": "If the length of a certain rectangle is decreased by 4 cmand the width is increased by 3 cm, a square with the same area as the original rectangle would result. The perimeter of the original rectangle (in centimetres)is:",
    "options": [
      "44",
      "46",
      "48",
      "50"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 173,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 43,
    "kind": "Practice",
    "question": "A, B, Ctogether earn `1450 and spend 60%,65% and 70% of their salariesrespectively. If their savings a rein the ratio 14:21 :15, the salary of Bis",
    "options": [
      "`500",
      "`600",
      "`450",
      "`750"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 174,
    "topic": "Boats and Streams",
    "source": "Practice Set 4",
    "number": 44,
    "kind": "Practice",
    "question": "Rahul can row a certain distance downstream in 6 hours and return the same distance in 9 hours. If the speed of Rahulinstillwateris 12 km/hr, find the speed of the stream.",
    "options": [
      "2km/hr",
      "2.4km/hr",
      "3km/hr",
      "Data inadequate"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 328,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 45,
    "kind": "Practice",
    "question": "Two trains, 130 m and 110 m long, are going in the same direction. The faster train takes one minute to pass the other completely. If the yare moving in opposite directions, they pass each other completely in 3 seconds. Find the speed of each train.",
    "options": [
      "38m/sec, 36m/sec",
      "42m/sec, 38m/sec",
      "36m/sec, 42m/sec",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 11337,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 46,
    "kind": "Practice",
    "question": "In each of the following questions, certain pairs of words are given, out of which the words in all pairs except one, bear a certain common relationship. Choose the pair in which the words are differently related.",
    "options": [
      "Newspaper : Editor",
      "Film : Director",
      "Stamps : Philatelist",
      "Book : Author"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11338,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 47,
    "kind": "Practice",
    "question": "In each of the following questions, certain pairs of words are given, out of which the words in all pairs except one, bear a certain common relationship. Choose the pair in which the words are differently related.",
    "options": [
      "Steel : Utensils",
      "Bronze : Statue",
      "Duralumin : Aircraft",
      "Iron : Rails"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11339,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 48,
    "kind": "Practice",
    "question": "In each of the following questions, certain pairs of words are given, out of which the words in all pairs except one, bear a certain common relationship. Choose the pair in which the words are differently related.",
    "options": [
      "Fish : Pisciculture",
      "Birds : Horticulture",
      "Bees : Apiculture",
      "Silkworm : Sericulture"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11340,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 49,
    "kind": "Practice",
    "question": "In each of the following questions, certain pairs of words are given, out of which the words in all pairs except one, bear a certain common relationship. Choose the pair in which the words are differently related.",
    "options": [
      "Principal : School",
      "Soldier : Barrack",
      "Artist: Troupe",
      "Singer : Chorus"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11341,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 50,
    "kind": "Practice",
    "question": "In each of the following questions, certain pairs of words are given, out of which the words in all pairs except one, bear a certain common relationship. Choose the pair in which the words are differently related.",
    "options": [
      "Cow : Fodder",
      "Crow : Carrion",
      "Poultry : Farm",
      "Vulture : Prey"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11342,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 51,
    "kind": "Practice",
    "question": "In each of the following questions, five words have been given out of which four are alike in some manner, while the fifth one is different. Choose the word which is different from the rest.",
    "options": [
      "Inch",
      "Foot",
      "Yard",
      "Quart"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11343,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 52,
    "kind": "Practice",
    "question": "In each of the following questions, five words have been given out of which four are alike in some manner, while the fifth one is different. Choose the word which is different from the rest.",
    "options": [
      "Mercury",
      "Bromine",
      "Aluminium",
      "Sodium"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11344,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 53,
    "kind": "Practice",
    "question": "In each of the following questions, five words have been given out of which four are alike in some manner, while the fifth one is different. Choose the word which is different from the rest.",
    "options": [
      "Mariana",
      "Nigar",
      "Angel",
      "Gersoppa"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11345,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 54,
    "kind": "Practice",
    "question": "In each of the following questions, five words have been given out of which four are alike in some manner, while the fifth one is different. Choose the word which is different from the rest.",
    "options": [
      "Arc",
      "Diagonal",
      "Tangent",
      "Radius"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11346,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 55,
    "kind": "Practice",
    "question": "In each of the following questions, five words have been given out of which four are alike in some manner, while the fifth one is different. Choose the word which is different from the rest.",
    "options": [
      "Granite",
      "Lignite",
      "Peat",
      "Anthracite"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11347,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 56,
    "kind": "Practice",
    "question": "Spinach : Fenugreek : Celery (a) These are cactus plants. (b) These are wild flowers. (c) These are wild plants. (d) These are leafy vegetables. Practice Set - 4 57. Pulpit : Pews : Steeple (a) They are connected with a glacier valley. (b) They are connected with church. (c) The terms are connected with race-course. (d) They are parts of a plant. 58. Petrol : Phosphorus : Cooking gas Options: (a) They are fuels. (b) They are highly inflammable. (c) They can`t be sold without permit. (d) India has to import them. 59. Chlorine : Fluorine : Iodine (a) These are names of inert gases. (b) These are gases at room temperature. (c) These are transition elements. (d) These are halogens. 60. Species : Genera : Family (a) These are biological terms. (b) These give information about living things for classification. (c) These are traits of animal kingdom. (d) These are groups of animals. DIRECTION (Qs. 61-65) : In each of the following questions, select a figure from amongst the four alternatives which when placed in the blank space of figure (X) would complete the pattern. 61. (X) (a) (b) (c) (d) 62. ? (X) (a) (b) (c) (d) 63 ? (X) (a) (b) (c) (d) 64. ? (a) (b) (c) (d) 65. ?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11348,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 57,
    "kind": "Practice",
    "question": "Pulpit : Pews : Steeple",
    "options": [
      "They are connected with a glacier valley.",
      "They are connected with church.",
      "The terms are connected with race-course.",
      "They are parts of a plant."
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11349,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 58,
    "kind": "Practice",
    "question": "Petrol : Phosphorus : Cooking gas Options:",
    "options": [
      "They are fuels.",
      "They are highly inflammable.",
      "They can`t be sold without permit.",
      "India has to import them."
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11350,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 59,
    "kind": "Practice",
    "question": "Chlorine : Fluorine : Iodine",
    "options": [
      "These are names of inert gases.",
      "These are gases at room temperature.",
      "These are transition elements.",
      "These are halogens."
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11351,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 60,
    "kind": "Practice",
    "question": "Species : Genera : Family",
    "options": [
      "These are biological terms.",
      "These give information about living things for classification.",
      "These are traits of animal kingdom.",
      "These are groups of animals. DIRECTION (Qs. 61-65) : In each of the following questions, selecta figure from amongst the four alternatives which when placed in the blank space of figure (X) would complete the pattern."
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11352,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 61,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11353,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 62,
    "kind": "Practice",
    "question": "? (X) (a) (b) (c) (d) 63 ? (X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11354,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 63,
    "kind": "Practice",
    "question": "(b) 64. (c) 65. (a) 66. (d) As 4 dots are formed with intersecting lines in the 4 sidedfigureso 6 dots will form with intersectinglines in the 6 sided figure. Again the dots will be in the middle of each side a sin Figure 2. 67. (a) A box surrounds the figure and the inner figure is removed, only boundary is left. 68. (c) Shadedposition is moved 45 degrees in anticlockwise direction. 69. (b) Outer figure one side is increased and inner lines one line is decreased and line position also change from vertical to horizontal. 70. (d) One side is increased in the figure and outer line taken inside and kept down opening upwards in ‘V’ shape. 71. (b) All the figures have shaded circle placed opposite to each other. Hence (b) is odd one out. 72. (b) In every shaded sector have three unshaded sector between them. Hence, (b) is odd one out. 73. (d) All images have double sided arrow except the last one. 74. (c) Every figure have some sides except (c). 75. (d) Each images have 3 linesintersectingwhile (d) have 4 linesintersecting. 76. (d) Fivelinesegments are added in each step to complete the squares in an AC Wdirection. 77. (d) One of the pins gets inverted in each step. The pins getsinverted sequentially from right to left. 78. (c) In one step, the existing element enlarges and a new element appears inside this element. In the next step, the outer element is lost 79. (d) In each step, both the elements move one space (each space is equal to half-a-side of the square boundary) downwards. Once any of the two elements reaches the lowermost position, then in the next step, it reaches the uppermost position in the next column to the right. 80. (b) Similarfigurerepeats in every third step and each time a figure reappears it gets verticallyinverted. 81. (d) The concept of Concurrent Listin Indian Constitution is borrowed from the Constitution of Australia. The Concurrent List or List-III is a list of 52 items (though the last item is numbered 47) given in Part XI of the Constitution of India, concerned with relations between the Union and States. This part is divided between legislative and administrative powers. The legislative section is divided into three lists: Union List, State List and Concurrent List. 82. (a) Calcutta with Robert Cliveiswronglymatched. Lord Curzon was associated with Calcutta. Lord Curzon felt that the Bengal province was too big to be administered efficiently and so he wanted to split it into two provinces, one of which had Dacca as its capital. 83. (d) The Crimean War came to an end by the treaty of Paris. Crimean War,(October 1853-February 1856), war fought mainly on the Crimean Peninsula between the Russians and the British, French, and Ottoman Turkish, with support from January 1855 by the army of Sardinia-Piedmont. The resulting Treaty of Paris, signed on March 30,1856, guaranteed the integrity of Ottoman Turkey and obliged Russia to surrender southern Bessarabia, at the mouth of the Danube. 84. (a) The Himalayan Mountain Rangeisan example of fold mountain. The yare known as fold mountainsbecause the mountains extend for 2500 km in length in a series of parallel ridges or folds and consist of three folds namely Himadri, Himachal, Shiwalik. 85. (a) The depletion of Ozone layer is mainly due to chlorofluorocarbons. A chlorofluorocarbon is an organic compound that contains only carbon, chlorine, and fluorine, produced as a volatile derivative of methane, ethane, and propane. They are also commonly known by the Du Pont brand name Freon. 86. (d) Sankaradeva was an eruditescholar, a prolific writer, a versatile saint-poet of unlimited merit, a lyricist of universal acceptance, a musician of high calibre, a pioneer in the field of Assamese prose, drama and dramatic performances, a painter and above all the greatest religious teacher-preacher-leader of the medieval Vaisnavamovementin Assamwhichisrightly known as the Sankaradeva Movement. 87. (c) Saffron, a spicederived from the dried stigmas of the saffron crocus. (crocus sativus) a small plant about a foot tall. Each flower has three female parts.(stigmas) two male parts. (stamens) each stigmas is red or dark red in color towards the top and yellow towards the bottom of the stigma, where itis attached to the flower. 88. (d) 89. (c) 90. (d) 91. (b) Twohome Ruleleagueswerestartedin 1915-16–one under the leadership of Lokmanya Tilakat Poonaand other under the leadership of Anne Basent and S. Subramanya Iyer at Madras. 92. (c) Three-tier system of Panchayati Raj consists of Gram Panchayat, Panchayat Samitiand Zila Parishad. 93. (d) ‘Sarva Siksha Abhiyan’ is aimed at the education of children between 6-14 years. 94. (b) 95. (a) 96. (a) 97. (a) 98. (a) 99. (a) 100. (c) Middleluminouszoneofacandleflameisthehottest.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 10
  },
  {
    "id": 11355,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 64,
    "kind": "Practice",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11356,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 65,
    "kind": "Practice",
    "question": "?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11357,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 66,
    "kind": "Practice",
    "question": "• • • •",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11358,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 67,
    "kind": "Practice",
    "question": "• • • •",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11359,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 68,
    "kind": "Practice",
    "question": "• • • •",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11360,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 69,
    "kind": "Practice",
    "question": "• • • •",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11361,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 70,
    "kind": "Practice",
    "question": "• • • •",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11362,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 71,
    "kind": "Practice",
    "question": "In each of the following questions there are four figures which are alike in some respect and one is different from others. Find out the odd figure in each questions and indicate your answer.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11363,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 72,
    "kind": "Practice",
    "question": "In each of the following questions there are four figures which are alike in some respect and one is different from others. Find out the odd figure in each questions and indicate your answer.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11364,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 73,
    "kind": "Practice",
    "question": "In each of the following questions there are four figures which are alike in some respect and one is different from others. Find out the odd figure in each questions and indicate your answer.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11365,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 74,
    "kind": "Practice",
    "question": "In each of the following questions there are four figures which are alike in some respect and one is different from others. Find out the odd figure in each questions and indicate your answer.",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11366,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 75,
    "kind": "Practice",
    "question": "(a) (b) (c) (d) Practice Set - 4 DIRECTION (Qs. 76 - 80) : Each of the following questions consists of five problem figures marked A, B, C, D and E.From the answer figures marked (a), (b), (c) and (d) select a figure which will continue the series. 76. Problem Figures (A) (B) (C) (D) (E) Answer Figures (a) (b) (c) (d) 77. Problem Figures (A) (B) (C) (D) (E) Answer Figures (a) (b) (c) (d) 78. Problem Figures (A) (B) (C) (D) (E) Answer Figures (a) (b) (c) (d) 79. Problem Figures (A) (B) (C) (D) (E) Answer Figures (a) (b) (c) (d) 80. Problem Figures \\ (A) (B) (C) (D) (E) Answer Figures (a) (b) (c) (d) SECTION-D : GENERAL AWARENESS 81. The concept of Concurrent List in Indian Constitution is borrowed from the Constitution of (a) U.S.A. (b) Japan (c) Canada (d) Australia 82. Which one of the following cities and the personalities associated with their establishment is wrongly matched ? (a) Calcutta-Robert Clive (b) Pondicherry- Francis Martin (c) Ahmedabad-Ahmad Shah I (d) Madras- Francis Day 83. The Crimean War came to an end by the (a) Treatyof St. Germain (b) Treatyof Trianon (c) Treatyof Versailles (d) Treatyof Paris 84. The Himalayan mountain range is an example of (a) Foldmountain (b) Volcanicmountain (c) Residual mountain (d) Blockmountain 85. The depletion of Ozonelayer is mainly due to (a) Chlorofluorocarbons (b) Volcaniceruptions (c) Aviation fuels (d) Radioactive rays 86. The use of which of the following regional languages was popularisedbythe Bhaktileader, Shankaradeva? (a) Bengali (b) Brijbhasha (c) Avadhi (d) Assamese 87. Which part of the plant is used as 'saffron'?",
    "options": [
      "Petals",
      "Stamens",
      "Styleand Stigma",
      "Sepals"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11367,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 76,
    "kind": "Practice",
    "question": "Problem Figures (A) (B) (C) (D) (E) Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11368,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 77,
    "kind": "Practice",
    "question": "Problem Figures (A) (B) (C) (D) (E) Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11369,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 78,
    "kind": "Practice",
    "question": "Problem Figures (A) (B) (C) (D) (E) Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11370,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 79,
    "kind": "Practice",
    "question": "Problem Figures (A) (B) (C) (D) (E) Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11371,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 80,
    "kind": "Practice",
    "question": "Problem Figures \\ (A) (B) (C) (D) (E) Answer Figures",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11372,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 81,
    "kind": "Practice",
    "question": "The concept of Concurrent List in Indian Constitution is borrowed from the Constitution of",
    "options": [
      "U.S.A.",
      "Japan",
      "Canada",
      "Australia"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11373,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 82,
    "kind": "Practice",
    "question": "Which one of the following cities and the personalities associated with their establishment is wrongly matched ?",
    "options": [
      "Calcutta-RobertClive",
      "Pondicherry- FrancisMartin",
      "Ahmedabad-Ahmad Shah I",
      "Madras- FrancisDay"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11374,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 83,
    "kind": "Practice",
    "question": "The Crimean War came to an end by the",
    "options": [
      "TreatyofSt.Germain",
      "TreatyofTrianon",
      "TreatyofVersailles",
      "TreatyofParis"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11375,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 84,
    "kind": "Practice",
    "question": "The Himalayan mountain range is an example of",
    "options": [
      "Foldmountain",
      "Volcanicmountain",
      "Residual mountain",
      "Blockmountain"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11376,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 85,
    "kind": "Practice",
    "question": "The depletion of Ozonelayer is mainly due to",
    "options": [
      "Chlorofluorocarbons",
      "Volcaniceruptions",
      "Aviation fuels",
      "Radioactive rays"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11377,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 86,
    "kind": "Practice",
    "question": "The use of which of the following regional languages was popularisedbythe Bhaktileader, Shankaradeva?",
    "options": [
      "Bengali",
      "Brijbhasha",
      "Avadhi",
      "Assamese"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11378,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 87,
    "kind": "Practice",
    "question": "Which part of the plant is used as 'saffron'? (a) Petals (b) Stamens (c) Styleand Stigma (d) Sepals Practice Set - 4 88. Suspended colloidal particles in the water can be removed by the process of : (a) Filtration (b) Adsorption (c) Absorption (d) Coagulation 89. When and by whom were the Asokan inscriptions deciphered for the first time? (a) 1787-John Tower (b) 1825-Charles Metcalfe (c) 1837-James Prinsep (d) 1810-Harry Smith 90. Which gupta emperor is said to have founded Nalanda University? (a) Skandagupta (b) Buddhagupta (c) Purugupta (d) Kumaragupta I 91. Other than Annie Besant, who among the following also launched a Home Rule Movement in India? (a) Aurobindo Ghosh (b) Bal Gangadhar Tilak (c) Gopal Krishna Gokhale (d) Moti Lal Nehru. 92. Three-tier system of Panchayati Raj consists of (a) Gram Panchayat, Panchayat Samiti, Block Samiti (b) Gram Panchayat, Block Samiti, Zila Parishad (c) Gram Panchayat, Panchayat Samiti, Zila Parishad (d) None of these 93. ‘Sarva Siksha Abhiyan’is aimed at the education of which of the following? (a) Engineeringandtechnicaleducation (b) Education of girls uptograduation level (c) Collegeeducation (d) Educationofchildren between 6-14 years 94. ‘Apna Khet, Apna Kaam’, anewscheme under MNREGA has been initiated in which state? (a) Punjab (b) Rajasthan (c) Uttra Pradesh (d) Madhya Pradesh 95. Which of the following places is famous for Chikankariwork, which is a traditionalart of embroidery? (a) Lucknow (b) Hyderabad (c) Jaipur (d) Mysore 96. The second highest Gallantryaward is (a) Mahavir Chakra (b) Vir Chakra (c) Arjuna Award (d) Ashok Chakra 97. The highest peacetime gallantry award is (a) Ashok Chakra (b) Param Vir Chakra (c) Kirti Chakra (d) Vir Chakra 98. Who has authored the book-\"Indiaandthe Global Financial Crisis\"? (a) Y.V.Reddy (b) Shankar A chary a (c) Rakesh Mohan (d) C.Rangarajan 99. Which of the following is a pair names of the same game? (a) Soccer - Football (b) Golf-Polo (c) Billiards-Carrom (d) Volleyball–Squash 100. Which zone of a candleflame is the hottest ? (a) Darkinnermostzone (b) Outermostzone (c) Middleluminouszone (d) Centralzone ANSWERS &SOLUTIONS 1. (a) To find a suitable title one should first find the central theme of the passage-Patriotism of the four given options (a) is the most appropriate because the other three options only talk about a particular idea discussed in the passage whereas none of them receives role importance all of the mare mentioned and discuss therefore a general title elements of patriotism will include all failure and well be the most appropriate title for the given passage 2. (d) “Open to attack” would mean it can be questioned or criticized. Cooperingthismeaningtothegivenoptions (a) is not necessarily true, (b) is wrong, (c) is also not necessarily true, (d) on the other hand is nearest to this meaning. Even in the larger sense of the passage (d) is the most possible answer. 3. (d) Thuscanbedonethroughelimination",
    "options": [
      "isincorrect, passage is not critical of any thing, it is rather bent morepositivelytowardspatriotism.",
      "isalsoincorrect because there is no description as such of a process.",
      "is not true because the author is only giving an analysis of several elements of patriotism and not persuadingthereadertobelieveanythingpersay.Thus",
      "is thecorrect answer. 4. (d) Thisalsowillbedonethroughelimination.“Intellectual conviction”willmeansbeliefsregardingmattersofthe intellect. None of the options given are intellectual matters,theyarerather feelings. Thereforetheanswer is(d). 5. (c) Theelementof “willingsacrifice”asmentionedinthe line“But besides all these,...... Ofwilling sacrifice, of joyful merging of the individual lifein lifeofnation” doesnotnecessarilyemergefromthereligiouselement. Both element of worship and the passage does not suggest that theformer motivates thelatter. 6. (d) If you are discomfited bysomething, it causes you to feelslightlyembarrassedor confused. In otherwords, it, frustrates you. 7. (b) Wrathisextremeanger. 8. (c) If you abstain from something, you deliberately do not doit. Abstinence, however, is a particular kind of abstaining —that from alcoholic drink, sex etc, often for health or religious reasons. If you abstain from drinking, you do not get drunk. Abstinence does not refer to“drink”only, 9, (a) The opposite of 'insipid' is 'tasty'. The word 'insipid' meansdull, boring or colorless. 10. (b) The opposite of 'relinquish' is 'continue'. Relinquish means to 'giveup'."
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11379,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 88,
    "kind": "Practice",
    "question": "Suspended colloidal particles in the water can be removed by the process of :",
    "options": [
      "Filtration",
      "Adsorption",
      "Absorption",
      "Coagulation"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11380,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 89,
    "kind": "Practice",
    "question": "When and by whom were the Asokan inscriptions deciphered for the first time?",
    "options": [
      "1787-JohnTower",
      "1825-CharlesMetcalfe",
      "1837-JamesPrinsep",
      "1810-HarrySmith"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11381,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 90,
    "kind": "Practice",
    "question": "Which gupta emperor is said to have founded Nalanda University?",
    "options": [
      "Skandagupta",
      "Buddhagupta",
      "Purugupta",
      "Kumaragupta I"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11382,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 91,
    "kind": "Practice",
    "question": "Other than Annie Besant, who among the following also launched a Home Rule Movement in India?",
    "options": [
      "Aurobindo Ghosh",
      "BalGangadharTilak",
      "GopalKrishnaGokhale",
      "MotiLalNehru."
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11383,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 92,
    "kind": "Practice",
    "question": "Three-tier system of Panchayati Raj consists of",
    "options": [
      "GramPanchayat,PanchayatSamiti,BlockSamiti",
      "GramPanchayat,BlockSamiti,ZilaParishad",
      "GramPanchayat,PanchayatSamiti,ZilaParishad",
      "None of these"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11384,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 93,
    "kind": "Practice",
    "question": "‘Sarva Siksha Abhiyan’is aimed at the education of which of the following?",
    "options": [
      "Engineeringandtechnicaleducation",
      "Education ofgirls uptograduation level",
      "Collegeeducation",
      "Educationofchildren between6-14years"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11385,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 94,
    "kind": "Practice",
    "question": "‘Apna Khet, Apna Kaam’, anewscheme under MNREGA has been initiated in which state?",
    "options": [
      "Punjab",
      "Rajasthan",
      "UttraPradesh",
      "Madhya Pradesh"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11386,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 95,
    "kind": "Practice",
    "question": "Which of the following places is famous for Chikankariwork, which is a traditionalart of embroidery?",
    "options": [
      "Lucknow",
      "Hyderabad",
      "Jaipur",
      "Mysore"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11387,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 96,
    "kind": "Practice",
    "question": "The second highest Gallantryaward is",
    "options": [
      "MahavirChakra",
      "VirChakra",
      "ArjunaAward",
      "AshokChakra"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11388,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 97,
    "kind": "Practice",
    "question": "The highest peacetime gallantry award is",
    "options": [
      "AshokChakra",
      "ParamVirChakra",
      "KirtiChakra",
      "VirChakra"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11389,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 98,
    "kind": "Practice",
    "question": "Who has authored the book-\"Indiaandthe Global Financial Crisis\"?",
    "options": [
      "Y.V.Reddy",
      "ShankarAcharya",
      "Rakesh Mohan",
      "C.Rangarajan"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11390,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 99,
    "kind": "Practice",
    "question": "Which of the following is a pair names of the same game?",
    "options": [
      "Soccer - Football",
      "Golf-Polo",
      "Billiards-Carrom",
      "Volleyball–Squash"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11391,
    "topic": "Other sections",
    "source": "Practice Set 4",
    "number": 100,
    "kind": "Practice",
    "question": "Which zone of a candleflame is the hottest ? (a) Darkinnermostzone (b) Outermostzone (c) Middleluminouszone (d) Centralzone ANSWERS &SOLUTIONS 1. (a) To find a suitable title one should first find the central theme of the passage-Patriotism of the four given options (a) is the most appropriate because the other three options only talk about a particular idea discussed in the passage whereas none of them receives role importance all of the mare mentioned and discuss therefore a general title elements of patriotism will include all failure and well be the most appropriate title for the given passage 2. (d) “Open to attack” would mean it can be questioned or criticized. Cooperingthismeaningtothegivenoptions (a) is not necessarily true, (b) is wrong, (c) is also not necessarily true, (d) on the other hand is nearest to this meaning. Even in the larger sense of the passage (d) is the most possible answer. 3. (d) Thuscanbedonethroughelimination",
    "options": [
      "isincorrect, passage is not critical of any thing, it is rather bent morepositivelytowardspatriotism.",
      "isalsoincorrect because there is no description as such of a process.",
      "is not true because the author is only giving an analysis of several elements of patriotism and not persuadingthereadertobelieveanythingpersay.Thus",
      "is thecorrect answer. 4. (d) Thisalsowillbedonethroughelimination.“Intellectual conviction”willmeansbeliefsregardingmattersofthe intellect. None of the options given are intellectual matters,theyarerather feelings. Thereforetheanswer is(d). 5. (c) Theelementof “willingsacrifice”asmentionedinthe line“But besides all these,...... Ofwilling sacrifice, of joyful merging of the individual lifein lifeofnation” doesnotnecessarilyemergefromthereligiouselement. Both element of worship and the passage does not suggest that theformer motivates thelatter. 6. (d) If you are discomfited bysomething, it causes you to feelslightlyembarrassedor confused. In otherwords, it, frustrates you. 7. (b) Wrathisextremeanger. 8. (c) If you abstain from something, you deliberately do not doit. Abstinence, however, is a particular kind of abstaining —that from alcoholic drink, sex etc, often for health or religious reasons. If you abstain from drinking, you do not get drunk. Abstinence does not refer to“drink”only, 9, (a) The opposite of 'insipid' is 'tasty'. The word 'insipid' meansdull, boring or colorless. 10. (b) The opposite of 'relinquish' is 'continue'. Relinquish means to 'giveup'."
    ],
    "subject": "Other subject",
    "sourcePage": 7
  }
];
const questionSet18: AfcatQuestion[] = [
  {
    "id": 11392,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 1,
    "kind": "Practice",
    "question": "What did the man find?",
    "options": [
      "a coconut",
      "a cocoplum",
      "a cocoon",
      "acocopalm"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11393,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 2,
    "kind": "Practice",
    "question": "What did the man see one day?",
    "options": [
      "One dayhe sawa wide opening appear",
      "One dayhe sawa largeopening appear",
      "One dayhe saw a small insect go insidethe opening",
      "Onedayhesawa small opening appear"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11394,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 3,
    "kind": "Practice",
    "question": "What did the man do to help the butterfly?",
    "options": [
      "The man took a pair of scissors and snipped off the whole of the cocoon.",
      "The man took a pair of scissors and snipped off the remainingbit ofthecocoon.",
      "Themantookahammerandcrackedtheremainingbit of the cocoon.",
      "Theman took aneedleandsnipped offtheremaining bit of the cocoon."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11395,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 4,
    "kind": "Practice",
    "question": "What happened after the man had snipped off the remaining bit of the cocoon?",
    "options": [
      "The butterflydied instantly",
      "Thebutterflyflewin to theair",
      "Thebutterflyemerged easily",
      "Thebutterflythankedthe man"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11396,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 5,
    "kind": "Practice",
    "question": "What did the man not understand in his kindness and haste?",
    "options": [
      "It was nature's way of forcing fluid from the body of the butterflyinto its wings.",
      "It was nature's wayof forcing liquid from the bodyof the butterflyinto its wings.",
      "Itwas nature'swayofforcing mobilefromthebodyof the butterflyinto its wings.",
      "It was nature's wayof forcing fluid from the wings of the butterfly into its body."
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11397,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 6,
    "kind": "Practice",
    "question": "( ) It was he who a / ( ) came running in the house b / ( ) with the news about the earthquake. c / ( ) No Error. d",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11398,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 7,
    "kind": "Practice",
    "question": "( ) Her mother does not approve of a / ( ) her to go to the party b / ( ) without dressing formally. c / ( ) No Error. d",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11399,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 8,
    "kind": "Practice",
    "question": "( ) Riding across the battle field a / ( ) the famous Bhishm b / ( ) saw a large number of dead warriors. c / ( ) No Error. d INSTRUCTIONS 1. This practicesetcomprises four sections. Section A : Verbal Ability in English; Section B : Numerical Ability; Section C : Reasoning and Military Aptitude; Section D : General Awareness. 2. The set will consist of 100 questions and each questions will be of 3 marks. 3. Each questions have four options, of which one is correct. The students are advised to read all the options thoroughly. 4. The reis one-third negative marking in the set. Ti Time:2 hrs. Max. Marks: 300 Practice Set 5 Practice Set - 5 9. ( ) My Aunt a / ( ) was first b / ( ) to get a degree c / ( ) No Error. d 10. ( ) Padmini had not rarely missed a / ( ) a dance performance or festival since b / ( ) she was eight years old. c / ( ) No Error. d 11. ( ) Krupa and Kavya studied a / ( ) in the Delhi Public School b / ( ) and so does Kamya. c / ( ) No Error. d",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 1
  },
  {
    "id": 11400,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 9,
    "kind": "Practice",
    "question": "( ) My Aunt a / ( ) was first b / ( ) to get a degree c / ( ) No Error. d",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11401,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 10,
    "kind": "Practice",
    "question": "( ) Padmini had not rarely missed a / ( ) a dance performance or festival since b / ( ) she was eight years old. c / ( ) No Error. d",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11402,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 11,
    "kind": "Practice",
    "question": "( ) Krupa and Kavya studied a / ( ) in the Delhi Public School b / ( ) and so does Kamya. c / ( ) No Error. d",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11403,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 12,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Ipeeredat the river through agapin the roots of the strangler fig. The thick branches of the tree 12 me without really protecting me. Inoticedthegentlestofripplesinthewaterandthensomething 13 began to emerge from its depths. An enormousheadupon a slender neck rose about the surface. I looked into the beast’s cold, reptilian eyes. I couldsenseno mind or soul behind them. I had to refrain from letting out a frightened 14 ! The time for retreating into the depths of the forest had arrived and I knew that it was 15 .",
    "options": [
      "either sooner rather than later",
      "either nowor never",
      "neither nowor never",
      "neither sooner nor later"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11404,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 13,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Ipeeredat the river through agapin the roots of the strangler fig. The thick branches of the tree 12 me without really protecting me. Inoticedthegentlestofripplesinthewaterandthensomething 13 began to emerge from its depths. An enormousheadupon a slender neck rose about the surface. I looked into the beast’s cold, reptilian eyes. I couldsenseno mind or soul behind them. I had to refrain from letting out a frightened 14 ! The time for retreating into the depths of the forest had arrived and I knew that it was 15 .",
    "options": [
      "magnificentyetterrifying",
      "frightening yet scary",
      "wonderful yet grand",
      "amazingyet astonishing"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11405,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 14,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Ipeeredat the river through agapin the roots of the strangler fig. The thick branches of the tree 12 me without really protecting me. Inoticedthegentlestofripplesinthewaterandthensomething 13 began to emerge from its depths. An enormousheadupon a slender neck rose about the surface. I looked into the beast’s cold, reptilian eyes. I couldsenseno mind or soul behind them. I had to refrain from letting out a frightened 14 ! The time for retreating into the depths of the forest had arrived and I knew that it was 15 .",
    "options": [
      "“Phew!”",
      "“Aah!”",
      "“Aha!”",
      "“Ouch!”"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11406,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 15,
    "kind": "Practice",
    "question": "Select the most appropriate word from the options against each number : Ipeeredat the river through agapin the roots of the strangler fig. The thick branches of the tree 12 me without really protecting me. Inoticedthegentlestofripplesinthewaterandthensomething 13 began to emerge from its depths. An enormousheadupon a slender neck rose about the surface. I looked into the beast’s cold, reptilian eyes. I couldsenseno mind or soul behind them. I had to refrain from letting out a frightened 14 ! The time for retreating into the depths of the forest had arrived and I knew that it was 15 .",
    "options": [
      "werehiding",
      "hiding",
      "hidden",
      "washiding"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11407,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 16,
    "kind": "Practice",
    "question": "Let us quickly __________.",
    "options": [
      "muddle",
      "huddle",
      "hurdle",
      "puddle"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11408,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 17,
    "kind": "Practice",
    "question": "Rajesh’scar wasn’t __________Ramesh’s, soweweretoo exhausted by the time were ached home.",
    "options": [
      "such comfortable",
      "as comfortable as",
      "comfortable enough",
      "so comfortable that"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11409,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 18,
    "kind": "Practice",
    "question": "I don’t suppose that Pramod will be elected __________ how hard he struggles as he is not completely supported by the committee.",
    "options": [
      "although",
      "seeing as",
      "nomatter",
      "however"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11410,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 19,
    "kind": "Practice",
    "question": "Regular exercise is conducive__________ heath.",
    "options": [
      "in",
      "to",
      "for",
      "of"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11411,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 20,
    "kind": "Practice",
    "question": "Can you please __________ my web site just before I publish it ?",
    "options": [
      "find out",
      "go through",
      "set out",
      "look up"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11412,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 21,
    "kind": "Practice",
    "question": "ANIMATE",
    "options": [
      "kill",
      "dead",
      "energise",
      "calm"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11413,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 22,
    "kind": "Practice",
    "question": "NIGGARDLY",
    "options": [
      "penurious",
      "generous",
      "liberal",
      "nimbus"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11414,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 23,
    "kind": "Practice",
    "question": "INDIGENTLY",
    "options": [
      "richly",
      "awfully",
      "completely",
      "diligency"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11415,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 24,
    "kind": "Practice",
    "question": "AUDACITY",
    "options": [
      "quivering",
      "patricide",
      "bravado",
      "cowardice"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 11416,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 25,
    "kind": "Practice",
    "question": "ELEVATION",
    "options": [
      "depression",
      "deflation",
      "depreciation",
      "recession SECTION-B :"
    ],
    "subject": "Other subject",
    "sourcePage": 2
  },
  {
    "id": 329,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 5",
    "number": 26,
    "kind": "Practice",
    "question": "If 3 x – 1 4 y = 6, then the value of 4 x – 1 3 y is",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 175,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 27,
    "kind": "Practice",
    "question": "A shopkeeper marks an article at a price which gives a profit of 25%.After allowing certain discount, the profit reduces to 1 12 % 2 . The discount percent is",
    "options": [
      "12%",
      "12.5%",
      "10%",
      "20%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 176,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 5",
    "number": 28,
    "kind": "Practice",
    "question": "The smallest positive integer which when multiplied by 392, gives a perfect square is",
    "options": [
      "2",
      "3",
      "5",
      "7"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 330,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 5",
    "number": 29,
    "kind": "Practice",
    "question": "If A: B=6 :7 and B: C= 8:9. Find the value of C : A?",
    "options": [
      "9 6",
      "16 21",
      "21 16",
      "6 9"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 177,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 5",
    "number": 30,
    "kind": "Practice",
    "question": "Out of a group of swans, 7/2 times the square root of the number is playing on the shore of the pond. The two remaining are inside the pond. What is the total number of swans?",
    "options": [
      "10",
      "14",
      "12",
      "16 Practice Set - 5"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 2
  },
  {
    "id": 331,
    "topic": "Percentage",
    "source": "Practice Set 5",
    "number": 31,
    "kind": "Practice",
    "question": "Anthonygot 30% of the maximum marks in an examination and failed by 10 marks. However, A mar who took the same examination, got 40% of the total marks and got 15 more than the passing marks in the examination. What were the passing marks in the examination?",
    "options": [
      "35",
      "250",
      "75",
      "85"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 178,
    "topic": "Mensuration",
    "source": "Practice Set 5",
    "number": 32,
    "kind": "Practice",
    "question": "The length oft her act angular field is increased by 25%.By what per cent must the width be reduced sothat the area in each case remains the same?",
    "options": [
      "15%",
      "17%",
      "18%",
      "20%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 179,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 33,
    "kind": "Practice",
    "question": "A machine is sold at a profit of 10%. Had it been sold for `40 less, there would have been a loss of 10%. What was the cost price ?",
    "options": [
      "`320",
      "` 200",
      "`225",
      "`250"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 180,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 5",
    "number": 34,
    "kind": "Practice",
    "question": "A train 100 metres long moving at a speed of 50 km/hr.crosses a train 120 metres long coming from opposite direction in 6 sec. The speed of the second train is",
    "options": [
      "60km/hr.",
      "82km/hr.",
      "70km/hr.",
      "74km/hr."
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 181,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 35,
    "kind": "Practice",
    "question": "A shopkeeper mark sup his goods toga in 35%.Butheallows 10% discount for cash payment. His profit on the cash transaction in percentage, is",
    "options": [
      "1 13 2",
      "25",
      "1 21 2",
      "1 31 2"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 182,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 36,
    "kind": "Practice",
    "question": "Dhiraj purchased 150 kgofrice. Hesold 1 rd 3 of it at 10% loss. At what per cent of profit must he sell the remaining rice sothat he can make 10% profit on the whole ?",
    "options": [
      "20%",
      "15%",
      "10%",
      "None of these"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 183,
    "topic": "Time and Work",
    "source": "Practice Set 5",
    "number": 37,
    "kind": "Practice",
    "question": "The average monthly salary of employees, consisting of officers and workers, of an organisation is ` 3000. The average salary of an officer is`10,000 while that of a worker is `2000 per month. If there are total 400 employees in the organisation, find the number of officers.",
    "options": [
      "60",
      "50",
      "80",
      "40"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 184,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 38,
    "kind": "Practice",
    "question": "A man gains 10% by selling a certain article for a certain price. If he sells it at double the price, then the profit made is:",
    "options": [
      "120%",
      "60%",
      "100%",
      "80%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 185,
    "topic": "Mensuration",
    "source": "Practice Set 5",
    "number": 39,
    "kind": "Practice",
    "question": "A 4 cm cube is cut into 1 cm cubes. Find the percentage decrease in surface area.",
    "options": [
      "200%",
      "94%",
      "400%",
      "300%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 186,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 5",
    "number": 40,
    "kind": "Practice",
    "question": "In what time will`500 give`50 as interest at the rate of 5% per annum on simple interest ?",
    "options": [
      "2 years",
      "3 years",
      "4 years",
      "5 years"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 187,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 41,
    "kind": "Practice",
    "question": "What is the missing figure in the expression given below? 1 7 9 7 9 7 9 7 * 7 16 7 16 = ´ + ´ - ´",
    "options": [
      "1",
      "7",
      "4.57",
      "32"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 188,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 5",
    "number": 42,
    "kind": "Practice",
    "question": "If the ratio of boys to girls in a classis Bandtheratioofgirls to boys is G, then 3 (B+G) is:",
    "options": [
      "equal to 3",
      "less than 3",
      "morethan 3",
      "less than 3 1"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 189,
    "topic": "Mixture and Alligation",
    "source": "Practice Set 5",
    "number": 43,
    "kind": "Practice",
    "question": "In a mixture of 45 litres, the ratio of milk and water is 4 :1. How much water must be added to make the mixture ratio 3:2?",
    "options": [
      "72litres",
      "24litres",
      "15litres",
      "1.5litres"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 190,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 5",
    "number": 44,
    "kind": "Practice",
    "question": "Two men starting from the same place walk at the rate of 5 km/h and 5.5 km/h respectively. What time will they take to be 8.5 km apart, if they walk in the same direction?",
    "options": [
      "16h",
      "8h30min",
      "4h/5min",
      "17h"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 332,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 45,
    "kind": "Practice",
    "question": "If the cost of 12 pencils is equal to the selling price of 10 pencils, the profit percent in the transaction is :",
    "options": [
      "1 16 % 3",
      "% 2 1 22",
      "20%",
      "25%"
    ],
    "subject": "Numerical Ability",
    "sourcePage": 3
  },
  {
    "id": 11417,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 46,
    "kind": "Practice",
    "question": "ant Fly bee hamster squirrel ?",
    "options": [
      "Spider",
      "mouse",
      "rodent",
      "cat"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11418,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 47,
    "kind": "Practice",
    "question": "Tadpole Frog Amphibian Lamb Sheep ?",
    "options": [
      "Animal",
      "Wool",
      "Farm",
      "mammal"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11419,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 48,
    "kind": "Practice",
    "question": "Snow Mountain Ski Warmth Lake ?",
    "options": [
      "Sand",
      "Swim",
      "Sunburn",
      "Vacation"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11420,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 49,
    "kind": "Practice",
    "question": "Walk Skip Run Toss Pitch ?",
    "options": [
      "Swerve",
      "Hurl",
      "Jump",
      "Dance"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11421,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 50,
    "kind": "Practice",
    "question": "Rule Command Dictate Doze Sleep ?",
    "options": [
      "Snore",
      "Govern",
      "Awaken",
      "Hibernate"
    ],
    "subject": "Other subject",
    "sourcePage": 3
  },
  {
    "id": 11422,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 51,
    "kind": "Practice",
    "question": "Which word does NOT belong with the others?",
    "options": [
      "book",
      "index",
      "glossary",
      "chapter"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11423,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 52,
    "kind": "Practice",
    "question": "Three of the words will be in the same classification, the remaining one will not be. Your answer will be the one word that does NOT belong in the same classifi- cation as the others.",
    "options": [
      "unimportant",
      "trivial",
      "insignificant",
      "familiar"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11424,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 53,
    "kind": "Practice",
    "question": "Three of the words will be in the same classification, the remaining one will not be. Your answer will be the one word that does NOT belong in the same classifi- cation as the others.",
    "options": [
      "biology",
      "chemistry",
      "theology",
      "zoology"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11425,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 54,
    "kind": "Practice",
    "question": "Yesterday I saw an ice cube which had alreadymelted due to heat of a nearbyfurnace.",
    "options": [
      "Always",
      "Never",
      "Often",
      "Sometimes"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11426,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 55,
    "kind": "Practice",
    "question": "What is always in worry?",
    "options": [
      "Difficulty",
      "Unrest",
      "Non-cooperation",
      "Poignancy"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11427,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 56,
    "kind": "Practice",
    "question": "Which one of the following is always found in 'Remedyof fault'?",
    "options": [
      "Punishment",
      "Remedy",
      "Fault",
      "Scolding"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11428,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 57,
    "kind": "Practice",
    "question": "A mirror always",
    "options": [
      "Retracts",
      "Distorts",
      "Refracts",
      "Reflects"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11429,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 58,
    "kind": "Practice",
    "question": "Danger always involves",
    "options": [
      "Enemy",
      "Attack",
      "Fear",
      "Help"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11430,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 59,
    "kind": "Practice",
    "question": "Statement: \"If you trouble me, Iwillslapyou.\"-A mother warns her child. Assumptions: I. With the warning, the child maystop troubling her. II. All children are basically naughty.",
    "options": [
      "OnlyassumptionI isimplicit",
      "OnlyassumptionIIisimplicit",
      "EitherIorIIisimplicit",
      "NeitherInor IIisimplicit"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11431,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 60,
    "kind": "Practice",
    "question": "Statement: The State government has decided to appoint four thousand primary school teachers during the next fi- nancialyear. Assumptions: I. There are enough schools in the state to accommo- date four thousand additional primary school teach- ers. II. The eligible candidates may not be interested to apply as the government may not finally appoint such a large number of primary schoolteachers.",
    "options": [
      "OnlyassumptionI isimplicit",
      "OnlyassumptionIIisimplicit",
      "EitherIorIIisimplicit",
      "NeitherInor IIisimplicit"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11432,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 61,
    "kind": "Practice",
    "question": "Question Figure : Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11433,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 62,
    "kind": "Practice",
    "question": "Question Figure : Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11434,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 63,
    "kind": "Practice",
    "question": "Question Figure : Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11435,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 64,
    "kind": "Practice",
    "question": "Questionfigure Answer Figure (a) (b) (c) (d) Practice Set - 5 65. Question Figure : ? Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 4
  },
  {
    "id": 11436,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 65,
    "kind": "Practice",
    "question": "Question Figure : ? Answer Figures:",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11437,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 66,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11438,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 67,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11439,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 68,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11440,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 69,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11441,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 70,
    "kind": "Practice",
    "question": "(1) (2) (3) (4)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11442,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 71,
    "kind": "Practice",
    "question": "SL OP ON TN SP ? (a) TP (b) SN (c) TL (d) TN Practice Set - 5 72. AC TP GL GK AG ? (a) AG (b) TA (c) GA (d) TG 73. TK GR JS TR GS ? (a) GK (b) JK (c) RS (d) JR 74. CF TL CP EL EP ? (a) TF (b) LT (c) TL (d) EL 75. TK KC LP PK TP ?",
    "options": [
      "PC",
      "PK",
      "TP",
      "LT"
    ],
    "subject": "Other subject",
    "sourcePage": 5
  },
  {
    "id": 11443,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 72,
    "kind": "Practice",
    "question": "AC TP GL GK AG ?",
    "options": [
      "AG",
      "TA",
      "GA",
      "TG"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11444,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 73,
    "kind": "Practice",
    "question": "TK GR JS TR GS ?",
    "options": [
      "GK",
      "JK",
      "RS",
      "JR"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11445,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 74,
    "kind": "Practice",
    "question": "CF TL CP EL EP ?",
    "options": [
      "TF",
      "LT",
      "TL",
      "EL"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11446,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 75,
    "kind": "Practice",
    "question": "TK KC LP PK TP ?",
    "options": [
      "PC",
      "PK",
      "TP",
      "LT"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11447,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 76,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11448,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 77,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11449,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 78,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11450,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 79,
    "kind": "Practice",
    "question": "(X)",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11451,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 80,
    "kind": "Practice",
    "question": "Select a suitable figure from the four alternatives that would complete the figure matrix Questionfigure : ? Answer figures : (A) (B) (C) (D)",
    "options": [
      "A",
      "B",
      "C",
      "D SECTION-D :"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11452,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 81,
    "kind": "Practice",
    "question": "Hiuen Tsangvisitedthe Pallavakingdomduringthereignof?",
    "options": [
      "NarasimhavarmanI",
      "MahendravarmanI",
      "ParamesvarvarmanII",
      "NandivarmanII"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11453,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 82,
    "kind": "Practice",
    "question": "The first sermon of Buddhamadeat Saranath is called",
    "options": [
      "DharmachakraParivartan",
      "DharmaSansthapan",
      "DharmaSabha",
      "MahaParinirvan"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11454,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 83,
    "kind": "Practice",
    "question": "When Alexander invaded india, who were the rulers of Magadha ?",
    "options": [
      "Haryankas",
      "Shishunagas",
      "Nandas",
      "Maurya"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11455,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 84,
    "kind": "Practice",
    "question": "Bhakta Tukaram was a contemporary of which Mughal emperor?",
    "options": [
      "Babar",
      "Akbar",
      "Jahangir",
      "Aurangzeb"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11456,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 85,
    "kind": "Practice",
    "question": "Who founded the Fort William College at Calcutta?",
    "options": [
      "LordCornwallis",
      "LordEllenborough",
      "LordMacaulay",
      "LordWellesley"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11457,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 86,
    "kind": "Practice",
    "question": "Who abolished the Dual Government of Bengal?",
    "options": [
      "Cornwallis",
      "RobertClive",
      "Warren Hastings",
      "John Macfersson"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11458,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 87,
    "kind": "Practice",
    "question": "In 1930, Mahatma Gandhi started Civil Disobedience Movementfrom:",
    "options": [
      "Sevagram",
      "Dandi",
      "Sabarmati",
      "Wardha"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11459,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 88,
    "kind": "Practice",
    "question": "Which comet appears every 76 years?",
    "options": [
      "Halley’s",
      "Holme’s",
      "Donati’s",
      "AlphaCentauri"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11460,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 89,
    "kind": "Practice",
    "question": "The waterfall‘Victoria’is associated with the river",
    "options": [
      "Amazon",
      "Missouri",
      "St.Lawrence",
      "Zambezi"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11461,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 90,
    "kind": "Practice",
    "question": "Which one of the following rights has been described by Dr. Ambedkar as'The heart and soul of the constitution'?",
    "options": [
      "RightsofEquality",
      "Righttofreedom",
      "Right to property",
      "Right toConstitutional Remedies"
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11462,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 91,
    "kind": "Practice",
    "question": "The electric charge is stored in a device called (a) Inductor (b) Capacitor (c) Resister (d) Transformer Practice Set - 5 92. The folk dance‘Chhau’ belongs to (a) Odisha (b) Uttarakhand (c) Jharkhand (d) Assam 93. Which country is the winner of Davis Cup-2019? (a) Serbia (b) USA (c) Spain (d) Russia 94. Who among the following players has received the Arjuna Award in 2019? (a) A jay Thakur (b) Mary Kom (c) M S Dhoni (d) Sardar Singh 95. Dr. APJ Abdul Kalam was formally conferred the title of Honorary Professor by which of the following university? (a) Shanghai University (b) University of Hong Kong (c) Peking University (d) Tsinghua University 96. Richard Flanaganrecentlywon Man Booker Prizeforwhich of the following book? (a) The Narrow Road to the Deep North (b) The Sound of One Hand Clapping (c) Death of a River Guide (d) The Unknown Terrorist 97. Patrick Madianohasbeenawardedwith Nobel Prizeinwhich of the following category? (a) Medicine (b) Economics (c) Physics (d) Literature 98. Fertilizationoccursnormallyinthe (a) Cervix (b) Vagina (c) Fallopian tube (d) Uterus 99. Which one of the following correctly describes AGNI ? (a) A fighter plane (b) A versatile tank (c) Along-range missile (d) Along-range gun 100. According to a resolution adopted by the United Nations General Assembly, ‘International Dayof Peace’is observed every year on",
    "options": [
      "September1",
      "September14",
      "September21",
      "None of these ANSWERS &SOLUTIONS 1. (c) A cocoon 2. (d) Onedayhesawa small opening appear 3. (b) The man took a pair of scissors and snipped off the remainingbit ofthecocoon. 4. (c) Thebutterflyemerged easily 5. (a) It was nature's way of forcing fluid from the body of the butterflyinto its wings 6. (b) 7. (b) 8. (d) 9. (b) 10. (a) 11. (c) 12. (b) When yousay'either nowor never', it meansthat you must dosomething immediatelybecauseyou will not get another opportunity. Other optionsare simplyout ofcontext. 13. (a) When two pairs of words are connected with 'yet', they should usually be in contrast; despite anything to the contrary (usuallyfollowing a concession); e.g. He was a stern yet fair master. Other options are just notrelevant. 14. (a) In gap 11 the interjection 'phew!' rightly fits as it is used to express relief, fatigue, surprise, or disgust which is also the case here. Other options are out of context. 15. (a) Here 'werehiding' isthe right form oftheverb. Other options do not fit in here. 16. (b) 17. (b) 18. (c) 19. (b) 20. (b) 21. (c) Asan adjective, animate simplymeans “havinglife”. Forexample:Plantsandanimalsareanimateobjects.If you animate something, you make it lively or more cheerful. Thus you put energyinto it. In other words, you energise it. 22. (a) If someone is niggardly, he shows lack of generosity. Thus generous (b) would be its antonym. But we are looking for a synonym. None of the words is a fit synonym. In such cases we go for the word closest in meaning. Both penurious (very poor) and niggardly implya lack ofmoney, though in different senses. 23. (a) One who is indigent is very poor. The opposite of poor is rich. 24. (d) Audacityisaudaciousbehaviour.Ifyouareaudacious, you take risksin order to achievesomething.Soit isa kind of bravery. Now, the opposite of bravery is cowardice. 25. (a) An elevation is a ‘piece of ground that is higher (elevated) than the area around it. A depression in a surfaceisan areawhich islower (depressed)than the parts surrounding it. 26. (d) 1 3 – 6 4 x y = Þ 1 3 6 4 x y = + 6 1 1 2 3 4.3 12 x x y y = + Þ = + Multiplying equation by 4 on both sides 1 1 4 8 4 – 8 3 3 x x y y = + Þ = 27. (c) Shortcutmethod: Net profit= Profit– Discount – Profit Discount 100 ´ 25 25×Discount 25–Discount– 2 100 ="
    ],
    "subject": "Other subject",
    "sourcePage": 6
  },
  {
    "id": 11463,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 92,
    "kind": "Practice",
    "question": "The folk dance‘Chhau’ belongs to",
    "options": [
      "Odisha",
      "Uttarakhand",
      "Jharkhand",
      "Assam"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11464,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 93,
    "kind": "Practice",
    "question": "Which country is the winner of Davis Cup-2019?",
    "options": [
      "Serbia",
      "USA",
      "Spain",
      "Russia"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11465,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 94,
    "kind": "Practice",
    "question": "Who among the following players has received the Arjuna Award in 2019?",
    "options": [
      "AjayThakur",
      "MaryKom",
      "M SDhoni",
      "SardarSingh"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11466,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 95,
    "kind": "Practice",
    "question": "Dr. APJ Abdul Kalam was formally conferred the title of Honorary Professor by which of the following university?",
    "options": [
      "ShanghaiUniversity",
      "University of Hong Kong",
      "PekingUniversity",
      "Tsinghua University"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11467,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 96,
    "kind": "Practice",
    "question": "Richard Flanaganrecentlywon Man Booker Prizeforwhich of the following book?",
    "options": [
      "TheNarrowRoad totheDeep North",
      "The Sound of OneHand Clapping",
      "Death ofaRiver Guide",
      "TheUnknown Terrorist"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11468,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 97,
    "kind": "Practice",
    "question": "Patrick Madianohasbeenawardedwith Nobel Prizeinwhich of the following category?",
    "options": [
      "Medicine",
      "Economics",
      "Physics",
      "Literature"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11469,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 98,
    "kind": "Practice",
    "question": "Fertilizationoccursnormallyinthe",
    "options": [
      "Cervix",
      "Vagina",
      "Fallopian tube",
      "Uterus"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11470,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 99,
    "kind": "Practice",
    "question": "Which one of the following correctly describes AGNI ?",
    "options": [
      "Afighter plane",
      "Aversatiletank",
      "Along-rangemissile",
      "Along-range gun"
    ],
    "subject": "Other subject",
    "sourcePage": 7
  },
  {
    "id": 11471,
    "topic": "Other sections",
    "source": "Practice Set 5",
    "number": 100,
    "kind": "Practice",
    "question": "According to a resolution adopted by the United Nations General Assembly, ‘International Dayof Peace’is observed every year on",
    "options": [
      "September1",
      "September14",
      "September21",
      "None of these ANSWERS &SOLUTIONS 1. (c) A cocoon 2. (d) Onedayhesawa small opening appear 3. (b) The man took a pair of scissors and snipped off the remainingbit ofthecocoon. 4. (c) Thebutterflyemerged easily 5. (a) It was nature's way of forcing fluid from the body of the butterflyinto its wings 6. (b) 7. (b) 8. (d) 9. (b) 10. (a) 11. (c) 12. (b) When yousay'either nowor never', it meansthat you must dosomething immediatelybecauseyou will not get another opportunity. Other optionsare simplyout ofcontext. 13. (a) When two pairs of words are connected with 'yet', they should usually be in contrast; despite anything to the contrary (usuallyfollowing a concession); e.g. He was a stern yet fair master. Other options are just notrelevant. 14. (a) In gap 11 the interjection 'phew!' rightly fits as it is used to express relief, fatigue, surprise, or disgust which is also the case here. Other options are out of context. 15. (a) Here 'werehiding' isthe right form oftheverb. Other options do not fit in here. 16. (b) 17. (b) 18. (c) 19. (b) 20. (b) 21. (c) Asan adjective, animate simplymeans “havinglife”. Forexample:Plantsandanimalsareanimateobjects.If you animate something, you make it lively or more cheerful. Thus you put energyinto it. In other words, you energise it. 22. (a) If someone is niggardly, he shows lack of generosity. Thus generous (b) would be its antonym. But we are looking for a synonym. None of the words is a fit synonym. In such cases we go for the word closest in meaning. Both penurious (very poor) and niggardly implya lack ofmoney, though in different senses. 23. (a) One who is indigent is very poor. The opposite of poor is rich. 24. (d) Audacityisaudaciousbehaviour.Ifyouareaudacious, you take risksin order to achievesomething.Soit isa kind of bravery. Now, the opposite of bravery is cowardice. 25. (a) An elevation is a ‘piece of ground that is higher (elevated) than the area around it. A depression in a surfaceisan areawhich islower (depressed)than the parts surrounding it. 26. (d) 1 3 – 6 4 x y = Þ 1 3 6 4 x y = + 6 1 1 2 3 4.3 12 x x y y = + Þ = + Multiplying equation by 4 on both sides 1 1 4 8 4 – 8 3 3 x x y y = + Þ = 27. (c) Shortcutmethod: Net profit= Profit– Discount – Profit Discount 100 ´ 25 25×Discount 25–Discount– 2 100 ="
    ],
    "subject": "Other subject",
    "sourcePage": 7
  }
];

export const AFCAT_QUESTIONS: AfcatQuestion[] = [
  ...questionSet1,
  ...questionSet2,
  ...questionSet3,
  ...questionSet4,
  ...questionSet5,
  ...questionSet6,
  ...questionSet7,
  ...questionSet8,
  ...questionSet9,
  ...questionSet10,
  ...questionSet11,
  ...questionSet12,
  ...questionSet13,
  ...questionSet14,
  ...questionSet15,
  ...questionSet16,
  ...questionSet17,
  ...questionSet18
];
