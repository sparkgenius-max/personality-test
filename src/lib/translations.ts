export type Language = 'en' | 'id';

export interface Translations {
  // Home Page
  home: {
    title: string;
    subtitle: string;
    description: string;
    startTest: string;
    beginAssessment: string;
    features: {
      comprehensive: {
        title: string;
        description: string;
        details: string;
      };
      visual: {
        title: string;
        description: string;
        details: string;
      };
      growth: {
        title: string;
        description: string;
        details: string;
      };
    };
    discover: {
      title: string;
      items: string[];
    };
    cta: {
      title: string;
      description: string;
    };
    footer: string;
  };
  
  // Identity Page
  identity: {
    title: string;
    subtitle: string;
    form: {
      title: string;
      name: string;
      age: string;
      gender: string;
      genderOptions: {
        male: string;
        female: string;
        nonBinary: string;
        preferNotToSay: string;
      };
      placeholders: {
        name: string;
        age: string;
        gender: string;
      };
      privacy: {
        title: string;
        content: string;
      };
      submit: string;
      backToHome: string;
      requiredFields: string;
    };
    validation: {
      nameRequired: string;
      ageInvalid: string;
      genderRequired: string;
    };
  };

  // Quiz Page
  quiz: {
    title: string;
    progress: string;
    complete: string;
    question: string;
    of: string;
    navigation: {
      previous: string;
      next: string;
      seeResults: string;
    };
    pleaseSelect: string;
    instructions: {
      title: string;
      content: string;
    };
    scale: {
      stronglyDisagree: string;
      disagree: string;
      neutral: string;
      agree: string;
      stronglyAgree: string;
    };
  };

  // Result Page
  result: {
    title: string;
    analyzing: string;
    yourScores: string;
    about: string;
    keyInsights: string;
    recommendations: string;
    actions: {
      downloadPdf: string;
      retakeTest: string;
      backToHome: string;
    };
    footer: {
      important: string;
      disclaimer: string;
    };
    age: string;
    gender: string;
  };

  // Personality Types & Descriptions
  personality: {
    types: Record<string, {
      name: string;
      description: string;
      recommendations: string[];
    }>;
    dimensions: {
      openness: string;
      conscientiousness: string;
      extraversion: string;
      agreeableness: string;
      neuroticism: string;
    };
    insights: Record<string, string>;
  };

  // Common
  common: {
    loading: string;
    error: string;
    required: string;
  };
}

