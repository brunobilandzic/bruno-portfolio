export const person = {
  name: 'Bruno Bilandžić',
  alternateName: 'Bruno Bilandzic',
  github: 'https://github.com/brunobilandzic',
  email: 'bruno.bilandzic@outlook.com',
};

export const education = {
  master: { hr: 'OSS Kopilica Split', en: 'OSS Kopilica Split' },
  undergraduate: { hr: 'FESB, Sveučilište u Splitu', en: 'FESB, University of Split' },
};

export const locales = ['hr', 'en'];

export const pathFor = (locale, slug) => slug
  ? `/${locale}/projects/${slug}/`
  : `/${locale}/`;

export const certificates = [
  { title: 'The Complete 2021 Web Development Bootcamp', year: 2021, image: '/certificates/web-development-bootcamp.jpg', preview: '/certificates/web-development-bootcamp-preview.webp' },
  { title: 'The Complete Python/PostgreSQL Course 2.0', year: 2020, image: '/certificates/python-postgresql.jpg', preview: '/certificates/python-postgresql-preview.webp' },
  { title: 'React, NodeJS, Express & MongoDB - The MERN Fullstack Guide', year: 2022, image: '/certificates/mern-fullstack.jpg', preview: '/certificates/mern-fullstack-preview.webp' },
  { title: 'Node with React: Fullstack Web Development', year: 2022, image: '/certificates/node-with-react.jpg', preview: '/certificates/node-with-react-preview.webp' },
  { title: 'Build an app with ASPNET Core and Angular from scratch', year: 2021, image: '/certificates/aspnet-angular.jpg', preview: '/certificates/aspnet-angular-preview.webp' },
];

export const technologies = ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'Python', 'C#'];

export const repositories = [
  {
    title: 'Driving School',
    url: `${person.github}/driving-school`,
    technology: 'C#',
    en: 'An application for driving school students, instructors, teachers and examiners.',
    hr: 'Aplikacija za polaznike, instruktore, predavače i ispitivače autoškole.',
  },
  {
    title: 'Blockchain Tracker',
    url: `${person.github}/blockchain_tracker`,
    technology: 'Next.js',
    en: 'A web app for tracking Bitcoin transactions and viewing transactions awaiting confirmation in the mempool.',
    hr: 'Web aplikacija za praćenje Bitcoin transakcija i pregled transakcija koje u mempoolu čekaju potvrdu.',
  },
  {
    title: 'Blog & Social Post Generator',
    url: `${person.github}/post_statuses_gen`,
    technology: 'Python',
    en: 'Scripts that use the OpenAI API to generate blog posts and Facebook updates based on configurable topics.',
    hr: 'Skripte koje putem OpenAI API-ja generiraju blog članke i objave za Facebook prema zadanim temama.',
  },
  {
    title: 'Learn App',
    url: `${person.github}/learn-app`,
    technology: '.NET',
    en: 'An app for students to track learning tasks and organize their courses, lectures and exams.',
    hr: 'Aplikacija u kojoj studenti mogu pratiti zadatke za učenje i organizirati kolegije, predavanja i ispite.',
  },
  {
    title: 'Auth Template',
    url: `${person.github}/auth-template`,
    technology: 'Next.js',
    en: 'A Next.js authentication practice project that uses NextAuth.js and MongoDB.',
    hr: 'Projekt za vježbu autentikacije u Next.js-u uz NextAuth.js i MongoDB.',
  },
];

export const studio = {
  name: 'Pogon Studio',
  url: 'https://www.pogonstudio.hr/',
  projects: [
    { title: 'Vučna služba', url: 'https://vucna-sluzba-deva.vercel.app/', image: '/studio/vucna-sluzba.webp' },
    { title: 'Jana Fizika', url: 'https://instrukcije-iz-fizike.vercel.app/', image: '/studio/jana-fizika.webp' },
  ],
};

