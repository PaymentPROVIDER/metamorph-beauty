"use client";

import { useState } from "react";

const translations = {
  en: {
    flag: "🇬🇧",
    name: "English",
    hero: {
      title: "METAMORPH BEAUTY",
      subtitle: "Your transformation starts here"
    },
    about: {
      title: "About us",
      text: "Metamorph Beauty is a premium brand specializing in comprehensive organization of aesthetic and reconstructive procedures. Our mission is to ensure the highest safety standards, full transparency, and care tailored to individual needs. We work exclusively with internationally certified clinics, offering access to the latest technologies and the best specialists in the world."
    },
    services: {
      title: "Our premium services",
      hair: {
        title: "Hair Transplant",
        text: "Advanced FUE, Sapphire FUE, DHI methods and hairline reconstruction. Natural effect and lasting results.",
        items: ["FUE Method", "Sapphire FUE", "DHI Method", "Hairline Reconstruction", "Beard Transplant", "Eyebrow Transplant"]
      },
      dental: {
        title: "Aesthetic Dentistry",
        text: "Premium veneers, titanium implants, complete Hollywood Smile reconstructions. Perfect smile within reach.",
        items: ["Hollywood Smile", "Dental Veneers", "Dental Implants", "Teeth Whitening", "Dental Crowns", "Smile Design"]
      },
      plastic: {
        title: "Plastic Surgery",
        text: "Aesthetic and reconstructive procedures at the highest level — breast, body, face. Discretion and professionalism.",
        categories: {
          breast: {
            title: "Breast Aesthetics",
            items: ["Breast Augmentation", "Breast Reduction", "Breast Lift", "Breast Fat Injection", "Gynecomastia"]
          },
          body: {
            title: "Body Aesthetics",
            items: ["Tummy Tuck", "Liposuction", "Arm Lift", "Thigh Lift", "Mommy Makeover", "Abdominal Etching"]
          },
          face: {
            title: "Face Aesthetics",
            items: ["Rhinoplasty", "Face Lift", "Eyelid Surgery", "Neck Lift", "Bichectomy", "Ear Correction"]
          },
          butt: {
            title: "Butt Aesthetics",
            items: ["Brazilian Butt Lift", "Butt Lift", "Butt Implants"]
          }
        }
      }
    },
    why: {
      title: "Why us?",
      certified: "Certified clinics",
      care: "Nursing care",
      vip: "Transfers & accommodation",
      support: "Post-procedure support"
    },
    form: {
      title: "Book a premium consultation",
      subtitle: "Enter your email and a code specifying the procedure you are interested in. Detailed information is provided only after individual consultation.",
      email: "Your email address",
      code: "Procedure code (e.g. HAIR, TEETH, BREAST)",
      button: "Start consultation",
      thanks: "Thank you!",
      contact: "We will contact you at",
      ref: "Reference code"
    },
    footer: {
      contact: "Contact"
    }
  },
  es: {
    flag: "🇪🇸",
    name: "Español",
    hero: {
      title: "METAMORPH BEAUTY",
      subtitle: "Tu transformación comienza aquí"
    },
    about: {
      title: "Sobre nosotros",
      text: "Metamorph Beauty es una marca premium especializada en la organización integral de procedimientos estéticos y reconstructivos. Nuestra misión es garantizar los más altos estándares de seguridad, total transparencia y atención adaptada a las necesidades individuales. Trabajamos exclusivamente con clínicas certificadas internacionalmente, ofreciendo acceso a las últimas tecnologías y los mejores especialistas del mundo."
    },
    services: {
      title: "Nuestros servicios premium",
      hair: {
        title: "Trasplante de Cabello",
        text: "Métodos avanzados FUE, Sapphire FUE, DHI y reconstrucción de línea capilar. Efecto natural y resultados duraderos.",
        items: ["Método FUE", "Sapphire FUE", "Método DHI", "Reconstrucción de Línea", "Trasplante de Barba", "Trasplante de Cejas"]
      },
      dental: {
        title: "Odontología Estética",
        text: "Carillas premium, implantes de titanio, reconstrucciones completas Hollywood Smile. Sonrisa perfecta al alcance.",
        items: ["Hollywood Smile", "Carillas Dentales", "Implantes Dentales", "Blanqueamiento", "Coronas Dentales", "Diseño de Sonrisa"]
      },
      plastic: {
        title: "Cirugía Plástica",
        text: "Procedimientos estéticos y reconstructivos al más alto nivel — pecho, cuerpo, rostro. Discreción y profesionalismo.",
        categories: {
          breast: {
            title: "Estética de Senos",
            items: ["Aumento de Senos", "Reducción de Senos", "Levantamiento de Senos", "Lipofilling de Senos", "Ginecomastia"]
          },
          body: {
            title: "Estética Corporal",
            items: ["Abdominoplastia", "Liposucción", "Lifting de Brazos", "Lifting de Muslos", "Mommy Makeover", "Marcación Abdominal"]
          },
          face: {
            title: "Estética Facial",
            items: ["Rinoplastia", "Lifting Facial", "Blefaroplastia", "Lifting de Cuello", "Bichectomía", "Otoplastia"]
          },
          butt: {
            title: "Estética de Glúteos",
            items: ["Brazilian Butt Lift", "Lifting de Glúteos", "Implantes de Glúteos"]
          }
        }
      }
    },
    why: {
      title: "¿Por qué nosotros?",
      certified: "Clínicas certificadas",
      care: "Atención de enfermería",
      vip: "Traslados y alojamiento",
      support: "Apoyo post-procedimiento"
    },
    form: {
      title: "Reserva una consulta premium",
      subtitle: "Ingresa tu email y un código que especifique el procedimiento que te interesa. La información detallada se proporciona solo después de una consulta individual.",
      email: "Tu dirección de email",
      code: "Código de procedimiento (ej. CABELLO, DIENTES, PECHO)",
      button: "Iniciar consulta",
      thanks: "¡Gracias!",
      contact: "Te contactaremos en",
      ref: "Código de referencia"
    },
    footer: {
      contact: "Contacto"
    }
  },
  de: {
    flag: "🇩🇪",
    name: "Deutsch",
    hero: {
      title: "METAMORPH BEAUTY",
      subtitle: "Ihre Transformation beginnt hier"
    },
    about: {
      title: "Über uns",
      text: "Metamorph Beauty ist eine Premium-Marke, die sich auf die umfassende Organisation von ästhetischen und rekonstruktiven Eingriffen spezialisiert hat. Unsere Mission ist es, höchste Sicherheitsstandards, vollständige Transparenz und auf individuelle Bedürfnisse zugeschnittene Betreuung zu gewährleisten. Wir arbeiten ausschließlich mit international zertifizierten Kliniken zusammen und bieten Zugang zu den neuesten Technologien und den besten Spezialisten der Welt."
    },
    services: {
      title: "Unsere Premium-Dienstleistungen",
      hair: {
        title: "Haartransplantation",
        text: "Fortschrittliche FUE-, Saphir-FUE-, DHI-Methoden und Haarlinienrekonstruktion. Natürlicher Effekt und dauerhafte Ergebnisse.",
        items: ["FUE-Methode", "Saphir FUE", "DHI-Methode", "Haarlinien-Rekonstruktion", "Barttransplantation", "Augenbrauentransplantation"]
      },
      dental: {
        title: "Ästhetische Zahnmedizin",
        text: "Premium-Veneers, Titan-Implantate, komplette Hollywood-Smile-Rekonstruktionen. Perfektes Lächeln in Reichweite.",
        items: ["Hollywood Smile", "Zahnveneers", "Zahnimplantate", "Zahnaufhellung", "Zahnkronen", "Smile Design"]
      },
      plastic: {
        title: "Plastische Chirurgie",
        text: "Ästhetische und rekonstruktive Eingriffe auf höchstem Niveau — Brust, Körper, Gesicht. Diskretion und Professionalität.",
        categories: {
          breast: {
            title: "Brustästhetik",
            items: ["Brustvergrößerung", "Brustverkleinerung", "Bruststraffung", "Brust-Lipofilling", "Gynäkomastie"]
          },
          body: {
            title: "Körperästhetik",
            items: ["Bauchdeckenstraffung", "Fettabsaugung", "Armstraffung", "Oberschenkelstraffung", "Mommy Makeover", "Bauchmuskel-Modellierung"]
          },
          face: {
            title: "Gesichtsästhetik",
            items: ["Nasenkorrektur", "Facelifting", "Lidstraffung", "Halsstraffung", "Wangenreduktion", "Ohrenkorrektur"]
          },
          butt: {
            title: "Gesäßästhetik",
            items: ["Brazilian Butt Lift", "Gesäßstraffung", "Gesäßimplantate"]
          }
        }
      }
    },
    why: {
      title: "Warum wir?",
      certified: "Zertifizierte Kliniken",
      care: "Pflegebetreuung",
      vip: "Transfers & Unterkunft",
      support: "Nachsorge"
    },
    form: {
      title: "Premium-Beratung buchen",
      subtitle: "Geben Sie Ihre E-Mail und einen Code ein, der den gewünschten Eingriff angibt. Detaillierte Informationen werden nur nach individueller Beratung bereitgestellt.",
      email: "Ihre E-Mail-Adresse",
      code: "Eingriffscode (z.B. HAARE, ZÄHNE, BRUST)",
      button: "Beratung starten",
      thanks: "Vielen Dank!",
      contact: "Wir werden Sie kontaktieren unter",
      ref: "Referenzcode"
    },
    footer: {
      contact: "Kontakt"
    }
  },
  pl: {
    flag: "🇵🇱",
    name: "Polski",
    hero: {
      title: "METAMORPH BEAUTY",
      subtitle: "Twoja transformacja zaczyna się tutaj"
    },
    about: {
      title: "O nas",
      text: "Metamorph Beauty to marka premium zajmująca się kompleksową organizacją zabiegów estetycznych i rekonstrukcyjnych. Naszą misją jest zapewnienie najwyższych standardów bezpieczeństwa, pełnej transparentności oraz opieki dopasowanej do indywidualnych potrzeb. Współpracujemy wyłącznie z klinikami o międzynarodowych certyfikacjach, oferując dostęp do najnowszych technologii i najlepszych specjalistów na świecie."
    },
    services: {
      title: "Nasze usługi premium",
      hair: {
        title: "Transplantacja włosów",
        text: "Zaawansowane metody FUE, Saphire FUE, DHI i rekonstrukcja linii włosów. Naturalny efekt i trwałe rezultaty.",
        items: ["Metoda FUE", "Sapphire FUE", "Metoda DHI", "Rekonstrukcja linii", "Przeszczep brody", "Przeszczep brwi"]
      },
      dental: {
        title: "Stomatologia estetyczna",
        text: "Licówki premium, implanty tytanowe, pełne rekonstrukcje uśmiechu Hollywood Smile. Perfekcyjny uśmiech w zasięgu ręki.",
        items: ["Hollywood Smile", "Licówki", "Implanty", "Wybielanie", "Korony", "Projektowanie uśmiechu"]
      },
      plastic: {
        title: "Chirurgia plastyczna",
        text: "Zabiegi estetyczne i rekonstrukcyjne na najwyższym poziomie — piersi, ciało, twarz. Dyskrecja i profesjonalizm.",
        categories: {
          breast: {
            title: "Estetyka piersi",
            items: ["Powiększanie piersi", "Redukcja piersi", "Lifting piersi", "Lipofilling piersi", "Ginekomastia"]
          },
          body: {
            title: "Estetyka ciała",
            items: ["Abdominoplastyka", "Liposukcja", "Lifting ramion", "Lifting ud", "Mommy Makeover", "Rzeźbienie brzucha"]
          },
          face: {
            title: "Estetyka twarzy",
            items: ["Rhinoplastyka", "Lifting twarzy", "Plastyka powiek", "Lifting szyi", "Bichektomia", "Korekta uszu"]
          },
          butt: {
            title: "Estetyka pośladków",
            items: ["Brazilian Butt Lift", "Lifting pośladków", "Implanty pośladków"]
          }
        }
      }
    },
    why: {
      title: "Dlaczego my?",
      certified: "Certyfikowane kliniki",
      care: "Opieka pielęgniarska",
      vip: "Transfery i zakwaterowanie",
      support: "Wsparcie po zabiegu"
    },
    form: {
      title: "Umów konsultację premium",
      subtitle: "Wpisz email oraz kod określający, jaki zabieg Cię interesuje. Szczegółowe informacje udostępniamy tylko po indywidualnej konsultacji.",
      email: "Twój adres email",
      code: "Kod zabiegu (np. WŁOSY, ZĘBY, PIERSI)",
      button: "Rozpocznij konsultację",
      thanks: "Dziękujemy!",
      contact: "Skontaktujemy się z Tobą na",
      ref: "Kod zgłoszenia"
    },
    footer: {
      contact: "Kontakt"
    }
  },
  ru: {
    flag: "🇷🇺",
    name: "Русский",
    hero: {
      title: "METAMORPH BEAUTY",
      subtitle: "Ваша трансформация начинается здесь"
    },
    about: {
      title: "О нас",
      text: "Metamorph Beauty — это премиум-бренд, специализирующийся на комплексной организации эстетических и реконструктивных процедур. Наша миссия — обеспечить высочайшие стандарты безопасности, полную прозрачность и индивидуальный подход к каждому клиенту. Мы работаем исключительно с международно сертифицированными клиниками, предлагая доступ к новейшим технологиям и лучшим специалистам мира."
    },
    services: {
      title: "Наши премиум-услуги",
      hair: {
        title: "Пересадка волос",
        text: "Передовые методы FUE, Sapphire FUE, DHI и реконструкция линии роста волос. Естественный эффект и долговременные результаты.",
        items: ["Метод FUE", "Sapphire FUE", "Метод DHI", "Реконструкция линии", "Пересадка бороды", "Пересадка бровей"]
      },
      dental: {
        title: "Эстетическая стоматология",
        text: "Премиум-виниры, титановые импланты, полная реконструкция улыбки Hollywood Smile. Идеальная улыбка в пределах досягаемости.",
        items: ["Hollywood Smile", "Виниры", "Импланты", "Отбеливание", "Коронки", "Дизайн улыбки"]
      },
      plastic: {
        title: "Пластическая хирургия",
        text: "Эстетические и реконструктивные процедуры на высшем уровне — грудь, тело, лицо. Конфиденциальность и профессионализм.",
        categories: {
          breast: {
            title: "Эстетика груди",
            items: ["Увеличение груди", "Уменьшение груди", "Подтяжка груди", "Липофилинг груди", "Гинекомастия"]
          },
          body: {
            title: "Эстетика тела",
            items: ["Абдоминопластика", "Липосакция", "Подтяжка рук", "Подтяжка бёдер", "Mommy Makeover", "Моделирование пресса"]
          },
          face: {
            title: "Эстетика лица",
            items: ["Ринопластика", "Подтяжка лица", "Блефаропластика", "Подтяжка шеи", "Бишектомия", "Коррекция ушей"]
          },
          butt: {
            title: "Эстетика ягодиц",
            items: ["Brazilian Butt Lift", "Подтяжка ягодиц", "Импланты ягодиц"]
          }
        }
      }
    },
    why: {
      title: "Почему мы?",
      certified: "Сертифицированные клиники",
      care: "Медицинский уход",
      vip: "Трансферы и проживание",
      support: "Поддержка после процедуры"
    },
    form: {
      title: "Записаться на премиум-консультацию",
      subtitle: "Введите email и код процедуры, которая вас интересует. Подробная информация предоставляется только после индивидуальной консультации.",
      email: "Ваш email адрес",
      code: "Код процедуры (напр. ВОЛОСЫ, ЗУБЫ, ГРУДЬ)",
      button: "Начать консультацию",
      thanks: "Спасибо!",
      contact: "Мы свяжемся с вами по адресу",
      ref: "Код заявки"
    },
    footer: {
      contact: "Контакт"
    }
  }
};