const translationsData: Record<Language, Translations> = {
  en: {
    home: {
      title: "Digital Personality",
      subtitle: "Report Maker",
      description: "Discover your unique personality profile with our comprehensive assessment based on the Big Five personality traits. Get personalized insights and actionable recommendations.",
      startTest: "Start Your Personality Test",
      beginAssessment: "Begin Assessment Now",
      features: {
        comprehensive: {
          title: "Comprehensive Analysis",
          description: "Get detailed insights across 5 key personality dimensions",
          details: "Our assessment evaluates Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism to provide a complete personality picture."
        },
        visual: {
          title: "Visual Reports",
          description: "Interactive charts and downloadable PDF reports",
          details: "View your results in beautiful radar charts and export comprehensive PDF reports for future reference."
        },
        growth: {
          title: "Personal Growth",
          description: "Actionable recommendations for development",
          details: "Receive personalized suggestions for career growth, relationships, and personal development based on your unique profile."
        }
      },
      discover: {
        title: "What You'll Discover",
        items: [
          "Your Primary Personality Type",
          "Detailed Trait Analysis",
          "Career Recommendations",
          "Relationship Insights",
          "Personal Growth Areas",
          "Downloadable Report"
        ]
      },
      cta: {
        title: "Ready to Learn About Yourself?",
        description: "Take our 15-question assessment and unlock insights into your personality in just 5 minutes."
      },
      footer: "Based on the scientifically validated Big Five personality model"
    },
    identity: {
      title: "Tell Us About Yourself",
      subtitle: "We'll personalize your personality report with this information",
      form: {
        title: "Personal Information",
        name: "Full Name",
        age: "Age",
        gender: "Gender",
        genderOptions: {
          male: "Male",
          female: "Female",
          nonBinary: "Non-binary",
          preferNotToSay: "Prefer not to say"
        },
        placeholders: {
          name: "Enter your full name",
          age: "Enter your age",
          gender: "Select your gender"
        },
        privacy: {
          title: "Privacy Notice",
          content: "Your personal information is stored locally on your device and is not shared with any third parties. This information is only used to personalize your personality report and is deleted when you clear your browser data."
        },
        submit: "Start Personality Test",
        backToHome: "Back to Home",
        requiredFields: "Required fields"
      },
      validation: {
        nameRequired: "Name is required",
        ageInvalid: "Please enter a valid age (13-120)",
        genderRequired: "Please select your gender"
      }
    },
    quiz: {
      title: "Personality Assessment",
      progress: "Progress",
      complete: "Complete",
      question: "Question",
      of: "of",
      navigation: {
        previous: "Previous",
        next: "Next",
        seeResults: "See Results"
      },
      pleaseSelect: "Please select an answer to continue",
      instructions: {
        title: "Instructions:",
        content: "Rate how much you agree with each statement on a scale from 1 (Strongly Disagree) to 5 (Strongly Agree). Be honest and choose the response that best reflects how you typically think, feel, or behave."
      },
      scale: {
        stronglyDisagree: "Strongly Disagree",
        disagree: "Disagree", 
        neutral: "Neutral",
        agree: "Agree",
        stronglyAgree: "Strongly Agree"
      }
    },
    result: {
      title: "Your Personality Report",
      analyzing: "Analyzing your personality...",
      yourScores: "Your Scores",
      about: "About Your Personality Type",
      keyInsights: "Key Insights",
      recommendations: "Personalized Recommendations",
      actions: {
        downloadPdf: "Download PDF Report",
        retakeTest: "Retake Test",
        backToHome: "Back to Home"
      },
      footer: {
        important: "This assessment is for informational purposes and personal insight only. It should not be used as the sole basis for important life decisions.",
        disclaimer: "Results are based on the Big Five personality model and reflect your responses at the time of testing."
      },
      age: "Age",
      gender: "Gender"
    },
    personality: {
      types: {
        "The Visionary": {
          name: "The Visionary",
          description: "You are highly open to new experiences and ideas, often thinking outside the box and embracing creativity. Your openness to change and willingness to explore new concepts makes you an innovative thinker who can see possibilities others might miss.",
          recommendations: [
            "Pursue creative hobbies or careers that allow for innovation and original thinking",
            "Seek out diverse experiences and perspectives to fuel your curiosity",
            "Practice balancing your openness with practical considerations when making decisions"
          ]
        },
        "The Organizer": {
          name: "The Organizer", 
          description: "You are highly conscientious and organized, with strong self-discipline and a focus on achievement. Your systematic approach to life helps you accomplish your goals consistently, and others often rely on your dependability and attention to detail.",
          recommendations: [
            "Set clear, achievable goals and create structured plans to reach them",
            "Use your organizational skills to help others and take leadership roles",
            "Remember to be flexible and allow for spontaneity in your well-ordered life"
          ]
        },
        "The Socializer": {
          name: "The Socializer",
          description: "You are naturally extraverted and thrive in social situations. Your energy comes from interacting with others, and you're likely seen as outgoing, enthusiastic, and engaging. You have a talent for bringing people together and creating positive social dynamics.",
          recommendations: [
            "Seek roles that involve teamwork, networking, or public interaction",
            "Use your social energy to build meaningful connections and communities",
            "Don't forget to schedule some quiet time for personal reflection and recharging"
          ]
        },
        "The Collaborator": {
          name: "The Collaborator",
          description: "You are highly agreeable and prioritize harmony in your relationships. Your empathetic nature and willingness to cooperate makes you an excellent team player who can resolve conflicts and bring out the best in others.",
          recommendations: [
            "Develop your leadership skills while maintaining your collaborative approach",
            "Practice assertiveness to ensure your needs and opinions are heard",
            "Use your natural empathy in helping professions or volunteer work"
          ]
        },
        "The Resilient": {
          name: "The Resilient",
          description: "You demonstrate high emotional stability and resilience in the face of challenges. Your calm demeanor and ability to manage stress effectively makes you a stabilizing force in both personal and professional relationships.",
          recommendations: [
            "Take on leadership roles during challenging times when others need stability",
            "Help others develop coping strategies and stress management skills",
            "Continue to maintain healthy habits that support your emotional well-being"
          ]
        },
        "The Analyzer": {
          name: "The Analyzer",
          description: "You have a balanced personality profile that allows you to adapt to various situations effectively. Your moderate levels across different traits give you flexibility in how you approach challenges and relationships.",
          recommendations: [
            "Leverage your adaptability by taking on diverse roles and challenges",
            "Focus on developing specific strengths that align with your goals",
            "Use your balanced perspective to mediate conflicts and provide objective insights"
          ]
        }
      },
      dimensions: {
        openness: "Openness",
        conscientiousness: "Conscientiousness", 
        extraversion: "Extraversion",
        agreeableness: "Agreeableness",
        neuroticism: "Neuroticism"
      },
      insights: {
        highOpenness: "Your high openness suggests you enjoy exploring new ideas and experiences.",
        lowOpenness: "You prefer familiar experiences and practical approaches to problem-solving.",
        highConscientiousness: "Your strong conscientiousness indicates excellent self-discipline and organization.",
        lowConscientiousness: "You tend to be more flexible and spontaneous in your approach to tasks.",
        highExtraversion: "Your extraverted nature means you gain energy from social interactions.",
        lowExtraversion: "You prefer quieter environments and may need solitude to recharge.",
        highAgreeableness: "Your agreeable nature makes you cooperative and empathetic in relationships.",
        lowAgreeableness: "You tend to be more competitive and direct in your interactions.",
        highNeuroticism: "You may experience emotions more intensely and benefit from stress management techniques.",
        lowNeuroticism: "Your emotional stability helps you remain calm under pressure."
      }
    },
    common: {
      loading: "Loading...",
      error: "An error occurred",
      required: "*"
    }
  },
  id: {
    home: {
      title: "Pembuat Laporan",
      subtitle: "Kepribadian Digital",
      description: "Temukan profil kepribadian unik Anda dengan penilaian komprehensif berdasarkan lima sifat kepribadian besar. Dapatkan wawasan personal dan rekomendasi yang dapat ditindaklanjuti.",
      startTest: "Mulai Tes Kepribadian Anda",
      beginAssessment: "Mulai Penilaian Sekarang",
      features: {
        comprehensive: {
          title: "Analisis Komprehensif",
          description: "Dapatkan wawasan terperinci dari 5 dimensi kepribadian utama",
          details: "Penilaian kami mengevaluasi Keterbukaan, Kesadaran, Ekstraversi, Keramahan, dan Neurotisisme untuk memberikan gambaran kepribadian yang lengkap."
        },
        visual: {
          title: "Laporan Visual",
          description: "Grafik interaktif dan laporan PDF yang dapat diunduh",
          details: "Lihat hasil Anda dalam grafik radar yang indah dan ekspor laporan PDF komprehensif untuk referensi masa depan."
        },
        growth: {
          title: "Pertumbuhan Personal",
          description: "Rekomendasi yang dapat ditindaklanjuti untuk pengembangan",
          details: "Terima saran personal untuk pertumbuhan karier, hubungan, dan pengembangan pribadi berdasarkan profil unik Anda."
        }
      },
      discover: {
        title: "Apa yang Akan Anda Temukan",
        items: [
          "Tipe Kepribadian Utama Anda",
          "Analisis Sifat Terperinci",
          "Rekomendasi Karier",
          "Wawasan Hubungan",
          "Area Pertumbuhan Personal",
          "Laporan yang Dapat Diunduh"
        ]
      },
      cta: {
        title: "Siap Belajar Tentang Diri Anda?",
        description: "Ambil penilaian 15 pertanyaan kami dan buka wawasan tentang kepribadian Anda hanya dalam 5 menit."
      },
      footer: "Berdasarkan model kepribadian Big Five yang divalidasi secara ilmiah"
    },
    identity: {
      title: "Ceritakan Tentang Diri Anda",
      subtitle: "Kami akan mempersonalisasi laporan kepribadian Anda dengan informasi ini",
      form: {
        title: "Informasi Pribadi",
        name: "Nama Lengkap",
        age: "Umur",
        gender: "Jenis Kelamin",
        genderOptions: {
          male: "Laki-laki",
          female: "Perempuan",
          nonBinary: "Non-biner",
          preferNotToSay: "Lebih baik tidak menyebutkan"
        },
        placeholders: {
          name: "Masukkan nama lengkap Anda",
          age: "Masukkan umur Anda",
          gender: "Pilih jenis kelamin Anda"
        },
        privacy: {
          title: "Pemberitahuan Privasi",
          content: "Informasi pribadi Anda disimpan secara lokal di perangkat Anda dan tidak dibagikan kepada pihak ketiga mana pun. Informasi ini hanya digunakan untuk mempersonalisasi laporan kepribadian Anda dan akan dihapus saat Anda menghapus data browser."
        },
        submit: "Mulai Tes Kepribadian",
        backToHome: "Kembali ke Beranda",
        requiredFields: "Kolom wajib diisi"
      },
      validation: {
        nameRequired: "Nama wajib diisi",
        ageInvalid: "Silakan masukkan umur yang valid (13-120)",
        genderRequired: "Silakan pilih jenis kelamin Anda"
      }
    },
    quiz: {
      title: "Penilaian Kepribadian",
      progress: "Kemajuan",
      complete: "Selesai",
      question: "Pertanyaan",
      of: "dari",
      navigation: {
        previous: "Sebelumnya",
        next: "Selanjutnya",
        seeResults: "Lihat Hasil"
      },
      pleaseSelect: "Silakan pilih jawaban untuk melanjutkan",
      instructions: {
        title: "Petunjuk:",
        content: "Beri nilai seberapa banyak Anda setuju dengan setiap pernyataan pada skala 1 (Sangat Tidak Setuju) hingga 5 (Sangat Setuju). Jujurlah dan pilih respons yang paling mencerminkan bagaimana Anda biasanya berpikir, merasa, atau berperilaku."
      },
      scale: {
        stronglyDisagree: "Sangat Tidak Setuju",
        disagree: "Tidak Setuju",
        neutral: "Netral", 
        agree: "Setuju",
        stronglyAgree: "Sangat Setuju"
      }
    },
    result: {
      title: "Laporan Kepribadian Anda",
      analyzing: "Menganalisis kepribadian Anda...",
      yourScores: "Skor Anda",
      about: "Tentang Tipe Kepribadian Anda",
      keyInsights: "Wawasan Utama",
      recommendations: "Rekomendasi Personal",
      actions: {
        downloadPdf: "Unduh Laporan PDF",
        retakeTest: "Ulangi Tes",
        backToHome: "Kembali ke Beranda"
      },
      footer: {
        important: "Penilaian ini hanya untuk tujuan informasi dan wawasan pribadi. Tidak boleh digunakan sebagai dasar tunggal untuk keputusan hidup penting.",
        disclaimer: "Hasil berdasarkan model kepribadian Big Five dan mencerminkan respons Anda pada saat pengujian."
      },
      age: "Umur",
      gender: "Jenis Kelamin"
    },
    personality: {
      types: {
        "The Visionary": {
          name: "Si Visioner",
          description: "Anda sangat terbuka terhadap pengalaman dan ide-ide baru, sering berpikir di luar kotak dan merangkul kreativitas. Keterbukaan Anda terhadap perubahan dan kemauan untuk menjelajahi konsep-konsep baru membuat Anda menjadi pemikir inovatif yang dapat melihat kemungkinan yang mungkin terlewat oleh orang lain.",
          recommendations: [
            "Kejar hobi atau karier kreatif yang memungkinkan inovasi dan pemikiran orisinal",
            "Carilah pengalaman dan perspektif yang beragam untuk memicu rasa ingin tahu Anda",
            "Berlatihlah menyeimbangkan keterbukaan Anda dengan pertimbangan praktis saat membuat keputusan"
          ]
        },
        "The Organizer": {
          name: "Si Pengatur",
          description: "Anda sangat teliti dan terorganisir, dengan disiplin diri yang kuat dan fokus pada pencapaian. Pendekatan sistematis Anda terhadap hidup membantu Anda mencapai tujuan secara konsisten, dan orang lain sering mengandalkan keandalan dan perhatian Anda terhadap detail.",
          recommendations: [
            "Tetapkan tujuan yang jelas dan dapat dicapai serta buat rencana terstruktur untuk mencapainya",
            "Gunakan keterampilan organisasi Anda untuk membantu orang lain dan mengambil peran kepemimpinan",
            "Ingatlah untuk fleksibel dan biarkan spontanitas dalam hidup yang teratur"
          ]
        },
        "The Socializer": {
          name: "Si Sosialita",
          description: "Anda secara alami ekstrovert dan berkembang dalam situasi sosial. Energi Anda berasal dari berinteraksi dengan orang lain, dan Anda mungkin dilihat sebagai orang yang ramah, antusias, dan menarik. Anda memiliki bakat untuk menyatukan orang dan menciptakan dinamika sosial yang positif.",
          recommendations: [
            "Carilah peran yang melibatkan kerja tim, networking, atau interaksi publik",
            "Gunakan energi sosial Anda untuk membangun koneksi bermakna dan komunitas",
            "Jangan lupa jadwalkan waktu tenang untuk refleksi pribadi dan mengisi ulang energi"
          ]
        },
        "The Collaborator": {
          name: "Si Kolaborator",
          description: "Anda sangat mudah bergaul dan memprioritaskan harmoni dalam hubungan Anda. Sifat empati dan kemauan untuk bekerja sama membuat Anda menjadi rekan tim yang luar biasa yang dapat menyelesaikan konflik dan mengeluarkan yang terbaik dari orang lain.",
          recommendations: [
            "Kembangkan keterampilan kepemimpinan Anda sambil mempertahankan pendekatan kolaboratif",
            "Berlatihlah ketegasan untuk memastikan kebutuhan dan pendapat Anda didengar",
            "Gunakan empati alami Anda dalam profesi membantu atau pekerjaan sukarela"
          ]
        },
        "The Resilient": {
          name: "Si Tangguh",
          description: "Anda menunjukkan stabilitas emosional yang tinggi dan ketahanan dalam menghadapi tantangan. Sikap tenang Anda dan kemampuan mengelola stres secara efektif menjadikan Anda kekuatan yang menstabilkan dalam hubungan pribadi maupun profesional.",
          recommendations: [
            "Ambil peran kepemimpinan selama masa-masa sulit ketika orang lain membutuhkan stabilitas",
            "Bantu orang lain mengembangkan strategi koping dan keterampilan manajemen stres",
            "Terus pertahankan kebiasaan sehat yang mendukung kesejahteraan emosional Anda"
          ]
        },
        "The Analyzer": {
          name: "Si Analis",
          description: "Anda memiliki profil kepribadian yang seimbang yang memungkinkan Anda beradaptasi dengan berbagai situasi secara efektif. Level moderat Anda di berbagai sifat memberi Anda fleksibilitas dalam bagaimana Anda mendekati tantangan dan hubungan.",
          recommendations: [
            "Manfaatkan kemampuan adaptasi Anda dengan mengambil peran dan tantangan yang beragam",
            "Fokus pada pengembangan kekuatan spesifik yang selaras dengan tujuan Anda",
            "Gunakan perspektif seimbang Anda untuk menengahi konflik dan memberikan wawasan objektif"
          ]
        }
      },
      dimensions: {
        openness: "Keterbukaan",
        conscientiousness: "Kesadaran",
        extraversion: "Ekstraversi",
        agreeableness: "Keramahan",
        neuroticism: "Neurotisisme"
      },
      insights: {
        highOpenness: "Keterbukaan tinggi Anda menunjukkan Anda menikmati mengeksplorasi ide dan pengalaman baru.",
        lowOpenness: "Anda lebih memilih pengalaman yang familiar dan pendekatan praktis untuk memecahkan masalah.",
        highConscientiousness: "Kesadaran yang kuat menunjukkan disiplin diri dan organisasi yang sangat baik.",
        lowConscientiousness: "Anda cenderung lebih fleksibel dan spontan dalam pendekatan Anda terhadap tugas.",
        highExtraversion: "Sifat ekstrovert Anda berarti Anda mendapatkan energi dari interaksi sosial.",
        lowExtraversion: "Anda lebih memilih lingkungan yang tenang dan mungkin perlu kesendirian untuk mengisi ulang energi.",
        highAgreeableness: "Sifat ramah Anda membuat Anda kooperatif dan empati dalam hubungan.",
        lowAgreeableness: "Anda cenderung lebih kompetitif dan langsung dalam interaksi Anda.",
        highNeuroticism: "Anda mungkin mengalami emosi lebih intens dan mendapat manfaat dari teknik manajemen stres.",
        lowNeuroticism: "Stabilitas emosional Anda membantu Anda tetap tenang di bawah tekanan."
      }
    },
    common: {
      loading: "Memuat...",
      error: "Terjadi kesalahan",
      required: "*"
    }
  }
};

export const translations = translationsData;
export default translationsData;