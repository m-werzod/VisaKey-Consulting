// Til bo'yicha tarjima matnlari
const translations = {
  uz: {
    mainTitle: "VisaKey Consulting",
    heroTitle: "Amerikada O‘qish va Grantlar uchun Yo‘l Oching!",
    heroSubtitle:
      "100% gacha grant yutish imkoniyati! Agar universitetga kira olmasangiz, pulingiz 100% qaytariladi.<br/>" +
      "Amerikaga vizaga yordam va to‘liq konsultatsiya – ipidan ignasigacha!",
    ctaBtn: "Murojaat Qilish",
    servicesTitle: "Xizmatlarimiz",
    servicesList: [
      "Amerikaga talaba vizasi olishda to‘liq yordam",
      "100% gacha grant yutish imkoniyati",
      "Universitet tanlash va hujjat topshirish",
      "Viza suhbati uchun tayyorlov",
      "Sifatli maslahat va mentorlik",
      "100% pulni qaytarish kafolati (universitetga kira olmasangiz)"
    ],
    contactsTitle: "Kontaktlar",
    registerTitle: "Ro‘yxatdan o‘tish",
    regForm: {
      name: "Ismingiz",
      phone: "Telefon raqamingiz",
      telegram: "Telegram username",
      message: "Qo‘shimcha savollaringiz",
      submit: "Yuborish"
    },
    formSuccess: "Ma'lumotlaringiz muvaffaqiyatli yuborildi! Tez orada bog'lanamiz.",
    formError: "Xatolik yuz berdi. Qayta urinib ko‘ring."
  },
  ru: {
    mainTitle: "VisaKey Consulting",
    heroTitle: "Откройте путь к учебе и грантам в Америке!",
    heroSubtitle:
      "Возможность выиграть грант до 100%! Если вы не поступите в университет, деньги возвращаются 100%.<br/>" +
      "Помощь с визой в США и полная консультация – от А до Я!",
    ctaBtn: "Связаться",
    servicesTitle: "Наши услуги",
    servicesList: [
      "Полная поддержка в получении студенческой визы в США",
      "Возможность выиграть грант до 100%",
      "Выбор университета и подача документов",
      "Подготовка к визовому собеседованию",
      "Качественные консультации и менторство",
      "100% возврат денег (если не поступите в университет)"
    ],
    contactsTitle: "Контакты",
    registerTitle: "Регистрация",
    regForm: {
      name: "Ваше имя",
      phone: "Ваш телефон",
      telegram: "Telegram username",
      message: "Ваши дополнительные вопросы",
      submit: "Отправить"
    },
    formSuccess: "Ваши данные успешно отправлены! Мы скоро свяжемся.",
    formError: "Произошла ошибка. Попробуйте еще раз."
  }
};

function setLanguage(lang) {
  document.getElementById('main-title').innerText = translations[lang].mainTitle;
  document.getElementById('hero-title').innerText = translations[lang].heroTitle;
  document.getElementById('hero-subtitle').innerHTML = translations[lang].heroSubtitle;
  document.getElementById('cta-btn').innerText = translations[lang].ctaBtn;
  document.getElementById('services-title').innerText = translations[lang].servicesTitle;
  document.getElementById('contacts-title').innerText = translations[lang].contactsTitle;
  document.getElementById('register-title').innerText = translations[lang].registerTitle;
  // Services List
  const servicesList = document.getElementById('services-list');
  servicesList.innerHTML = "";
  translations[lang].servicesList.forEach(item => {
    const li = document.createElement('li');
    li.innerText = item;
    servicesList.appendChild(li);
  });
  // Register Form
  const regForm = document.getElementById('reg-form');
  regForm.name.placeholder = translations[lang].regForm.name;
  regForm.phone.placeholder = translations[lang].regForm.phone;
  regForm.telegram.placeholder = translations[lang].regForm.telegram;
  regForm.message.placeholder = translations[lang].regForm.message;
  regForm.querySelector('button').innerText = translations[lang].regForm.submit;
}
window.setLanguage = setLanguage;

// Welcome audio
window.addEventListener('DOMContentLoaded', function() {
  const audio = document.getElementById('welcome-audio');
  setTimeout(() => {
    audio.play().catch(() => {});
  }, 400);
});

// CTA scroll
function scrollToForm() {
  document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
}
window.scrollToForm = scrollToForm;

// Form submission: send to Telegram
async function submitForm(evt) {
  evt.preventDefault();
  const form = evt.target;
  const name = form.name.value;
  const phone = form.phone.value;
  const telegram = form.telegram.value;
  const message = form.message.value;

  const text = 
    `Yangi ro‘yxatdan o‘tish:\n` +
    `Ismi: ${name}\nTelefon: ${phone}\nTelegram: ${telegram}\nSavollar: ${message}`;

  // TEZKOR: TELEGRAM BOT API orqali sizning telegramingizga yuborish
  // Quyidagi TOKEN va CHAT_ID ni o'zingizning botingizga qarab almashtiring
  const TOKEN = "YOUR_BOT_TOKEN";
  const CHAT_ID = "YOUR_CHAT_ID";
  const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text
      })
    });
    if (res.ok) {
      document.getElementById('form-result').innerText = translations['uz'].formSuccess;
      form.reset();
    } else throw new Error();
  } catch {
    document.getElementById('form-result').innerText = translations['uz'].formError;
  }
  return false;
}
window.submitForm = submitForm;