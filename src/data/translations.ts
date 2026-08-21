export type T = { id: string; en: string };

export type MenuItem = {
  name: T;
  desc: T;
  image: string | StaticImageData;
  featured?: boolean;
  badge?: T;
};

export type MenuSection = {
  id: string;
  label: T;
  headline: T;
  items: MenuItem[];
};

export type Branch = {
  id: string;
  name: T;
  subtitle: T;
  branchLabel: T;
  address: T;
  hours: T;
  whatsapp: string;
  mapsEmbed: string;
  mapsLink: string;
  featured?: boolean;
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
      image: beanselectionImg,
    },
    {
      title: { id: "Roasting", en: "Roasting" } as T,
      desc: {
        id: "Profil roasting dikembangkan untuk menjaga karakter alami setiap origin.",
        en: "Roasting profiles are developed to preserve the natural character of each origin.",
      } as T,
      image: roastedImg,
    },
    {
      title: { id: "Penyeduhan", en: "Brewing" } as T,
      desc: {
        id: "Menggunakan metode penyeduhan yang konsisten untuk menghasilkan rasa terbaik.",
        en: "Using consistent brewing methods to bring out the best flavor.",
      } as T,
      image: penyeduhanImg,
    },
    {
      title: { id: "Pengalaman", en: "Experience" } as T,
      desc: {
        id: "Karena menikmati kopi bukan hanya soal rasa, tetapi juga suasana.",
        en: "Because enjoying coffee is not just about taste, but also the atmosphere.",
      } as T,
      image: pengalamanImg,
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
        image: spanishlatteImg,
        featured: true,
        badge: { id: "Favorit Kami", en: "House Favorite" } as T,
      },
      {
        name: { id: "Vietnam Drip", en: "Vietnam Drip" } as T,
        desc: {
          id: "Kopi hitam tradisional dengan rasa bold dan smooth, diseduh perlahan.",
          en: "Traditional black coffee with a bold, smooth taste, slowly dripped.",
        } as T,
        image: vietnamdripImg,
      },
      {
        name: { id: "Garut Coffee", en: "Garut Coffee" } as T,
        desc: {
          id: "Kopi lokal premium dari dataran tinggi Garut dengan karakter fruity.",
          en: "Premium local coffee from the Garut highlands with fruity character.",
        } as T,
        image: kopigarutImg,
      },
      {
        name: { id: "Americano", en: "Americano" } as T,
        desc: {
          id: "Espresso ringan dengan air panas, menonjolkan karakter origin yang jernih.",
          en: "Light espresso with hot water, highlighting clean origin character.",
        } as T,
        image: americanoImg,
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
        image: brownSugarCroffleImg,
        badge: { id: "Best Seller", en: "Best Seller" } as T,
      },
      {
        name: { id: "Almond Croissant", en: "Almond Croissant" } as T,
        desc: {
          id: "Croissant klasik dengan isian almond cream yang lembut dan taburan almond slice.",
          en: "Classic croissant with soft almond cream filling and almond slice topping.",
        } as T,
        image: almondCroissantImg,
      },
      {
        name: { id: "Earl Grey Croissant", en: "Earl Grey Croissant" } as T,
        desc: {
          id: "Fusion unik teh Earl Grey dan croissant yang aromatik.",
          en: "A unique aromatic fusion of Earl Grey tea and croissant.",
        } as T,
        image: earlGreyCroissantImg,
      },
      {
        name: { id: "Lemon Croissant", en: "Lemon Croissant" } as T,
        desc: {
          id: "Croissant segar dengan citrus lemon yang menyegarkan di setiap lapisan.",
          en: "Fresh croissant with refreshing lemon citrus in every layer.",
        } as T,
        image: lemonCroissantImg,
      },
      {
        name: { id: "Cheese Croissant", en: "Cheese Croissant" } as T,
        desc: {
          id: "Croissant gurih dengan lapisan keju yang meleleh di dalam.",
          en: "Savory croissant with melting cheese layers inside.",
        } as T,
        image: cheeseCroissantImg,
      },
      {
        name: { id: "Butter Croissant", en: "Butter Croissant" } as T,
        desc: {
          id: "Croissant klasik dengan mentega premium, renyah di luar dan lembut di dalam.",
          en: "Classic croissant with premium butter, crispy outside and soft inside.",
        } as T,
        image: butterCroissantImg,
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
        image: burgerImg,
        featured: true,
        badge: { id: "Chef's Pick", en: "Chef's Pick" } as T,
      },
      {
        name: { id: "Pistachio Chocolate Dubai Croissant", en: "Pistachio Chocolate Dubai Croissant" } as T,
        desc: {
          id: "Croissant renyah dengan filling pistachio dan cokelat premium, terinspirasi dari Dubai patisserie.",
          en: "Crispy croissant with pistachio and premium chocolate filling, inspired by Dubai patisserie.",
        } as T,
        image: pistachioDubaiCroissantImg,
      },
      {
        name: { id: "Caesar Salad", en: "Caesar Salad" } as T,
        desc: {
          id: "Salad segar dari selada Romaine, dressing Caesar homemade, parmesan, dan crouton renyah.",
          en: "Fresh Romaine salad with homemade Caesar dressing, parmesan, and crispy croutons.",
        } as T,
        image: caesarSaladImg,
      },
      {
        name: { id: "Burnt Cheesecake", en: "Burnt Cheesecake" } as T,
        desc: {
          id: "Cheesecake khas Taiwan dengan lapisan luar kecoklatan, isi krim keju lembut di dalam.",
          en: "Taiwanese-style burnt cheesecake with caramelized crust and creamy cheese filling.",
        } as T,
        image: cheesecakeSunlightImg,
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
      image: workComfortablyImg,
    },
    {
      title: { id: "Berkumpul & Berbincang", en: "Meet & Gather" } as T,
      desc: {
        id: "Dirancang sebagai ruang untuk berbagi cerita, berdiskusi, atau menikmati sore bersama teman dan keluarga.",
        en: "Designed as a space to share stories, discuss, or enjoy the afternoon with friends and family.",
      } as T,
      image: meetngatherImg,
    },
    {
      title: { id: "Ritual Harian", en: "Daily Ritual" } as T,
      desc: {
        id: "Baik pagi yang sibuk maupun sore yang santai, secangkir kopi selalu menemukan waktunya di Samanko.",
        en: "Whether a busy morning or a relaxed afternoon, a cup of coffee always finds its moment at Samanko.",
      } as T,
      image: dailyritualImg,
    },
  ],
};

