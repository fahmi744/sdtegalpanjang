import { db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export const defaultQuestionBank = [
  {
    id: 1,
    question: "Berapakah hasil dari 7 x 8?",
    options: ["54", "56", "64", "62"],
    answerIndex: 1
  },
  {
    id: 2,
    question: "Ibukota negara Indonesia adalah...",
    options: ["Jakarta", "Surabaya", "Bandung", "Medan"],
    answerIndex: 0
  },
  {
    id: 3,
    question: "Planet terdekat dengan Matahari adalah...",
    options: ["Venus", "Bumi", "Merkurius", "Mars"],
    answerIndex: 2
  },
  {
    id: 4,
    question: "Binatang yang bernapas dengan insang adalah...",
    options: ["Paus", "Ikan", "Katak", "Buaya"],
    answerIndex: 1
  },
  {
    id: 5,
    question: "Berapa 100 dibagi 4?",
    options: ["20", "25", "30", "50"],
    answerIndex: 1
  },
  {
    id: 6,
    question: "Siapakah penemu bola lampu pijar?",
    options: ["Albert Einstein", "Thomas Alva Edison", "Isaac Newton", "Alexander Graham Bell"],
    answerIndex: 1
  },
  {
    id: 7,
    question: "Warna bendera negara Indonesia adalah...",
    options: ["Merah Putih Biru", "Merah Putih", "Putih Merah", "Merah Hitam"],
    answerIndex: 1
  },
  {
    id: 8,
    question: "Sila pertama Pancasila dilambangkan dengan...",
    options: ["Padi dan Kapas", "Pohon Beringin", "Bintang", "Rantai"],
    answerIndex: 2
  },
  {
    id: 9,
    question: "Benda langit yang mengelilingi bumi adalah...",
    options: ["Matahari", "Bintang", "Bulan", "Komet"],
    answerIndex: 2
  },
  {
    id: 10,
    question: "Alat pernapasan pada manusia adalah...",
    options: ["Insang", "Paru-paru", "Trakea", "Kulit"],
    answerIndex: 1
  },
  {
    id: 11,
    question: "Berapa hasil dari 12 + 15?",
    options: ["27", "26", "28", "25"],
    answerIndex: 0
  },
  {
    id: 12,
    question: "Siapa penulis novel 'Laskar Pelangi'?",
    options: ["Andrea Hirata", "Pramoedya Ananta Toer", "Tere Liye", "Dewi Lestari"],
    answerIndex: 0
  },
  {
    id: 13,
    question: "Hewan mamalia yang dapat terbang adalah...",
    options: ["Burung", "Kelelawar", "Kelinci", "Sapi"],
    answerIndex: 1
  },
  {
    id: 14,
    question: "Ibukota Jepang adalah...",
    options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
    answerIndex: 2
  },
  {
    id: 15,
    question: "Air mendidih pada suhu sekitar... (derajat Celsius)",
    options: ["50°C", "75°C", "100°C", "120°C"],
    answerIndex: 2
  },
  {
    id: 16,
    question: "Simbol kimia untuk air adalah...",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answerIndex: 1
  },
  {
    id: 17,
    question: "Berapa sisi pada segitiga?",
    options: ["3", "4", "5", "6"],
    answerIndex: 0
  },
  {
    id: 18,
    question: "Siapakah presiden pertama Republik Indonesia?",
    options: ["Soekarno", "Soeharto", "Habibie", "Sukarno"],
    answerIndex: 0
  },
  {
    id: 19,
    question: "Apa warna campuran merah dan biru?",
    options: ["Hijau", "Ungu", "Kuning", "Oranye"],
    answerIndex: 1
  },
  {
    id: 20,
    question: "Berapakah hasil 9 x 9?",
    options: ["72", "81", "91", "99"],
    answerIndex: 1
  }
];

const COLLECTION_NAME = 'games';
const DOC_NAME = 'duel_questions';

export const getQuestions = async () => {
  try {
    const docRef = doc(db, COLLECTION_NAME, DOC_NAME);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data().questionBank || defaultQuestionBank;
    } else {
      // Document doesn't exist yet, return default
      return defaultQuestionBank;
    }
  } catch (error) {
    console.error("Failed to fetch questions from Firebase", error);
    return defaultQuestionBank; // Fallback
  }
};

export const saveQuestions = async (questions) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, DOC_NAME);
    await setDoc(docRef, { questionBank: questions });
    return true;
  } catch (error) {
    console.error("Failed to save questions to Firebase", error);
    throw error;
  }
};

// getRandomQuestion is removed because it must be handled by the component using the pre-fetched state array.