export const copy = {
  en: {
    role: 'Software Engineer & Web Developer',
    location: 'Split, Croatia',
    portraitAlt: 'Portrait of Bruno Bilandžić',
    intro: 'I’m a software developer based in Split, Croatia, with a master’s degree in computing. I build full-stack web applications with React and Next.js.',
    identity: 'I’m vegan and I want to share that philosophy with others.',
    seo: {
      title: 'Bruno Bilandžić | Full-Stack Developer in Split',
      description: 'Full-stack developer in Split, Croatia, with a master’s degree in computing. Explore my React and Next.js projects, education and work at Pogon Studio.',
    },
    nav: ['Work', 'About', 'Studio', 'Contact'],
    explore: 'Explore Projects',
    contactCta: 'Get in Touch',
    projects: 'Featured projects',
    caseStudy: 'View project',
    githubWork: 'More on GitHub',
    education: 'Education',
    master: 'Master’s degree',
    undergraduate: 'Undergraduate education',
    certificateGallery: {
      title: 'Certifications',
      previous: 'Previous',
      next: 'Next',
      open: 'Open full-size image',
      newTab: 'opens in a new tab',
      position: 'of',
      imageAlt: 'Certificate of completion',
    },
    toolkit: 'Technologies',
    workflow: 'I use OpenAI Codex to explore implementation options and assist with development. I review and test generated changes before integrating them.',
    studio: 'I started Pogon Studio to build websites with a focus on user experience, performance and search visibility.',
    studioWork: 'Selected website projects',
    contact: {
      title: 'Let’s get in touch.',
      intro: 'Have a question? Send me a message here or email me directly.',
      name: 'Name (optional)',
      email: 'Your email address',
      message: 'Your question',
      submit: 'Send message',
      status: {
        sending: 'Sending…',
        sent: 'Your message was received by the contact service.',
        invalid: 'Enter a valid email address and your question.',
        empty: 'Please enter your question.',
        error: 'Sending could not be confirmed. Try again or email me directly.',
      },
      privacy: 'FormSubmit delivers your message.',
      privacyLink: 'FormSubmit privacy policy',
      subject: 'Portfolio inquiry',
    },
    skip: 'Skip to content',
    language: 'Language',
    navigation: 'Main navigation',
    back: 'Back to projects',
    projectNavigation: 'Project navigation',
    context: 'Project context',
    problem: 'The problem',
    contribution: 'My contribution',
    features: 'Functionality',
    implementation: 'Technical implementation',
    screenshots: 'Screenshots',
    missing: 'Project screenshot unavailable',
    demo: 'Live demo',
    otherProjects: 'Explore more projects',
    socialAlt: 'Bruno Bilandžić personal portfolio',
  },
  hr: {
    role: 'Softverski inženjer i web programer',
    location: 'Split, Hrvatska',
    portraitAlt: 'Portret Brune Bilandžića',
    intro: 'Magistar sam računarstva iz Splita. Bavim se full-stack razvojem web aplikacija u Reactu i Next.js-u, od korisničkog sučelja do baze podataka.',
    identity: 'Vegan sam i želim drugima približiti vegansku filozofiju.',
    seo: {
      title: 'Bruno Bilandžić | Web Developer i magistar računarstva',
      description: 'Magistar računarstva iz Splita s fokusom na razvoj web aplikacija. Istražite moje projekte u Reactu i Next.js-u, obrazovanje i Pogon Studio.',
    },
    nav: ['Projekti', 'O meni', 'Studio', 'Kontakt'],
    explore: 'Istraži projekte',
    contactCta: 'Javi se',
    projects: 'Izdvojeni projekti',
    caseStudy: 'Pogledaj projekt',
    githubWork: 'Više na GitHubu',
    education: 'Obrazovanje',
    master: 'Diplomski studij',
    undergraduate: 'Prijediplomski studij',
    certificateGallery: {
      title: 'Certifikati',
      previous: 'Prethodni',
      next: 'Sljedeći',
      open: 'Otvori sliku u punoj veličini',
      newTab: 'otvara se u novoj kartici',
      position: 'od',
      imageAlt: 'Potvrda o završenom tečaju',
    },
    toolkit: 'Tehnologije',
    workflow: 'OpenAI Codex koristim za istraživanje mogućih pristupa i kao pomoć pri razvoju. Generirane izmjene pregledavam i testiram prije integracije.',
    studio: 'Pokrenuo sam Pogon Studio za izradu web stranica s naglaskom na korisničko iskustvo, brzinu i vidljivost na tražilicama.',
    studioWork: 'Odabrani web projekti',
    contact: {
      title: 'Javi se.',
      intro: 'Imaš pitanje? Pošalji mi poruku putem obrasca ili izravno na e-mail.',
      name: 'Ime (neobavezno)',
      email: 'Tvoja e-mail adresa',
      message: 'Tvoje pitanje',
      submit: 'Pošalji poruku',
      status: {
        sending: 'Slanje…',
        sent: 'Tvoja poruka je uspješno poslana. Odgovor stiže uskoro.',
        invalid: 'Upiši ispravnu e-mail adresu i svoje pitanje.',
        empty: 'Upiši svoje pitanje.',
        error: 'Slanje nije potvrđeno. Pokušaj ponovno ili mi se javi e-mailom.',
      },
      privacy: 'Poruku prosljeđuje FormSubmit.',
      privacyLink: 'Pravila privatnosti FormSubmita',
      subject: 'Upit s portfolija',
    },
    skip: 'Preskoči na sadržaj',
    language: 'Jezik',
    navigation: 'Glavna navigacija',
    back: 'Povratak na projekte',
    projectNavigation: 'Navigacija projektom',
    context: 'Kontekst projekta',
    problem: 'Problem',
    contribution: 'Moj doprinos',
    features: 'Funkcionalnosti',
    implementation: 'Tehnička izvedba',
    screenshots: 'Snimke zaslona',
    missing: 'Snimka zaslona projekta nije dostupna',
    demo: 'Isprobaj demo',
    otherProjects: 'Istraži ostale projekte',
    socialAlt: 'Osobni portfolio Brune Bilandžića',
  },
};
