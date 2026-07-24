export type T = { id: string; en: string };

export type MenuItem = {
  name: T;
  desc: T;
  image: string;
  featured?: boolean;
  badge?: T;
};

export type MenuSection = {
  id: string;
  label: T;
  headline: T;
  items: MenuItem[];
};

export const hero = {
  headline: {
    id: "Kopi,\nDibuat dengan Niat.",
    en: "Coffee,\nMade With Intention.",
  } as T,
  subhead: {
    id: "Setiap cangkir dimulai dari biji kopi pilihan, dipanggang di tempat, dipadukan dengan pastry artisan dan sajian nyaman dalam ruang yang hangat dan mengundang.",
    en: "Every cup begins with carefully selected beans, roasted in-house, paired with artisan pastries and comforting dishes in a warm, inviting space.",
  } as T,
  cta1: { id: "Lihat Menu", en: "Explore Menu" } as T,
  cta2: { id: "Kunjungi Samanko", en: "Visit Samanko" } as T,
};

export const story = {
  label: { id: "Cerita Kami", en: "Our Story" } as T,
  headline: {
    id: "Kopi Bukan Sekadar Minuman.",
    en: "Coffee Is More Than a Drink.",
  } as T,
  body: {
    id: "Setiap biji dipilih dari daerah penghasil terbaik, dipanggang dengan profil yang tepat, lalu diseduh untuk menghadirkan karakter rasa yang utuh. Di saat yang sama, dapur kami menyiapkan pastry dan comfort food yang dibuat segar setiap hari, sehingga setiap kunjungan terasa lengkap\u2014baik untuk bekerja, berbincang, maupun menikmati waktu sendiri.",
    en: "Every bean is sourced from the finest growing regions, roasted to the perfect profile, and brewed to bring out its full character. At the same time, our kitchen prepares fresh pastries and comfort food daily, making every visit complete\u2014whether for work, conversation, or quiet time alone.",
  } as T,
};

export const philosophy = {
  label: { id: "Filosofi Kopi", en: "Coffee Philosophy" } as T,
  headline: {
    id: "Dari Biji hingga Cangkir",
    en: "From Bean to Cup",
  } as T,
  items: [
    {
      title: { id: "Pemilihan Biji", en: "Bean Selection" } as T,
      desc: {
        id: "Pemilihan biji kopi berkualitas menjadi langkah pertama dalam setiap cangkir yang kami sajikan.",
        en: "Selecting quality coffee beans is the first step in every cup we serve.",
      } as T,
      image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Green+Beans",
    },
    {
      title: { id: "Roasting", en: "Roasting" } as T,
      desc: {
        id: "Profil roasting dikembangkan untuk menjaga karakter alami setiap origin.",
        en: "Roasting profiles are developed to preserve the natural character of each origin.",
      } as T,
      image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Roasting",
    },
    {
      title: { id: "Penyeduhan", en: "Brewing" } as T,
      desc: {
        id: "Menggunakan metode penyeduhan yang konsisten untuk menghasilkan rasa terbaik.",
        en: "Using consistent brewing methods to bring out the best flavor.",
      } as T,
      image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Espresso",
    },
    {
      title: { id: "Pengalaman", en: "Experience" } as T,
      desc: {
        id: "Karena menikmati kopi bukan hanya soal rasa, tetapi juga suasana.",
        en: "Because enjoying coffee is not just about taste, but also the atmosphere.",
      } as T,
      image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Experience",
    },
  ],
};

