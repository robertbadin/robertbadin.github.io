// ===============================================
//  НАСТРОЙКИ САЙТА — меняйте текст в кавычках
// ===============================================

window.SITE = {
  // Имя крупно на главном экране
  name: "Роберт Бадин",

  // Толщина букв имени на главном экране: 300 — тонко, 400, 700 — жирно
  nameWeight: 700,

  // Кнопка по центру вверху, ведёт к форме заявки
  quickButton: "Быстрая заявка",

  // Эффект на главном экране (буквы имени увеличиваются при прокрутке).
  // true — работает на всех устройствах, даже если в Windows выключена анимация
  // false — отключается у тех, кто выключил анимацию в системе
  heroEffect: true,

  // Тексты блока «Оставить заявку»
  requestNote: "Вы можете уточнить детали будущей съёмки",
  detailsPlaceholder: "Какая съёмка, дата, место, сколько человек — всё, что важно",
  contactLabel: "Как с вами связаться",
  contactPlaceholder: "Телефон или Instagram",
  sendNote: "Иногда заявка отправляется долго — пожалуйста, подождите.",

  // Текст рядом с заголовком «Контакты»
  contactNote: "Можно сразу позвонить или написать.",

  // Заявки отправляет сервис Web3Forms на почту badinrobert@mail.ru.
  // Это ключ формы из web3forms.com — он не секретный, его можно держать в коде
  web3formsKey: "4edc8fcb-d47c-4620-9d56-f2f3c63ad4d2",

  // Пункты для быстрого выбора в заявке (можно отметить несколько).
  // Можно менять, добавлять и удалять строки
  services: [
    "Свадебная съёмка",
    "Портретная съёмка",
    "Семейная съёмка",
    "Съёмка Reels",
    "Видеоосвещение ивентов"
  ],

  // Контакты. Если какой-то не нужен — оставьте пустые кавычки ""
  phone: "+374 41855700",
  whatsapp: "37441855700",     // только цифры, без +
  telegram: "",                // без @
  instagram: "whatsap_doc",       // без @
  email: "",

  // ===== Английская версия сайта (кнопка EN вверху справа) =====
  // Здесь те же тексты на английском. Контакты и ключ формы общие — их не дублируем
  en: {
    name: "Robert Badin",
    quickButton: "Quick request",
    requestNote: "Tell me the details of your upcoming shoot",
    detailsPlaceholder: "Type of shoot, date, place, number of people — anything that matters",
    contactLabel: "How can I reach you",
    contactPlaceholder: "Phone or Instagram",
    sendNote: "Sending can sometimes take a while — please wait.",
    contactNote: "Feel free to call or message me directly.",
    services: [
      "Wedding photography",
      "Portrait photography",
      "Family photography",
      "Reels shooting",
      "Event video coverage"
    ]
  }
};
