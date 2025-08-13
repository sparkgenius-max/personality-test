import type { PersonalityQuestion, PersonalityType, PersonalityScores } from '@/types/personality';
import type { Language } from '@/lib/translations';

export const personalityQuestionsTranslated: Record<Language, PersonalityQuestion[]> = {
  en: [
    // Openness to Experience
    { id: 1, text: "I enjoy trying new and different activities", dimension: "openness" },
    { id: 2, text: "I have a vivid imagination", dimension: "openness" },
    { id: 3, text: "I prefer conventional approaches to new ideas", dimension: "openness", reversed: true },
    
    // Conscientiousness  
    { id: 4, text: "I am always prepared and organized", dimension: "conscientiousness" },
    { id: 5, text: "I pay attention to details", dimension: "conscientiousness" },
    { id: 6, text: "I often leave tasks unfinished", dimension: "conscientiousness", reversed: true },
    
    // Extraversion
    { id: 7, text: "I feel comfortable around people", dimension: "extraversion" },
    { id: 8, text: "I am the life of the party", dimension: "extraversion" },
    { id: 9, text: "I prefer to work alone rather than in groups", dimension: "extraversion", reversed: true },
    
    // Agreeableness
    { id: 10, text: "I am interested in other people's feelings", dimension: "agreeableness" },
    { id: 11, text: "I take time to help others", dimension: "agreeableness" },
    { id: 12, text: "I tend to be critical of others", dimension: "agreeableness", reversed: true },
    
    // Neuroticism
    { id: 13, text: "I get stressed easily", dimension: "neuroticism" },
    { id: 14, text: "I worry about many things", dimension: "neuroticism" },
    { id: 15, text: "I remain calm under pressure", dimension: "neuroticism", reversed: true }
  ],
  id: [
    // Keterbukaan terhadap Pengalaman
    { id: 1, text: "Saya senang mencoba aktivitas baru dan berbeda", dimension: "openness" },
    { id: 2, text: "Saya memiliki imajinasi yang hidup", dimension: "openness" },
    { id: 3, text: "Saya lebih suka pendekatan konvensional daripada ide-ide baru", dimension: "openness", reversed: true },
    
    // Kesadaran
    { id: 4, text: "Saya selalu siap dan terorganisir", dimension: "conscientiousness" },
    { id: 5, text: "Saya memperhatikan detail", dimension: "conscientiousness" },
    { id: 6, text: "Saya sering meninggalkan tugas setengah jadi", dimension: "conscientiousness", reversed: true },
    
    // Ekstraversi
    { id: 7, text: "Saya merasa nyaman di sekitar orang lain", dimension: "extraversion" },
    { id: 8, text: "Saya adalah jiwa pesta", dimension: "extraversion" },
    { id: 9, text: "Saya lebih suka bekerja sendiri daripada dalam kelompok", dimension: "extraversion", reversed: true },
    
    // Keramahan
    { id: 10, text: "Saya tertarik dengan perasaan orang lain", dimension: "agreeableness" },
    { id: 11, text: "Saya meluangkan waktu untuk membantu orang lain", dimension: "agreeableness" },
    { id: 12, text: "Saya cenderung kritis terhadap orang lain", dimension: "agreeableness", reversed: true },
    
    // Neurotisisme
    { id: 13, text: "Saya mudah stres", dimension: "neuroticism" },
    { id: 14, text: "Saya khawatir tentang banyak hal", dimension: "neuroticism" },
    { id: 15, text: "Saya tetap tenang di bawah tekanan", dimension: "neuroticism", reversed: true }
  ]
};

