/**
 * The pages of the exams, by the ID of the page. `title` and `description` are for search results: Google
 * shows about 60 letters of the title and 155 of the description. `teachers` are IDs from TEACHERS, and
 * `lessons` are IDs of pages.
 */
export const EXAMS = {
  miasnakan: {
    title: 'Մաթեմատիկայի միասնական քննության պատրաստում | MatExams',
    description:
      'Պատրաստվեք մաթեմատիկայի միասնական քննությանը Երևանում կամ առցանց՝ փորձառու կրկնուսույցների հետ։ Անհատական և խմբային պարապմունքներ, իրականին մոտ թեստեր',
    name: 'Միասնական քննություն',
    heading: 'Մաթեմատիկայի միասնական քննության պատրաստում',
    text: 'Անհատական և խմբային պարապմունքներ փորձառու կրկնուսույցների հետ։ Լրացնում ենք բաց թեմաները և լուծում իրականին մոտ քննական թեստերը',
    note: 'Պարապմունքները Երևանում են և առցանց',
    facts: {
      title: 'Քննության թեստը',
      items: [
        { number: '65', text: 'առաջադրանք' },
        { number: '180', text: 'րոպե' },
        { number: '2', text: 'մակարդակ՝ Ա և Բ' },
        { number: '20', text: 'բալանոց սանդղակ' },
      ],
      note: 'Ըստ 2026 թ. քննությունների թեստերի',
    },
    topics: [
      'Թվեր, տոկոսներ և համեմատություններ',
      'Արտահայտությունների ձևափոխություններ',
      'Հավասարումներ, անհավասարումներ և համակարգեր',
      'Ֆունկցիաներ և ածանցյալ',
      'Եռանկյունաչափություն',
      'Պրոգրեսիաներ և տեքստային խնդիրներ',
      'Հարթաչափություն և տարածաչափություն',
      'Եվ բազում այլ թեմաներ․․․',
    ],
    plan: [
      { name: 'Ստուգում ենք մակարդակը', text: 'Լուծում ենք մի քանի խնդիր տարբեր թեմաներից և տեսնում, թե ինչն է պետք լրացնել' },
      { name: 'Անցնում ենք թեմաները', text: 'Յուրաքանչյուր թեմայից՝ գաղափարը, բանաձևերը և քննության խնդիրների տեսակները' },
      { name: 'Լուծում ենք իրականին մոտ թեստեր', text: '40 թեստ մեր հարթակում՝ ժամաչափով և պատասխանների ձևաթղթով' },
      { name: 'Ուղղում ենք սխալները', text: 'Ամեն թեստից հետո քննարկում ենք սխալները և կրկնում այդ թեմաները' },
    ],
    teachers: ['lilit', 'varuzhan', 'levon'],
    faq: [
      {
        question: 'Ի՞նչ տեսակի առաջադրանքներ կան թեստում',
        answer: 'Ընտրովի պատասխանով, կարճ պատասխանով և պնդումների փնջեր։ Կարճ պատասխանը 0-ից 999 ամբողջ թիվ է, իսկ պնդումների փնջում պետք է որոշել՝ ճի՞շտ է պնդումը, թե՞ սխալ',
      },
      {
        question: 'Պնդումների փնջում արժե՞ գուշակել',
        answer: 'Պետք է զգույշ լինել․ սխալ պատասխանի համար փնջից կես միավոր է հանվում։ «Չգիտեմ» պատասխանի դեպքում միավոր չեք կորցնում',
      },
      {
        question: 'Պարապմունքները անհատակա՞ն են, թե՞ խմբային',
        answer: 'Երկուսն էլ կան։ Անհատական պարապմունքի ծրագիրը կազմվում է տվյալ աշակերտի համար',
      },
      {
        question: 'Որքա՞ն է տևում պարապմունքը',
        answer: 'Անհատական պարապմունքը՝ 1-ից 2 ժամ, խմբայինը՝ 1․5-ից 2 ժամ',
      },
      {
        question: 'Ի՞նչ արժե պարապմունքը',
        answer: 'Գինը կախված է դասի ձևաչափից։ Գրեք մեզ, և կասենք ճշգրիտ գինը',
      },
    ],
    lessons: ['quadratic-equations', 'coordinates-vectors', 'arithmetic-progression'],
  },
  sat: {
    title: 'SAT Math պատրաստում Երևանում և առցանց | MatExams',
    description:
      'SAT-ի մաթեմատիկայի պատրաստում Երևանում կամ առցանց։ Բացատրում ենք հայերեն, հարցերը լուծում անգլերեն։ Անհատական պարապմունքներ և փորձնական թեստեր մեր հարթակում',
    name: 'SAT',
    heading: 'SAT-ի մաթեմատիկայի պատրաստում',
    text: 'Անհատական պարապմունքներ SAT Math բաժնի համար։ Բացատրում ենք հայերեն, իսկ հարցերն ու տերմինները սովորում ենք անգլերեն՝ ինչպես քննության ժամանակ',
    note: 'Պարապմունքները Երևանում են և առցանց',
    facts: {
      title: 'SAT Math բաժինը',
      items: [
        { number: '44', text: 'հարց' },
        { number: '70', text: 'րոպե' },
        { number: '2', text: 'մոդուլ՝ 35-ական րոպե' },
        { number: '800', text: 'առավելագույն միավոր' },
      ],
      note: 'Երկրորդ մոդուլի բարդությունը կախված է առաջինի արդյունքից',
    },
    topics: [
      'Algebra՝ գծային հավասարումներ, ֆունկցիաներ, համակարգեր',
      'Advanced Math՝ քառակուսային, ցուցչային և այլ ոչ գծային ֆունկցիաներ',
      'Problem-Solving and Data Analysis՝ տոկոսներ, հարաբերություններ, վիճակագրություն',
      'Geometry and Trigonometry՝ մակերեսներ, ծավալներ, եռանկյուններ, շրջանագիծ',
    ],
    plan: [
      { name: 'Ստուգում ենք մակարդակը', text: 'Լուծում ենք հարցեր չորս բաժիններից և որոշում, թե որ թեմաներից սկսել' },
      { name: 'Սովորում ենք թեմաները', text: 'Հայերեն բացատրություն, անգլերեն տերմիններ և քննության հարցեր' },
      { name: 'Սովորում ենք խնայել ժամանակը', text: 'Երբ լուծել ձեռքով, երբ օգտվել Desmos գրաֆիկական հաշվիչից' },
      { name: 'Գրում ենք փորձնական թեստեր', text: 'Մեր հարթակում՝ երկու մոդուլով՝ քննության ձևաչափով, և Bluebook-ում՝ SAT-ի պաշտոնական հավելվածում' },
    ],
    teachers: ['levon'],
    faq: [
      {
        question: 'Պե՞տք է լավ իմանալ անգլերեն',
        answer: 'SAT Math-ի համար պետք է հասկանալ խնդրի պայմանը։ Մաթեմատիկական տերմինները սովորում ենք թեմաների հետ միասին',
      },
      {
        question: 'Կարելի՞ է օգտվել հաշվիչից',
        answer: 'Այո՛, ամբողջ Math բաժնում։ Քննության ծրագրում կա նաև Desmos գրաֆիկական հաշվիչը, որը կարող է բավականին հեշտացնել խնդրի լուծումը',
      },
      {
        question: 'Դուք պատրաստո՞ւմ եք նաև Reading and Writing բաժնին',
        answer: 'Ոչ, մենք պատրաստում ենք միայն մաթեմատիկայի բաժնին',
      },
      {
        question: 'SAT, թե՞ ACT',
        answer: 'SAT Math-ում մեկ հարցի համար ավելի շատ ժամանակ կա, իսկ ACT-ում հարցերն ավելի կարճ ժամանակում են լուծվում։ Կարող ենք փորձել երկու քննությունների հարցերից և միասին որոշել',
      },
    ],
    lessons: [],
  },
  act: {
    title: 'ACT Math պատրաստում Երևանում և առցանց | MatExams',
    description:
      'ACT-ի մաթեմատիկայի պատրաստում Երևանում կամ առցանց։ Անհատական պարապմունքներ, հայերեն բացատրություններ, անգլերեն հարցեր և փորձնական թեստեր մեր հարթակում',
    name: 'ACT',
    heading: 'ACT-ի մաթեմատիկայի պատրաստում',
    text: 'Անհատական պարապմունքներ ACT Math բաժնի համար։ Սովորում ենք թեմաները, անգլերեն տերմինները և արագ լուծելու ձևերը, որովհետև ամեն հարցի համար տրվում է քիչ ժամանակ',
    note: 'Պարապմունքները Երևանում են և առցանց',
    facts: {
      title: 'ACT Math բաժինը',
      items: [
        { number: '45', text: 'հարց' },
        { number: '50', text: 'րոպե' },
        { number: '4', text: 'պատասխանի տարբերակ' },
        { number: '36', text: 'առավելագույն միավոր' },
      ],
      note: 'Ըստ ACT-ի նոր ձևաչափի',
    },
    topics: [
      'Թվեր և մեծություններ՝ աստիճաններ, արմատներ, կոմպլեքս թվեր',
      'Հանրահաշիվ՝ հավասարումներ, անհավասարումներ, համակարգեր',
      'Ֆունկցիաներ և գրաֆիկներ',
      'Երկրաչափություն և եռանկյունաչափություն',
      'Վիճակագրություն և հավանականություն',
      'Տոկոսներ, հարաբերություններ, մակերեսներ և ծավալներ',
    ],
    plan: [
      { name: 'Ստուգում ենք մակարդակը', text: 'Լուծում ենք հարցեր բոլոր բաժիններից և տեսնում, թե որտեղ են կորչում միավորները' },
      { name: 'Սովորում ենք թեմաները', text: 'Հայերեն բացատրություն, անգլերեն տերմիններ և քննության հարցեր' },
      { name: 'Մարզում ենք արագությունը', text: 'Միջինը մոտ մեկ րոպե ամեն հարցին․ սովորում ենք, թե որ հարցերը թողնել վերջում' },
      { name: 'Գրում ենք փորձնական թեստեր', text: 'Մեր հարթակում՝ 45 հարց 50 րոպեում՝ քննության ձևաչափով' },
    ],
    teachers: ['levon'],
    faq: [
      {
        question: 'Ինչո՞վ է ACT Math-ը տարբերվում SAT Math-ից',
        answer: 'ACT Math-ում 45 հարց է 50 րոպեում, և բոլորն ունեն պատասխանի տարբերակներ։ SAT Math-ում 44 հարց է 70 րոպեում, և որոշ հարցերի պատասխանը պետք է գրել',
      },
      {
        question: 'Եթե արդեն պատրաստվում եմ SAT-ի, դա կօգնի՞ ACT-ի համար',
        answer: 'Այո՛, թեմաների մեծ մասը նույնն է։ Պետք է լրացնել տարբերվող թեմաները և սովորել ավելի արագ լուծել',
      },
      {
        question: 'Դուք պատրաստո՞ւմ եք նաև մյուս բաժիններին',
        answer: 'Ոչ, մենք պատրաստում ենք միայն մաթեմատիկայի բաժնին',
      },
    ],
    lessons: [],
  },
  'sat-en': {
    title: 'SAT Math Tutor in Yerevan and Online | MatExams',
    description:
      'One-to-one SAT Math tutoring in Yerevan, Armenia, or online. Lessons by topic, our own question bank, and practice tests with two modules, in the format of the SAT.',
    name: 'SAT',
    heading: 'SAT Math tutor in Yerevan and online',
    text: 'One-to-one lessons for the Math section of the SAT. We explain in Armenian, with all questions and terms in English, and you practice on the learning platform that we built ourselves.',
    note: 'Lessons are in Yerevan and online',
    facts: {
      title: 'The SAT Math section',
      items: [
        { number: '44', text: 'questions' },
        { number: '70', text: 'minutes' },
        { number: '2', text: 'modules of 35 minutes' },
        { number: '800', text: 'highest score' },
      ],
      note: 'How hard the second module is depends on your result in the first',
    },
    topics: [
      'Algebra: linear equations, functions and systems',
      'Advanced Math: quadratic, exponential and other nonlinear functions',
      'Problem-Solving and Data Analysis: percents, ratios, statistics',
      'Geometry and Trigonometry: area, volume, triangles, circles',
    ],
    plan: [
      { name: 'We check your level', text: 'You solve questions from all four areas, and we see which topics to start with' },
      { name: 'We learn the topics', text: 'The idea, the formulas, and questions of the kind that the test has' },
      { name: 'We save time', text: 'When to solve by hand, and when to use the Desmos graphing calculator' },
      { name: 'You take practice tests', text: 'On our platform, with two modules, in the format of the test, and in Bluebook, the official SAT app' },
    ],
    teachers: ['levon'],
    faq: [
      {
        question: 'Which language are the lessons in?',
        answer: 'We explain in Armenian. The questions and the math terms are in English, as in the test',
      },
      {
        question: 'Can I use a calculator?',
        answer: 'Yes, in the whole Math section. The test app also has the Desmos graphing calculator, which significantly facilitate finding of the problem solution',
      },
      {
        question: 'Do you also teach Reading and Writing?',
        answer: 'No, we only prepare for the Math section',
      },
      {
        question: 'How long is a lesson, and what does it cost?',
        answer: 'A lesson is 60, 90 or 120 minutes. Write to us, and we will tell you the exact price',
      },
    ],
    lessons: [],
  },
  'act-en': {
    title: 'ACT Math Tutor in Yerevan and Online | MatExams',
    description:
      'One-to-one ACT Math tutoring in Yerevan, Armenia, or online. Lessons by topic, ways to solve faster, and practice tests with 45 questions in 50 minutes.',
    name: 'ACT',
    heading: 'ACT Math tutor in Yerevan and online',
    text: 'One-to-one lessons for the Math section of the ACT. You learn the topics, the English terms, and how to solve quickly, because there is little time for each question.',
    note: 'Lessons are in Yerevan and online',
    facts: {
      title: 'The ACT Math section',
      items: [
        { number: '45', text: 'questions' },
        { number: '50', text: 'minutes' },
        { number: '4', text: 'answer choices' },
        { number: '36', text: 'highest score' },
      ],
      note: 'In the new format of the ACT',
    },
    topics: [
      'Number and quantity: powers, roots, complex numbers',
      'Algebra: equations, inequalities, systems',
      'Functions and graphs',
      'Geometry and trigonometry',
      'Statistics and probability',
      'Percents, ratios, area and volume',
    ],
    plan: [
      { name: 'We check your level', text: 'You solve questions from all areas, and we see where you lose points' },
      { name: 'We learn the topics', text: 'The idea, the formulas, and questions of the kind that the test has' },
      { name: 'We train your speed', text: 'There is about one minute for a question: you learn which ones to leave for the end' },
      { name: 'You take practice tests', text: 'On our platform, with 45 questions in 50 minutes, in the format of the test' },
    ],
    teachers: ['levon'],
    faq: [
      {
        question: 'How is ACT Math different from SAT Math?',
        answer: 'ACT Math has 45 questions in 50 minutes, and all of them have answer choices. SAT Math has 44 questions in 70 minutes, and for some of them you type the answer',
      },
      {
        question: 'I already prepare for the SAT. Does it help?',
        answer: 'Yes, most of the topics are the same. You need to add the topics that are different and learn to solve faster',
      },
      {
        question: 'Which language are the lessons in?',
        answer: 'We explain in Armenian. The questions and the math terms are in English, as in the test',
      },
      {
        question: 'How long is a lesson, and what does it cost?',
        answer: 'A lesson is 60, 90 or 120 minutes. Write to us, and we will tell you the exact price',
      },
    ],
    lessons: [],
  },
};
