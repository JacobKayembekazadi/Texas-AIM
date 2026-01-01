
import { Book } from './types';

export const MOCK_BOOKS: Book[] = [
  { 
    id: 1, 
    title: "Algebra 1: Texas Edition", 
    author: "McGraw Hill", 
    format: "DAISY 3", 
    type: "Audio + Text", 
    subject: "Math",
    description: "Comprehensive coverage of Texas Essential Knowledge and Skills (TEKS) for Algebra 1.",
    coverImage: "https://picsum.photos/seed/math/400/600"
  },
  { 
    id: 2, 
    title: "Biology: The Living Systems", 
    author: "Pearson", 
    format: "EPUB 3", 
    type: "Digital Text", 
    subject: "Science",
    description: "Exploring the complexities of life from molecular biology to global ecosystems.",
    coverImage: "https://picsum.photos/seed/biology/400/600"
  },
  { 
    id: 3, 
    title: "Texas History: The Lone Star State", 
    author: "Richardson", 
    format: "DAISY 3", 
    type: "Audio", 
    subject: "History",
    description: "The definitive history of Texas, from its early indigenous roots to the modern era.",
    coverImage: "https://picsum.photos/seed/history/400/600"
  },
  { 
    id: 4, 
    title: "To Kill a Mockingbird", 
    author: "Harper Lee", 
    format: "Braille Ready (BRF)", 
    type: "Tactile", 
    subject: "ELA",
    description: "A classic of modern American literature, exploring themes of racial injustice and the loss of innocence.",
    coverImage: "https://picsum.photos/seed/mockingbird/400/600"
  },
  { 
    id: 5, 
    title: "Chemistry Matters", 
    author: "Houghton Mifflin", 
    format: "EPUB 3", 
    type: "Digital Text", 
    subject: "Science",
    description: "Fundamental principles of chemistry with a focus on real-world applications.",
    coverImage: "https://picsum.photos/seed/chem/400/600"
  },
];

export const VALID_USERS = [
  "reviewer01@tea-eval.gov", "reviewer02@tea-eval.gov", "reviewer03@tea-eval.gov", 
  "reviewer04@tea-eval.gov", "reviewer05@tea-eval.gov", "reviewer06@tea-eval.gov"
];

export const APP_VERSION = "v2.5.0-AI-Enhanced";