export const gallery = {
  label: { id: "Galeri", en: "Gallery" } as T,
  headline: { id: "Momen di Samanko", en: "Moments at Samanko" } as T,
  images: [
    { src: chocoCrunchyCroissantImg, alt: "Choco Crunchy Croissant" },
    { src: feedigInterior, alt: "Interior" },
    { src: feedigLatteArt, alt: "Latte Art" },
    { src: meetngatherImg, alt: "Meet & Gather" },
    { src: feedigBurger, alt: "Burger" },
    { src: roastedImg, alt: "Roasting" },
    { src: penyeduhanImg, alt: "Brewing" },
    { src: feedigAtmosphere, alt: "Atmosphere" },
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
        id: "Hidden gem. Kopinya premium quality — taste-nya clean, bold, dan well-balanced. Croffle brown sugar mereka. Teksturnya crispy di luar, buttery di dalam, dengan caramelized brown sugar yang melt perfectly. Literally to die for.",
        en: "Hidden gem. Kopinya premium quality — taste-nya clean, bold, dan well-balanced. Croffle brown sugar mereka. Teksturnya crispy di luar, buttery di dalam, dengan caramelized brown sugar yang melt perfectly. Literally to die for.",
      } as T,
      name: "Rima Cempaka",
      rating: 5,
    },
    {
      text: {
        id: "A one-of-a-kind coffee spot in town! The staff are as warm as the coffee, and the menu's got options for every craving. Every time I'm here, I have to get the burger — officially approved by someone who takes their burgers seriously (yes, even by U.S. standards).",
        en: "A one-of-a-kind coffee spot in town! The staff are as warm as the coffee, and the menu's got options for every craving. Every time I'm here, I have to get the burger — officially approved by someone who takes their burgers seriously (yes, even by U.S. standards).",
      } as T,
      name: "Hendry Sianipar",
      rating: 4,
    },
    {
      text: {
        id: "Best cafe in town. Paling favorit Spanish Latte, Chicken Popcorn & Burnt Cheesecake. Family friendly. Harga juga sepadan sama kualitas & rasanya.",
        en: "Best cafe in town. Paling favorit Spanish Latte, Chicken Popcorn & Burnt Cheesecake. Family friendly. Harga juga sepadan sama kualitas & rasanya.",
      } as T,
      name: "Sofy Herawati",
      rating: 5,
    },
    {
      text: {
        id: "A best place to hang out with friends, good ambience to bring your laptop and do some jobs there. Nice place, good music, good food and drink. Especially I love Spanish Latte and Caesar Salad from Samanko.",
        en: "A best place to hang out with friends, good ambience to bring your laptop and do some jobs there. Nice place, good music, good food and drink. Especially I love Spanish Latte and Caesar Salad from Samanko.",
      } as T,
      name: "Lusi Phua",
      rating: 5,
    },
    {
      text: {
        id: "From the first time until this day, this is my favorite place to enjoy the coffee. Tempatnya bagus, aesthetic. Makanannya enak-enak lagi, tiap kesana pengen aja nyobain semua menu. Menu favorit: Choco Crunchy Croissant, Mozzarella Toast, Potatoes Wedges.",
        en: "From the first time until this day, this is my favorite place to enjoy the coffee. Tempatnya bagus, aesthetic. Makanannya enak-enak lagi, tiap kesana pengen aja nyobain semua menu. Menu favorit: Choco Crunchy Croissant, Mozzarella Toast, Potatoes Wedges.",
      } as T,
      name: "Puro Sari",
      rating: 5,
    },
  ],
};

