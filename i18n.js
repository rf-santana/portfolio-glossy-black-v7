(() => {
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
  const isBrazilianPortuguese = browserLanguages.some((language) => /^pt-br(?:-|$)/i.test(language));

  document.documentElement.lang = isBrazilianPortuguese ? "pt-BR" : "en";

  const translations = new Map(Object.entries({
    "Home": "Início",
    "About": "Sobre",
    "Projects": "Projetos",
    "Contact": "Contato",
    "Welcome": "Boas-vindas",
    "Hi, I'm Rafael Santana": "Olá, sou Rafael Santana",
    "Software developer": "Desenvolvedor de software",
    "I build small, dependable tools for the web and the command line. I like clear code, quiet interfaces and software that does one thing well.": "Desenvolvo ferramentas simples e confiáveis para a web e a linha de comando. Gosto de código claro, interfaces discretas e programas que fazem bem uma coisa.",
    "View projects": "Ver projetos",
    "Get in touch": "Entre em contato",
    "Recent work": "Projetos recentes",
    "Art Gallery Project ETEC": "Projeto de Galeria de Arte ETEC",
    "An art gallery project developed during studies at ETEC.": "Projeto de galeria de arte desenvolvido durante meus estudos na ETEC.",
    "A project developed during studies at FATEC.": "Projeto desenvolvido durante meus estudos na FATEC.",
    "Site Metereologico FATEC P.I": "Site Meteorológico FATEC P.I.",
    "A meteorological website developed as a FATEC integrated project.": "Site meteorológico desenvolvido como projeto integrador da FATEC.",
    "Personal Portfolio": "Portfólio pessoal",
    "A personal site showcasing my background, skills, projects, and contact information.": "Um site pessoal que apresenta minha trajetória, competências, projetos e informações de contato.",
    "See project": "Ver projeto",
    "View repository": "Ver repositório",
    "View site": "Ver site",
    "Built with Bootstrap.": "Desenvolvido com Bootstrap.",
    "© 2026 Rafael Santana. Built with Bootstrap.": "© 2026 Rafael Santana. Desenvolvido com Bootstrap.",
    "About me": "Sobre mim",
    "Hi, I'm Rafael Santana. My interest in Linux first drew me toward programming, as I became curious about how systems work beneath the surface. Exploring the command line gave me a deeper understanding of technology, and that curiosity has only grown since.": "Olá, sou Rafael Santana. Meu interesse por Linux me levou à programação, motivado pela curiosidade de entender como os sistemas funcionam. Explorar a linha de comando me deu uma compreensão mais profunda da tecnologia, e essa curiosidade só cresceu desde então.",
    "Today I am studying Desenvolvimento de Sistemas Multiplataforma at Fatec Jahu, building a strong foundation in programming and modern development practices as I continue to grow my technical knowledge.": "Atualmente curso Desenvolvimento de Sistemas Multiplataforma na Fatec Jahu, onde construo uma base sólida em programação e práticas modernas de desenvolvimento enquanto amplio meus conhecimentos técnicos.",
    "Location": "Localização",
    "Barra Bonita, São Paulo, Brazil": "Barra Bonita, São Paulo, Brasil",
    "Languages": "Idiomas",
    "Natively Portuguese, Fluent English": "Português nativo, inglês fluente",
    "Status": "Status",
    "Open to new opportunities": "Aberto a novas oportunidades",
    "Skills": "Competências",
    "Linux & shell": "Linux e shell",
    "Security basics": "Fundamentos de segurança",
    "History": "Histórico",
    "2026 – now": "2026 – atual",
    "Studying Desenvolvimento de Sistema Multiplataformas at Fatec Jahu.": "Cursando Desenvolvimento de Sistemas Multiplataforma na Fatec Jahu.",
    "Studied Informática at ETEC Comendador João Rays.": "Estudei Informática na ETEC Comendador João Rays.",
    "Self-Taught Linux & Shell.": "Estudo autodidata de Linux e shell.",
    "Finished Ensino Médio at Ricieri Moratelli.": "Concluí o Ensino Médio na escola Ricieri Moratelli.",
    "Current Classes": "Disciplinas atuais",
    "Education": "Formação acadêmica",
    "Have a project, a job or a question? Send a message and I'll reply within a few days.": "Tem um projeto, uma oportunidade ou uma pergunta? Envie uma mensagem e responderei em alguns dias.",
    "Send a message": "Enviar uma mensagem",
    "Send message": "Enviar mensagem",
    "Name": "Nome",
    "Your name": "Seu nome",
    "Enter your name.": "Informe seu nome.",
    "Email": "E-mail",
    "your@email.com": "voce@exemplo.com",
    "Enter a valid email address.": "Informe um endereço de e-mail válido.",
    "Message": "Mensagem",
    "250 characters remaining": "250 caracteres restantes",
    "Write your message here...": "Escreva sua mensagem...",
    "Copy email": "Copiar e-mail",
    "Email copied to clipboard.": "E-mail copiado para a área de transferência.",
    "Find me online": "Me encontre online",
    "User-provided Unicode art of Navi": "Arte Unicode de Navi fornecida pelo usuário",
    "User-provided Unicode art": "Arte Unicode fornecida pelo usuário",
    "User-provided Braille-text drawing of Navi from Serial Experiments Lain": "Desenho em Braille de Navi, de Serial Experiments Lain, fornecido pelo usuário",
    "Exterior of Ricieri Moratelli High School": "Fachada da escola Ricieri Moratelli",
    "ETEC Comendador João Rays school entrance": "Entrada da ETEC Comendador João Rays",
    "FATEC campus building": "Prédio do campus da FATEC"
  }));

  const englishSourceTranslations = new Map(Object.entries({
    "Site Metereologico FATEC P.I": "FATEC Meteorological Website (Integrated Project)",
    "Today I am studying Desenvolvimento de Sistemas Multiplataforma at Fatec Jahu, building a strong foundation in programming and modern development practices as I continue to grow my technical knowledge.": "Today I am studying Multiplatform Systems Development at Fatec Jahu, building a strong foundation in programming and modern development practices as I continue to grow my technical knowledge.",
    "Studying Desenvolvimento de Sistema Multiplataformas at Fatec Jahu.": "Studying Multiplatform Systems Development at Fatec Jahu.",
    "Studied Informática at ETEC Comendador João Rays.": "Studied Information Technology at ETEC Comendador João Rays.",
    "Finished Ensino Médio at Ricieri Moratelli.": "Finished high school at Ricieri Moratelli.",
    "Ensino Médio · Ricieri Moratelli": "High School · Ricieri Moratelli",
    "Algoritmos e Lógica de Programação": "Programming Algorithms and Logic",
    "Lógica, algoritmos e técnicas para resolver problemas passo a passo.": "Logic, algorithms, and step-by-step problem-solving techniques.",
    "Modelagem de banco de dados": "Database Modeling",
    "Estruturação de dados, relacionamentos e modelos para bancos de dados.": "Structuring data, defining relationships, and creating database models.",
    "Engenharia de Software": "Software Engineering",
    "Práticas para planejar, desenvolver, testar e manter software.": "Practices for planning, developing, testing, and maintaining software.",
    "Sistemas Operacionais e Redes de Computadores": "Operating Systems and Computer Networks",
    "Como sistemas operacionais gerenciam recursos e computadores se comunicam em redes.": "How operating systems manage resources and computers communicate over networks.",
    "Desenvolvimento Web": "Web Development",
    "Fundamentos e ferramentas para criar aplicações e sites para a web.": "Fundamentals and tools for building websites and web applications.",
    "Design Digital": "Digital Design",
    "Princípios visuais e criação de layouts e materiais digitais.": "Visual principles and the creation of digital layouts and media."
  }));
  const activeTranslations = isBrazilianPortuguese ? translations : englishSourceTranslations;

  const attributeTranslations = new Map([
    ["Main", "Navegação principal"],
    ["Toggle navigation", "Alternar navegação"]
  ]);

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const original = node.nodeValue;
    const trimmed = original.trim();
    const translated = activeTranslations.get(trimmed);
    if (translated) node.nodeValue = original.replace(trimmed, translated);
  }

  if (isBrazilianPortuguese) {
    for (const element of document.querySelectorAll("[aria-label], [alt], [placeholder]")) {
      for (const attribute of ["aria-label", "alt", "placeholder"]) {
        const value = element.getAttribute(attribute);
        const translated = attributeTranslations.get(value) || translations.get(value);
        if (translated) element.setAttribute(attribute, translated);
      }
    }
  }

  if (isBrazilianPortuguese) {
    const pageTitles = new Map([
      ["Home | Rafael Santana", "Início | Rafael Santana"],
      ["About | Rafael Santana", "Sobre | Rafael Santana"],
      ["Projects | Rafael Santana", "Projetos | Rafael Santana"],
      ["Contact | Rafael Santana", "Contato | Rafael Santana"]
    ]);
    document.title = pageTitles.get(document.title) || document.title;

    const description = document.querySelector('meta[name="description"]');
    if (description?.content === "Portfolio of Rafael Santana, software developer.") {
      description.content = "Portfólio de Rafael Santana, desenvolvedor de software.";
    }
  }
})();