export const menuSections: MenuSection[] = [
  {
    id: "coffee",
    label: { id: "Kopi Unggulan", en: "Signature Coffee" } as T,
    headline: {
      id: "Diseduh dengan Sengaja",
      en: "Brewed With Intention",
    } as T,
    items: [
      {
        name: { id: "Spanish Latte", en: "Spanish Latte" } as T,
        desc: {
          id: "Double espresso dengan susu segar dan sentuhan manis yang seimbang, menjadi favorit pelanggan.",
          en: "Double espresso with fresh milk and a balanced sweet touch, a customer favorite.",
        } as T,
        image: "https://placehold.co/800x1000/1F1B18/C8A97E?text=Spanish+Latte",
        featured: true,
        badge: { id: "Favorit Kami", en: "House Favorite" } as T,
      },
      {
        name: { id: "Vietnam Drip", en: "Vietnam Drip" } as T,
        desc: {
          id: "Kopi hitam tradisional dengan rasa bold dan smooth, diseduh perlahan.",
          en: "Traditional black coffee with a bold, smooth taste, slowly dripped.",
        } as T,
        image: "https://placehold.co/600x600/1F1B18/C8A97E?text=Vietnam+Drip",
      },
      {
        name: { id: "Garut Coffee", en: "Garut Coffee" } as T,
        desc: {
          id: "Kopi lokal premium dari dataran tinggi Garut dengan karakter fruity.",
          en: "Premium local coffee from the Garut highlands with fruity character.",
        } as T,
        image: "https://placehold.co/600x600/1F1B18/C8A97E?text=Garut+Coffee",
      },
      {
        name: { id: "Americano", en: "Americano" } as T,
        desc: {
          id: "Espresso ringan dengan air panas, menonjolkan karakter origin yang jernih.",
          en: "Light espresso with hot water, highlighting clean origin character.",
        } as T,
        image: "https://placehold.co/600x600/1F1B18/C8A97E?text=Americano",
      },
    ],
  },
  {
    id: "pastry",
    label: { id: "Pastry Segar", en: "Fresh Pastry" } as T,
    headline: {
      id: "Dibuat Segar Setiap Pagi",
      en: "Freshly Made Every Morning",
    } as T,
    items: [
      {
        name: { id: "Brown Sugar Croffle", en: "Brown Sugar Croffle" } as T,
        desc: {
          id: "Croffle renyah dengan lapisan brown sugar caramelized yang hangat di setiap gigitan.",
          en: "Crispy croffle with caramelized brown sugar layers, warm in every bite.",
        } as T,
        image: "https://placehold.co/800x600/F7F3EE/8B5E3C?text=Croffle",
        badge: { id: "Best Seller", en: "Best Seller" } as T,
      },
      {
        name: { id: "Almond Croissant", en: "Almond Croissant" } as T,
        desc: {
          id: "Croissant klasik dengan isian almond cream yang lembut dan taburan almond slice.",
          en: "Classic croissant with soft almond cream filling and almond slice topping.",
        } as T,
        image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Almond+Croissant",
      },
      {
        name: { id: "Earl Grey Croissant", en: "Earl Grey Croissant" } as T,
        desc: {
          id: "Fusion unik teh Earl Grey dan croissant yang aromatik.",
          en: "A unique aromatic fusion of Earl Grey tea and croissant.",
        } as T,
        image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Earl+Grey+Croissant",
      },
      {
        name: { id: "Lemon Croissant", en: "Lemon Croissant" } as T,
        desc: {
          id: "Croissant segar dengan citrus lemon yang menyegarkan di setiap lapisan.",
          en: "Fresh croissant with refreshing lemon citrus in every layer.",
        } as T,
        image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Lemon+Croissant",
      },
      {
        name: { id: "Cheese Croissant", en: "Cheese Croissant" } as T,
        desc: {
          id: "Croissant gurih dengan lapisan keju yang meleleh di dalam.",
          en: "Savory croissant with melting cheese layers inside.",
        } as T,
        image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Cheese+Croissant",
      },
      {
        name: { id: "Butter Croissant", en: "Butter Croissant" } as T,
        desc: {
          id: "Croissant klasik dengan mentega premium, renyah di luar dan lembut di dalam.",
          en: "Classic croissant with premium butter, crispy outside and soft inside.",
        } as T,
        image: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Butter+Croissant",
      },
    ],
  },
  {
    id: "food",
    label: { id: "Comfort Food", en: "Comfort Food" } as T,
    headline: {
      id: "Lebih dari Sekadar Cemilan",
      en: "More Than Just Snacks",
    } as T,
    items: [
      {
        name: { id: "Samanko Burger", en: "Samanko Burger" } as T,
        desc: {
          id: "Beef patty juicy dengan roti brioche lembut, disajikan dengan saus khas Samanko.",
          en: "Juicy beef patty with soft brioche bun, served with Samanko's signature sauce.",
        } as T,
        image: "https://placehold.co/800x600/1F1B18/C8A97E?text=Burger",
        featured: true,
        badge: { id: "Chef's Pick", en: "Chef's Pick" } as T,
      },
      {
        name: { id: "Chicken Popcorn", en: "Chicken Popcorn" } as T,
        desc: {
          id: "Popcorn chicken renyah dengan bumbu yang pas, cocok untuk sharing.",
          en: "Crispy popcorn chicken with the perfect seasoning, perfect for sharing.",
        } as T,
        image: "https://placehold.co/600x600/1F1B18/C8A97E?text=Chicken+Popcorn",
      },
      {
        name: { id: "Caesar Salad", en: "Caesar Salad" } as T,
        desc: {
          id: "Salad segar dengan dressing Caesar homemade dan parutan keju.",
          en: "Fresh salad with homemade Caesar dressing and grated cheese.",
        } as T,
        image: "https://placehold.co/600x600/1F1B18/C8A97E?text=Caesar+Salad",
      },
      {
        name: { id: "Burnt Cheesecake", en: "Burnt Cheesecake" } as T,
        desc: {
          id: "Cheesecake dengan tekstur lembut dan rasa karamel yang kaya dari proses pembakaran.",
          en: "Cheesecake with a soft texture and rich caramel flavor from the burning process.",
        } as T,
        image: "https://placehold.co/600x600/1F1B18/C8A97E?text=Burnt+Cheesecake",
      },
    ],
  },
];