import type { StaticImageData } from "next/image";
import feedigCoffee from "@/assets/img/feedigcoffee.jpg";
import feedigLatteArt from "@/assets/img/feediglatteart.jpg";
import feedigPastry from "@/assets/img/feedigpastry.jpg";
import feedigInterior from "@/assets/img/feediginterior.jpg";
import feedigBurger from "@/assets/img/feedigburger.jpg";
import feedigAtmosphere from "@/assets/img/feedigatmosphere.jpg";
import roastedImg from "@/assets/img/roasted.jpg";
import workComfortablyImg from "@/assets/img/WorkComfortbly.jpg";
import americanoImg from "@/assets/img/americano.jpg";
import kopigarutImg from "@/assets/img/kopigarut.jpg";
import penyeduhanImg from "@/assets/img/penyeduhan.jpg";
import pengalamanImg from "@/assets/img/pengalaman.jpg";
import spanishlatteImg from "@/assets/img/spanishlatte.jpg";
import vietnamdripImg from "@/assets/img/VietnamDrip.jpg";
import burgerImg from "@/assets/img/burger.jpg";
import beanselectionImg from "@/assets/img/beanselection.jpg";
import meetngatherImg from "@/assets/img/meetngather.jpg";
import dailyritualImg from "@/assets/img/dailyritual.jpg";
import lemonCroissantImg from "@/assets/img/Lemon Croissant.jpg";
import brownSugarCroffleImg from "@/assets/img/Brown Sugar Croffle.png";
import butterCroissantImg from "@/assets/img/Butter Croissant.png";
import almondCroissantImg from "@/assets/img/Almond Croissant.png";
import cheeseCroissantImg from "@/assets/img/Cheese Croissant.png";
import earlGreyCroissantImg from "@/assets/img/Earl Grey Croissant.png";
import caesarSaladImg from "@/assets/img/Caesar Salad.jpg";
import cheesecakeSunlightImg from "@/assets/img/Cheesecake & sunlight.jpg";
import chocoCrunchyCroissantImg from "@/assets/img/Choco Crunchy Croissant.jpg";
import pistachioDubaiCroissantImg from "@/assets/img/Pistachio Chocolate Dubai Croissant..jpg";