export const personalityTypesTranslated: Record<Language, PersonalityType[]> = {
  en: [
    {
      name: "The Visionary",
      description: "You are highly creative and open to new experiences, with strong organizational skills. You excel at seeing the big picture while maintaining attention to detail. Your combination of imagination and conscientiousness makes you an excellent innovator and leader.",
      recommendations: [
        "Pursue creative projects that challenge conventional thinking",
        "Seek leadership roles where you can implement innovative solutions", 
        "Balance your visionary ideas with practical planning and execution"
      ],
      criteria: (scores: PersonalityScores) => scores.openness >= 4 && scores.conscientiousness >= 4
    },
    {
      name: "The Harmonizer", 
      description: "You have a natural ability to understand and connect with others, creating positive environments wherever you go. Your emotional stability and agreeable nature make you an excellent team player and mediator in conflicts.",
      recommendations: [
        "Consider roles in counseling, human resources, or team leadership",
        "Use your empathy to build strong professional and personal relationships",
        "Practice setting healthy boundaries while maintaining your supportive nature"
      ],
      criteria: (scores: PersonalityScores) => scores.agreeableness >= 4 && scores.neuroticism <= 2
    },
    {
      name: "The Energizer",
      description: "You thrive in social situations and have a natural ability to motivate and inspire others. Your outgoing personality combined with emotional resilience makes you a powerful force for positive change in any environment.",
      recommendations: [
        "Pursue careers in sales, marketing, or public speaking",
        "Take on roles that involve team motivation and inspiration",
        "Use your energy to build networks and create opportunities for others"
      ],
      criteria: (scores: PersonalityScores) => scores.extraversion >= 4 && scores.neuroticism <= 2
    },
    {
      name: "The Analyst",
      description: "You have a systematic approach to life with strong analytical abilities. Your combination of organization and openness to new ideas makes you excellent at problem-solving and strategic thinking.",
      recommendations: [
        "Excel in research, data analysis, or strategic planning roles",
        "Develop expertise in areas that require both creativity and precision",
        "Use your analytical skills to mentor others in logical decision-making"
      ],
      criteria: (scores: PersonalityScores) => scores.conscientiousness >= 4 && scores.openness >= 3
    },
    {
      name: "The Steady Achiever",
      description: "You are reliable, organized, and emotionally stable. Your consistent approach to tasks and ability to remain calm under pressure makes you a valuable team member and trusted colleague.",
      recommendations: [
        "Take on project management or operations roles where reliability is key",
        "Develop leadership skills to guide teams through challenging periods",
        "Use your stability to mentor others who may struggle with organization"
      ],
      criteria: (scores: PersonalityScores) => scores.conscientiousness >= 4 && scores.neuroticism <= 2
    },
    {
      name: "The Explorer",
      description: "You have a deep curiosity about the world and enjoy discovering new experiences. Your openness to ideas and social nature makes you excellent at connecting diverse concepts and people.",
      recommendations: [
        "Pursue careers that involve travel, research, or cultural exchange",
        "Engage in continuous learning and skill development",
        "Use your curiosity to bridge different communities and ideas"
      ],
      criteria: (scores: PersonalityScores) => scores.openness >= 4 && scores.extraversion >= 3
    }
  ],
  id: [
    {
      name: "Si Visioner",
      description: "Anda sangat kreatif dan terbuka terhadap pengalaman baru, dengan keterampilan organisasi yang kuat. Anda unggul dalam melihat gambaran besar sambil mempertahankan perhatian pada detail. Kombinasi imajinasi dan kesadaran Anda menjadikan Anda seorang inovator dan pemimpin yang luar biasa.",
      recommendations: [
        "Kejar proyek kreatif yang menantang pemikiran konvensional",
        "Carilah peran kepemimpinan di mana Anda dapat mengimplementasikan solusi inovatif", 
        "Seimbangkan ide-ide visioner Anda dengan perencanaan dan eksekusi yang praktis"
      ],
      criteria: (scores: PersonalityScores) => scores.openness >= 4 && scores.conscientiousness >= 4
    },
    {
      name: "Si Penyelaras", 
      description: "Anda memiliki kemampuan alami untuk memahami dan terhubung dengan orang lain, menciptakan lingkungan positif di mana pun Anda berada. Stabilitas emosional dan sifat ramah Anda menjadikan Anda seorang rekan tim yang luar biasa dan mediator dalam konflik.",
      recommendations: [
        "Pertimbangkan peran dalam konseling, sumber daya manusia, atau kepemimpinan tim",
        "Gunakan empati Anda untuk membangun hubungan profesional dan pribadi yang kuat",
        "Berlatih menetapkan batasan yang sehat sambil mempertahankan sifat suportif Anda"
      ],
      criteria: (scores: PersonalityScores) => scores.agreeableness >= 4 && scores.neuroticism <= 2
    },
    {
      name: "Si Pemberi Energi",
      description: "Anda berkembang dalam situasi sosial dan memiliki kemampuan alami untuk memotivasi dan menginspirasi orang lain. Kepribadian yang ramah dikombinasikan dengan ketahanan emosional menjadikan Anda kekuatan yang dahsyat untuk perubahan positif di lingkungan mana pun.",
      recommendations: [
        "Kejar karier di bidang penjualan, pemasaran, atau berbicara di depan umum",
        "Ambil peran yang melibatkan motivasi dan inspirasi tim",
        "Gunakan energi Anda untuk membangun jaringan dan menciptakan peluang bagi orang lain"
      ],
      criteria: (scores: PersonalityScores) => scores.extraversion >= 4 && scores.neuroticism <= 2
    },
    {
      name: "Si Analis",
      description: "Anda memiliki pendekatan sistematis terhadap kehidupan dengan kemampuan analitis yang kuat. Kombinasi organisasi dan keterbukaan terhadap ide-ide baru membuat Anda sangat baik dalam pemecahan masalah dan pemikiran strategis.",
      recommendations: [
        "Unggul dalam peran penelitian, analisis data, atau perencanaan strategis",
        "Kembangkan keahlian di bidang yang memerlukan kreativitas dan presisi",
        "Gunakan keterampilan analitis Anda untuk membimbing orang lain dalam pengambilan keputusan yang logis"
      ],
      criteria: (scores: PersonalityScores) => scores.conscientiousness >= 4 && scores.openness >= 3
    },
    {
      name: "Si Pencapai Stabil",
      description: "Anda dapat diandalkan, terorganisir, dan stabil secara emosional. Pendekatan konsisten Anda terhadap tugas dan kemampuan untuk tetap tenang di bawah tekanan menjadikan Anda anggota tim yang berharga dan kolega yang terpercaya.",
      recommendations: [
        "Ambil peran manajemen proyek atau operasi di mana keandalan adalah kunci",
        "Kembangkan keterampilan kepemimpinan untuk memandu tim melalui periode yang menantang",
        "Gunakan stabilitas Anda untuk membimbing orang lain yang mungkin kesulitan dengan organisasi"
      ],
      criteria: (scores: PersonalityScores) => scores.conscientiousness >= 4 && scores.neuroticism <= 2
    },
    {
      name: "Si Penjelajah",
      description: "Anda memiliki rasa ingin tahu yang mendalam tentang dunia dan senang menemukan pengalaman baru. Keterbukaan Anda terhadap ide dan sifat sosial membuat Anda sangat baik dalam menghubungkan konsep dan orang yang beragam.",
      recommendations: [
        "Kejar karier yang melibatkan perjalanan, penelitian, atau pertukaran budaya",
        "Terlibat dalam pembelajaran berkelanjutan dan pengembangan keterampilan",
        "Gunakan rasa ingin tahu Anda untuk menjembatani komunitas dan ide-ide yang berbeda"
      ],
      criteria: (scores: PersonalityScores) => scores.openness >= 4 && scores.extraversion >= 3
    }
  ]
};