export const experience = {
  label: { id: "Pengalaman", en: "The Experience" } as T,
  headline: {
    id: "Lebih dari Sekadar Tempat Nongkrong",
    en: "More Than Just a Hangout",
  } as T,
  items: [
    {
      title: { id: "Bekerja dengan Nyaman", en: "Work Comfortably" } as T,
      desc: {
        id: "Wi-Fi stabil, meja nyaman, dan suasana tenang menjadikan Samanko tempat ideal untuk menyelesaikan pekerjaan atau sekadar menikmati waktu sendiri.",
        en: "Stable Wi-Fi, comfortable desks, and a calm atmosphere make Samanko the ideal place to get work done or simply enjoy some alone time.",
      } as T,
      image: "https://placehold.co/800x600/F7F3EE/8B5E3C?text=Work+Comfortably",
    },
    {
      title: { id: "Berkumpul & Berbincang", en: "Meet & Gather" } as T,
      desc: {
        id: "Dirancang sebagai ruang untuk berbagi cerita, berdiskusi, atau menikmati sore bersama teman dan keluarga.",
        en: "Designed as a space to share stories, discuss, or enjoy the afternoon with friends and family.",
      } as T,
      image: "https://placehold.co/800x600/F7F3EE/8B5E3C?text=Meet+and+Gather",
    },
    {
      title: { id: "Ritual Harian", en: "Daily Ritual" } as T,
      desc: {
        id: "Baik pagi yang sibuk maupun sore yang santai, secangkir kopi selalu menemukan waktunya di Samanko.",
        en: "Whether a busy morning or a relaxed afternoon, a cup of coffee always finds its moment at Samanko.",
      } as T,
      image: "https://placehold.co/800x600/F7F3EE/8B5E3C?text=Daily+Ritual",
    },
  ],
};

export const gallery = {
  label: { id: "Galeri", en: "Gallery" } as T,
  headline: { id: "Momen di Samanko", en: "Moments at Samanko" } as T,
  images: [
    { src: "https://placehold.co/600x800/F7F3EE/8B5E3C?text=Croissant", alt: "Croissant" },
    { src: "https://placehold.co/600x500/F7F3EE/8B5E3C?text=Interior", alt: "Interior" },
    { src: "https://placehold.co/600x600/F7F3EE/8B5E3C?text=Latte+Art", alt: "Latte Art" },
    { src: "https://placehold.co/600x700/F7F3EE/8B5E3C?text=Friends", alt: "Friends" },
    { src: "https://placehold.co/600x550/F7F3EE/8B5E3C?text=Burger", alt: "Burger" },
    { src: "https://placehold.co/600x650/F7F3EE/8B5E3C?text=Roasting", alt: "Roasting" },
    { src: "https://placehold.co/600x900/F7F3EE/8B5E3C?text=Coffee+Pour", alt: "Coffee Pour" },
    { src: "https://placehold.co/600x450/F7F3EE/8B5E3C?text=Interior+2", alt: "Interior" },
  ],
};