const languages = ["en", "es", "de", "pl", "ru"];

export default function MetamorphBeautyPremium() {
  const [lang, setLang] = useState("en");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const t = translations[lang];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const response = await fetch("https://formspree.io/f/meoyeggp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, language: lang })
      });
      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error(error);
    }
    setSending(false);
  };


  return (
    <div className="min-h-screen bg-[#F5F0FA] flex flex-col items-center p-0">

      {/* LANGUAGE SELECTOR - FIXED TOP */}
      <div className="w-full bg-[#5D4E6D] py-2 px-6">
        <div className="max-w-6xl mx-auto flex justify-end">
          <div className="relative">
            <button 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition"
            >
              <span className="text-2xl">{t.flag}</span>
              <span className="text-white text-sm">{t.name}</span>
              <svg className={`w-4 h-4 text-white transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {langMenuOpen && (
              <div className="absolute right-0 mt-2 bg-white rounded-xl shadow-2xl overflow-hidden z-50 min-w-[160px]">
                {languages.map((langCode) => (
                  <button
                    key={langCode}
                    onClick={() => {
                      setLang(langCode);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0FA] transition ${lang === langCode ? 'bg-[#F5F0FA]' : ''}`}
                  >
                    <span className="text-2xl">{translations[langCode].flag}</span>
                    <span className="text-[#5D4E6D] text-sm font-medium">{translations[langCode].name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section
        className="w-full py-20 px-6 text-center relative"
        style={{
          backgroundImage: "url('/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-[#C9B8D9]/70"></div>
        <div className="relative z-10">
          <img
            src="/logo.png"
            alt="Metamorph Beauty Logo"
            className="mx-auto mb-6 w-52 h-auto"
          />
          <h1 className="text-5xl font-light tracking-wide text-[#C5A028]">
            {t.hero.title}
          </h1>
          <p className="text-[#5D4E6D] mt-4 text-xl font-light">
            {t.hero.subtitle}
          </p>
        </div>
      </section>

      {/* O NAS */}
      <section className="max-w-4xl mt-20 text-center px-6">
        <h2 className="text-4xl font-light mb-8 text-[#5D4E6D] tracking-wide">
          {t.about.title}
        </h2>
        <p className="text-[#6B5B7A] text-lg leading-relaxed">
          {t.about.text}
        </p>
      </section>

      {/* USŁUGI */}
      <section className="max-w-6xl mt-20 px-6">
        <h2 className="text-4xl font-light mb-12 text-center text-[#5D4E6D] tracking-wide">
          {t.services.title}
        </h2>
        <div className="grid gap-10 md:grid-cols-3">

          {/* Karta 1 - Hair Transplant */}
          <div
            className="relative p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-[#C5A028] overflow-hidden"
            style={{
              backgroundImage: "url('/hair-transplant-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <div className="absolute inset-0 bg-white/85"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-[#C9B8D9] rounded-full flex items-center justify-center mb-4">
                <span className="text-[#C5A028] text-2xl">✦</span>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-[#C5A028]">
                {t.services.hair.title}
              </h3>
              <p className="text-[#6B5B7A] text-sm leading-relaxed mb-4">
                {t.services.hair.text}
              </p>
              <ul className="space-y-1">
                {t.services.hair.items.map((item, idx) => (
                  <li key={idx} className="text-[#5D4E6D] text-sm flex items-center gap-2">
                    <span className="text-[#C5A028] text-xs">●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Karta 2 - Aesthetic Dentistry */}
          <div
            className="relative p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-[#C5A028] overflow-hidden"
            style={{
              backgroundImage: "url('/hair-transplant-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <div className="absolute inset-0 bg-white/85"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-[#C9B8D9] rounded-full flex items-center justify-center mb-4">
                <span className="text-[#C5A028] text-2xl">✦</span>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-[#C5A028]">
                {t.services.dental.title}
              </h3>
              <p className="text-[#6B5B7A] text-sm leading-relaxed mb-4">
                {t.services.dental.text}
              </p>
              <ul className="space-y-1">
                {t.services.dental.items.map((item, idx) => (
                  <li key={idx} className="text-[#5D4E6D] text-sm flex items-center gap-2">
                    <span className="text-[#C5A028] text-xs">●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Karta 3 - Plastic Surgery */}
          <div
            className="relative p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-[#C5A028] overflow-hidden"
            style={{
              backgroundImage: "url('/hair-transplant-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <div className="absolute inset-0 bg-white/85"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-[#C9B8D9] rounded-full flex items-center justify-center mb-4">
                <span className="text-[#C5A028] text-2xl">✦</span>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-[#C5A028]">
                {t.services.plastic.title}
              </h3>
              <p className="text-[#6B5B7A] text-sm leading-relaxed mb-4">
                {t.services.plastic.text}
              </p>
              <div className="space-y-3">
                {Object.values(t.services.plastic.categories).map((category, idx) => (
                  <div key={idx}>
                    <h4 className="text-[#5D4E6D] font-semibold text-sm mb-1">{category.title}</h4>
                    <ul className="space-y-0.5">
                      {category.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="text-[#6B5B7A] text-xs flex items-center gap-2">
                          <span className="text-[#C5A028] text-xs">●</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* DLACZEGO MY */}
      <section className="w-full bg-[#C9B8D9] mt-24 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light mb-10 text-[#5D4E6D] tracking-wide">
            {t.why.title}
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-[#C5A028] mb-2">100%</div>
              <p className="text-[#5D4E6D]">{t.why.certified}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#C5A028] mb-2">24/7</div>
              <p className="text-[#5D4E6D]">{t.why.care}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#C5A028] mb-2">VIP</div>
              <p className="text-[#5D4E6D]">{t.why.vip}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#C5A028] mb-2">∞</div>
              <p className="text-[#5D4E6D]">{t.why.support}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULARZ KONSULTACJI */}
      <section className="max-w-md w-full bg-white shadow-2xl rounded-2xl p-8 mt-24 mb-20 mx-4 border-t-4 border-[#C5A028]">
        <h2 className="text-3xl font-light text-center mb-4 text-[#5D4E6D] tracking-wide">
          {t.form.title}
        </h2>
        <p className="text-[#6B5B7A] text-center mb-6 text-sm">
          {t.form.subtitle}
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="grid gap-4">
            <input
              type="email"
              className="p-4 rounded-xl border border-[#C9B8D9] focus:border-[#C5A028] focus:outline-none focus:ring-2 focus:ring-[#C5A028]/20 transition"
              placeholder={t.form.email}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="text"
              className="p-4 rounded-xl border border-[#C9B8D9] focus:border-[#C5A028] focus:outline-none focus:ring-2 focus:ring-[#C5A028]/20 transition"
              placeholder={t.form.code}
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

            <button 
              type="submit"
              className="bg-gradient-to-r from-[#C5A028] to-[#D4AF37] text-white p-4 rounded-xl hover:from-[#B8930F] hover:to-[#C5A028] transition-all duration-300 font-semibold tracking-wide shadow-lg hover:shadow-xl"
            >
              {t.form.button}
            </button>
          </form>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-[#C9B8D9] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[#C5A028] text-3xl">✓</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-[#C5A028]">{t.form.thanks}</h3>
            <p className="text-[#6B5B7A]">
              {t.form.contact} <span className="font-medium">{email}</span>.
            </p>
            <p className="text-[#8B7A9A] mt-2 text-sm">{t.form.ref}: {code}</p>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#5D4E6D] text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <img
            src="/logo.png"
            alt="Metamorph Beauty"
            className="mx-auto mb-4 w-32 h-auto opacity-80"
          />
          <p className="text-sm opacity-70 mb-4">Metamorph Beauty © 2025</p>
          <p className="text-sm">
            {t.footer.contact}:{" "}
            <a 
              className="text-[#D4AF37] hover:text-[#E5C048] transition" 
              href="mailto:contact@metamorphbeauty.com"
            >
              contact@metamorphbeauty.com
            </a>
          </p>
          <div className="mt-6 flex justify-center gap-6">
            <a href="#" className="text-white/60 hover:text-[#D4AF37] transition">Instagram</a>
            <a href="#" className="text-white/60 hover:text-[#D4AF37] transition">Facebook</a>
            <a href="#" className="text-white/60 hover:text-[#D4AF37] transition">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