export const instagram = {
  label: { id: "Ikuti Kami", en: "Follow Us" } as T,
  handle: "@samanko.roasters",
  images: [
    { src: feedigCoffee, alt: "Coffee", category: "Coffee", url: "https://www.instagram.com/p/DJEDzfsTJZE/" },
    { src: feedigLatteArt, alt: "Latte Art", category: "Latte Art", url: "https://www.instagram.com/p/DMMexv2TYu5/" },
    { src: feedigPastry, alt: "Pastry", category: "Pastry", url: "https://www.instagram.com/p/DY3N49Dpw-V/" },
    { src: feedigInterior, alt: "Interior", category: "Interior", url: "https://www.instagram.com/p/DW8NTzblDL9/" },
    { src: feedigBurger, alt: "Burger", category: "Food", url: "https://www.instagram.com/p/DKbgz0vTncv/" },
    { src: feedigAtmosphere, alt: "Atmosphere", category: "Atmosphere", url: "https://www.instagram.com/p/Cjotf7JPItq/" },
  ],
};

export const location = {
  label: { id: "Kunjungi Kami", en: "Visit Us" } as T,
  headline: {
    id: "Datang dan Nikmati",
    en: "Come and Experience",
  } as T,
  cta: { id: "Reservasi via WhatsApp", en: "Reserve via WhatsApp" } as T,
  branches: [
    {
      id: "batu-8",
      name: { id: "Samanko Coffee Roasters", en: "Samanko Coffee Roasters" } as T,
      subtitle: { id: "Batu 8", en: "Batu 8" } as T,
      branchLabel: { id: "Cabang Utama", en: "Main Branch" } as T,
      address: {
        id: "Jl. Wiratno, Tanjung Pinang Kota, Tanjung Pinang, Kepulauan Riau",
        en: "Jl. Wiratno, Tanjung Pinang Kota, Tanjung Pinang, Riau Islands",
      } as T,
      hours: {
        id: "Setiap Hari: 08.00 \u2013 22.00 WIB",
        en: "Every Day: 08:00 \u2013 10:00 PM WIB",
      } as T,
      whatsapp: "62812XXXXXXX",
      mapsEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.123456789!2d104.4930505!3d0.9104071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d96df78e6c837d%3A0xb11b500e77e66827!2sSamanko%20Coffee%20Roasters!5e0!3m2!1sid!2sid",
      mapsLink: "https://maps.app.goo.gl/WFNepRTWmdB6eBRJ9",
      featured: true,
    },
    {
      id: "batu-2",
      name: { id: "Samanko Coffee Roasters 2", en: "Samanko Coffee Roasters 2" } as T,
      subtitle: { id: "Batu 2", en: "Batu 2" } as T,
      branchLabel: { id: "Cabang Kedua", en: "Second Branch" } as T,
      address: {
        id: "Alamat akan diperbarui.",
        en: "Address to be updated.",
      } as T,
      hours: {
        id: "Setiap Hari: 08.00 \u2013 22.00 WIB",
        en: "Every Day: 08:00 \u2013 10:00 PM WIB",
      } as T,
      whatsapp: "62812XXXXXXX",
      mapsEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.123456789!2d104.4416011!3d0.9302494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d9732a5b212a7f%3A0xd2c3daaa51f7146e!2sSamanko%20Coffee%20Roasters%202!5e0!3m2!1sid!2sid",
      mapsLink: "https://maps.app.goo.gl/U57b4zXN2r6LKQrf6",
    },
  ] as Branch[],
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