export const testimonials = {
  label: { id: "Testimoni", en: "Testimonials" } as T,
  headline: {
    id: "Kata Mereka tentang Samanko",
    en: "What People Say About Samanko",
  } as T,
  items: [
    {
      text: {
        id: "Hidden gem di Tanjungpinang. Kopinya premium dan croissant-nya wajib dicoba.",
        en: "A hidden gem in Tanjungpinang. The coffee is premium and the croissant is a must-try.",
      } as T,
      name: "Andi S.",
    },
    {
      text: {
        id: "Suasananya nyaman buat kerja maupun ngobrol. Wifi kenceng!",
        en: "The atmosphere is comfortable for both working and chatting. Fast Wi-Fi!",
      } as T,
      name: "Rina M.",
    },
    {
      text: {
        id: "Burger terbaik yang pernah saya makan di coffee shop. Serius.",
        en: "The best burger I've ever had at a coffee shop. Seriously.",
      } as T,
      name: "David K.",
    },
  ],
};

export const instagram = {
  label: { id: "Ikuti Kami", en: "Follow Us" } as T,
  handle: "@samankocoffee",
  images: [
    { src: "https://placehold.co/400x400/F7F3EE/8B5E3C?text=1", alt: "Coffee" },
    { src: "https://placehold.co/400x400/F7F3EE/8B5E3C?text=2", alt: "Latte Art" },
    { src: "https://placehold.co/400x400/F7F3EE/8B5E3C?text=3", alt: "Pastry" },
    { src: "https://placehold.co/400x400/F7F3EE/8B5E3C?text=4", alt: "Interior" },
    { src: "https://placehold.co/400x400/F7F3EE/8B5E3C?text=5", alt: "Burger" },
    { src: "https://placehold.co/400x400/F7F3EE/8B5E3C?text=6", alt: "Atmosphere" },
  ],
};

export const location = {
  label: { id: "Kunjungi Kami", en: "Visit Us" } as T,
  headline: {
    id: "Datang dan Nikmati",
    en: "Come and Experience",
  } as T,
  addressLabel: { id: "Alamat", en: "Address" } as T,
  hoursLabel: { id: "Jam Buka", en: "Hours" } as T,
  phoneLabel: { id: "Telepon", en: "Phone" } as T,
  address: {
    id: "Jl. Wiratno, Tanjung Pinang Kota, Tanjung Pinang, Kepulauan Riau",
    en: "Jl. Wiratno, Tanjung Pinang Kota, Tanjung Pinang, Riau Islands",
  } as T,
  hours: {
    id: "Setiap Hari: 08.00 \u2013 22.00 WIB",
    en: "Every Day: 08:00 \u2013 10:00 PM WIB",
  } as T,
  phone: "+62 812-XXXX-XXXX",
  whatsapp: "62812XXXXXXX",
  mapsUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.123456789!2d104.1234567!3d1.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMDcnMjEuNiJTIDEwNMKwMDcnMjEuNiJF!5e0!3m2!1sid!2sid!4v1234567890",
  mapsLink: "https://maps.google.com/?q=Samanko+Coffee+Tanjungpinang",
  cta: { id: "Reservasi via WhatsApp", en: "Reserve via WhatsApp" } as T,
};

export const footer = {
  tagline: {
    id: "Crafted by Roasters. Enjoyed by Everyone.",
    en: "Crafted by Roasters. Enjoyed by Everyone.",
  } as T,
  navLabel: { id: "Navigasi", en: "Navigation" } as T,
  socialLabel: { id: "Ikuti Kami", en: "Follow Us" } as T,
  nav: [
    { label: { id: "Beranda", en: "Home" } as T, href: "#hero" },
    { label: { id: "Menu", en: "Menu" } as T, href: "#signature-coffee" },
    { label: { id: "Galeri", en: "Gallery" } as T, href: "#gallery" },
    { label: { id: "Kunjungi", en: "Visit" } as T, href: "#visit" },
  ],
  copyright: {
    id: "\u00a9 2026 Samanko Coffee Roasters. Hak cipta dilindungi.",
    en: "\u00a9 2026 Samanko Coffee Roasters. All rights reserved.",
  } as T,
};

export const common = {
  visitUs: { id: "Kunjungi", en: "Visit Us" } as T,
};