// Default type untuk kasus di mana tidak ada kriteria spesifik yang cocok
export const defaultPersonalityTypeTranslated: Record<Language, PersonalityType> = {
  en: {
    name: "The Balanced Individual",
    description: "You demonstrate a well-rounded personality with balanced traits across different dimensions. This gives you the flexibility to adapt to various situations and work well with diverse groups of people.",
    recommendations: [
      "Leverage your adaptability to excel in diverse work environments",
      "Focus on developing your strongest traits while maintaining balance",
      "Use your balanced perspective to facilitate communication between different personality types"
    ],
    criteria: () => true
  },
  id: {
    name: "Individu Seimbang",
    description: "Anda menunjukkan kepribadian yang seimbang dengan sifat-sifat yang seimbang di berbagai dimensi. Ini memberi Anda fleksibilitas untuk beradaptasi dengan berbagai situasi dan bekerja dengan baik dengan kelompok orang yang beragam.",
    recommendations: [
      "Manfaatkan kemampuan adaptasi Anda untuk unggul di lingkungan kerja yang beragam",
      "Fokus pada pengembangan sifat terkuat Anda sambil mempertahankan keseimbangan",
      "Gunakan perspektif seimbang Anda untuk memfasilitasi komunikasi antar tipe kepribadian yang berbeda"
    ],
    criteria: () => true
  }
};