import type { Locale } from '../types/portfolio'

export const languageNames: Record<Locale, string> = {en: 'English', kk: 'Қазақша', ru: 'Русский', nl: 'Nederlands'}

const en = {
  skip:'Skip to content', menu:'Menu', close:'Close', explore:'Explore', language:'Language', theme:'Color theme',
  dark:'Dark mode', light:'Light mode', top:'Back to top', title:'Information Systems student', subtitle:'Software development & information systems',
  role:'KBTU · Information Systems', viewWork:'Explore projects', about:'About me', selected:'Selected work', overview:'Education & practice',
  activities:'University life', contact:'Get in touch', contactLead:'For questions about this portfolio or opportunities to collaborate.',
  projectEmpty:'No projects have been published yet.', noResults:'No projects match this category.',
  all:'All categories', filter:'Project category', openProject:'View project', projects:'All projects', technologies:'Technologies',
  contribution:'My contribution', source:'View source', demo:'Live demo', gallery:'Gallery', galleryPending:'University event photography will appear here when approved.',
  story:'My path into technology', school:'Mathematics and physics', current:'Current studies', interests:'Interests',
  semesters:'Semester', moreCourses:'Additional courses', academic:'Academic timeline', courses:'Courses',
  learning:'Learning and practice', plansEmpty:'Study and career plans will appear here when they are ready to share.',
  university:'University', highSchool:'High school', awards:'Recognition', award:'Rector’s Letter of Appreciation',
  collection:'Portfolio', activityName:'KBTU Choice', details:'Project details', notFound:'Page not found', goHome:'Return home',
  privacy:'Privacy policy', policyDraft:'This policy describes the planned contact service. This preview does not accept or store messages.',
  unavailable:'Message delivery is unavailable in this preview. You can check the form fields locally.',
  preview:'Check form', send:'Send message', sending:'Sending…', checkPassed:'The fields are valid. No message was sent.',
  success:'Your message was accepted.', serverError:'The service could not confirm delivery. Please try again later.',
  fixErrors:'Check the highlighted fields.', name:'Name', email:'Reply email', subject:'Subject', message:'Message',
  required:'Enter a value.', invalidEmail:'Enter a valid email address.', length:'Use {min}–{max} characters.',
  formHint:'Use 10–2,000 characters and avoid sensitive information.',
}
type Copy = typeof en
const kk: Copy = {
  skip:'Негізгі мазмұнға өту',menu:'Мәзір',close:'Жабу',explore:'Бөлімдер',language:'Тіл',theme:'Түс тақырыбы',dark:'Қараңғы режим',light:'Жарық режим',top:'Жоғарыға',
  title:'Ақпараттық жүйелер мамандығының студенті',subtitle:'Бағдарламалық жасақтама және ақпараттық жүйелер',role:'ҚБТУ · Ақпараттық жүйелер',viewWork:'Жобаларды қарау',about:'Өзім туралы',selected:'Таңдаулы жобалар',overview:'Білім және тәжірибе',
  activities:'Университет өмірі',contact:'Байланысу',contactLead:'Портфолио туралы сұрақтар мен ынтымақтастық ұсыныстары үшін.',
  projectEmpty:'Әзірге жарияланған жобалар жоқ.',noResults:'Бұл санатқа сәйкес жобалар жоқ.',all:'Барлық санат',filter:'Жоба санаты',openProject:'Жобаны қарау',projects:'Барлық жобалар',technologies:'Технологиялар',contribution:'Менің үлесім',source:'Бастапқы код',demo:'Демо нұсқа',
  gallery:'Галерея',galleryPending:'Университет іс-шараларының фотолары мақұлданғаннан кейін қосылады.',story:'Технологияға келу жолым',school:'Математика және физика',current:'Қазіргі оқуым',interests:'Қызығушылықтар',
  semesters:'Семестр',moreCourses:'Қосымша пәндер',academic:'Оқу жолы',courses:'Пәндер',learning:'Оқу және тәжірибе',plansEmpty:'Оқу және мансап жоспарларым жариялауға дайын болғанда осында қосылады.',university:'Университет',highSchool:'Мектеп',
  awards:'Марапат',award:'Ректордың алғыс хаты',collection:'Портфолио',activityName:'KBTU Choice',details:'Жоба туралы',notFound:'Бет табылмады',goHome:'Басты бетке қайту',
  privacy:'Құпиялық саясаты',policyDraft:'Бұл саясат жоспарланған байланыс қызметін сипаттайды. Алдын ала нұсқа хабарламаларды қабылдамайды және сақтамайды.',
  unavailable:'Бұл нұсқада хабарлама жіберу қолжетімсіз. Өрістерді осы бетте тексеруге болады.',preview:'Өрістерді тексеру',send:'Хабарлама жіберу',sending:'Жіберіліп жатыр…',checkPassed:'Өрістер дұрыс толтырылған. Хабарлама жіберілген жоқ.',
  success:'Хабарламаңыз қабылданды.',serverError:'Қызмет хабарламаның қабылданғанын растай алмады. Кейінірек қайталап көріңіз.',fixErrors:'Белгіленген өрістерді тексеріңіз.',name:'Аты',email:'Жауап алатын электрондық пошта',subject:'Тақырып',message:'Хабарлама',
  required:'Мән енгізіңіз.',invalidEmail:'Жарамды электрондық пошта мекенжайын енгізіңіз.',length:'{min}–{max} таңба енгізіңіз.',formHint:'10–2 000 таңба қолданыңыз және құпия ақпаратты жазбаңыз.',
}
const ru: Copy = {
  skip:'Перейти к содержанию',menu:'Меню',close:'Закрыть',explore:'Разделы',language:'Язык',theme:'Цветовая тема',dark:'Тёмная тема',light:'Светлая тема',top:'Наверх',
  title:'Студентка специальности «Информационные системы»',subtitle:'Разработка ПО и информационные системы',role:'КБТУ · Информационные системы',viewWork:'Смотреть проекты',about:'Обо мне',selected:'Избранные проекты',overview:'Учёба и практика',
  activities:'Университетская жизнь',contact:'Связаться',contactLead:'Для вопросов о портфолио и предложений о сотрудничестве.',
  projectEmpty:'Проекты пока не опубликованы.',noResults:'В этой категории нет проектов.',all:'Все категории',filter:'Категория проекта',openProject:'Смотреть проект',projects:'Все проекты',technologies:'Технологии',contribution:'Мой вклад',source:'Исходный код',demo:'Демо',
  gallery:'Галерея',galleryPending:'Фотографии университетских мероприятий появятся после согласования.',story:'Мой путь в технологии',school:'Математика и физика',current:'Текущая учёба',interests:'Интересы',
  semesters:'Семестр',moreCourses:'Дополнительные дисциплины',academic:'Образовательный путь',courses:'Дисциплины',learning:'Учёба и практика',plansEmpty:'Планы на учёбу и карьеру появятся, когда будут готовы к публикации.',university:'Университет',highSchool:'Школа',
  awards:'Признание',award:'Благодарственное письмо ректора',collection:'Портфолио',activityName:'KBTU Choice',details:'О проекте',notFound:'Страница не найдена',goHome:'На главную',
  privacy:'Политика конфиденциальности',policyDraft:'Эта политика описывает будущую службу связи. В предварительной версии сообщения не принимаются и не хранятся.',
  unavailable:'Отправка в предварительной версии недоступна. Можно проверить поля формы прямо на странице.',preview:'Проверить поля',send:'Отправить сообщение',sending:'Отправка…',checkPassed:'Поля заполнены верно. Сообщение не отправлено.',
  success:'Ваше сообщение принято.',serverError:'Сервис не подтвердил доставку. Попробуйте позже.',fixErrors:'Проверьте выделенные поля.',name:'Имя',email:'Почта для ответа',subject:'Тема',message:'Сообщение',
  required:'Введите значение.',invalidEmail:'Введите действительный адрес электронной почты.',length:'Введите от {min} до {max} символов.',formHint:'Введите 10–2 000 символов. Избегайте конфиденциальных сведений.',
}
const nl: Copy = {
  skip:'Naar de inhoud',menu:'Menu',close:'Sluiten',explore:'Meer',language:'Taal',theme:'Kleurthema',dark:'Donkere modus',light:'Lichte modus',top:'Naar boven',
  title:'Student Informatiesystemen',subtitle:'Softwareontwikkeling en informatiesystemen',role:'KBTU · Informatiesystemen',viewWork:'Bekijk projecten',about:'Over mij',selected:'Uitgelichte projecten',overview:'Studie en praktijk',
  activities:'Universitair leven',contact:'Neem contact op',contactLead:'Voor vragen over dit portfolio en voorstellen voor samenwerking.',
  projectEmpty:'Er zijn nog geen projecten gepubliceerd.',noResults:'Er zijn geen projecten in deze categorie.',all:'Alle categorieën',filter:'Projectcategorie',openProject:'Bekijk project',projects:'Alle projecten',technologies:'Technologieën',contribution:'Mijn bijdrage',source:'Broncode bekijken',demo:'Live demo',
  gallery:'Galerij',galleryPending:'Foto’s van universiteitsevenementen verschijnen hier na goedkeuring.',story:'Mijn weg naar technologie',school:'Wiskunde en natuurkunde',current:'Huidige opleiding',interests:'Interesses',
  semesters:'Semester',moreCourses:'Aanvullende vakken',academic:'Opleidingstraject',courses:'Vakken',learning:'Leren en oefenen',plansEmpty:'Mijn studie- en loopbaanplannen verschijnen hier zodra ik ze kan delen.',university:'Universiteit',highSchool:'Middelbare school',
  awards:'Erkenning',award:'Dankbrief van de rector',collection:'Portfolio',activityName:'KBTU Choice',details:'Projectdetails',notFound:'Pagina niet gevonden',goHome:'Terug naar home',
  privacy:'Privacyverklaring',policyDraft:'Deze verklaring beschrijft de geplande contactdienst. In deze preview worden geen berichten ontvangen of opgeslagen.',
  unavailable:'Berichten versturen is niet mogelijk in deze preview. Je kunt de velden hier wel controleren.',preview:'Controleer velden',send:'Bericht versturen',sending:'Bezig met versturen…',checkPassed:'De velden zijn geldig. Er is geen bericht verstuurd.',
  success:'Je bericht is geaccepteerd.',serverError:'De dienst kon de bezorging niet bevestigen. Probeer het later opnieuw.',fixErrors:'Controleer de gemarkeerde velden.',name:'Naam',email:'E-mailadres voor reactie',subject:'Onderwerp',message:'Bericht',
  required:'Vul een waarde in.',invalidEmail:'Vul een geldig e-mailadres in.',length:'Gebruik {min}–{max} tekens.',formHint:'Gebruik 10–2.000 tekens en deel geen gevoelige informatie.',
}
export const ui: Record<Locale, Copy> = {en, kk, ru, nl}
