/* ============================================================
    SISTEMA DE NAVEGAÇÃO ENTRE SEÇÕES DO MENU
============================================================ */

const menuBtns = document.querySelectorAll(".menu-btn");
const sections = document.querySelectorAll(".section");

menuBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Esconde todas as seções
    sections.forEach(sec => sec.classList.remove("show"));

    // Mostra a seção clicada
    const alvo = document.querySelector(btn.dataset.target);
    alvo.classList.add("show");
  });
});


/* ============================================================
    SISTEMA DE NAVEGAÇÃO ENTRE SUBSEÇÕES (HISTÓRIA)
============================================================ */

const subBtns = document.querySelectorAll(".sub-btn");
const subSections = document.querySelectorAll(".sub-section");

subBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    subSections.forEach(s => s.classList.remove("show"));
    const alvo = document.querySelector(btn.dataset.target);
    alvo.classList.add("show");
  });
});


/* ============================================================
    BANCO DE QUESTÕES — 10 SITUAÇÕES PROBLEMAS
============================================================ */

const questions = [
  {
    q: "1) Um aluno faz um comentário depreciativo sobre o cabelo crespo de um colega. A turma ri. A escola deve intervir imediatamente?",
    correct: "Sim",
    fbC: "Correto! Comentários racistas nunca são brincadeira. A escola deve acolher a vítima, orientar os envolvidos e registrar o caso.",
    fbE: "Incorreto. Comentários depreciativos sobre cabelo crespo são racismo. A escola deve intervir, orientar e registrar."
  },
  {
    q: "2) O estudo da cultura afro-brasileira deve acontecer apenas durante o mês de novembro?",
    correct: "Não",
    fbC: "Correto! A Lei 10.639/03 determina que a temática deve estar presente durante todo o ano letivo.",
    fbE: "Errado. A cultura afro-brasileira deve ser trabalhada de forma contínua, não apenas em novembro."
  },
  {
    q: "3) Uma estudante preta sempre é escolhida para papéis de escrava nas dramatizações escolares. Isso deve ser mantido 'porque é só teatro'?",
    correct: "Não",
    fbC: "Exato! Isso reforça estereótipos racistas. A escola deve redistribuir papéis de forma equitativa.",
    fbE: "Incorreto. Tal prática reforça desigualdades e deve ser interrompida."
  },
  {
    q: "4) Inserir autores negros no currículo ajuda a aumentar o sentimento de pertencimento dos estudantes?",
    correct: "Sim",
    fbC: "Correto! Representatividade importa. Autores negros fortalecem identidade e inclusão.",
    fbE: "Errado. Autores negros ampliam referenciais e fortalecem identidades."
  },
  {
    q: "5) Piadas sobre tom de pele ou traços físicos podem ser toleradas se forem 'brincadeiras entre amigos'?",
    correct: "Não",
    fbC: "Isso mesmo! Racismo nunca é brincadeira. Deve ser combatido em qualquer situação.",
    fbE: "Errado. Piadas sobre raça são racistas e exigem intervenção pedagógica."
  },
  {
    q: "6) Trabalhar músicas de matriz africana contribui para uma educação antirracista?",
    correct: "Sim",
    fbC: "Correto! A musicalidade afro-brasileira é patrimônio cultural e fortalece práticas antirracistas.",
    fbE: "Errado. Esse conteúdo é fundamental para reconhecer heranças culturais negras."
  },
  {
    q: "7) A escola deve agir somente quando há casos explícitos de racismo, ignorando microagressões?",
    correct: "Não",
    fbC: "Correto! Microagressões também são manifestações de racismo.",
    fbE: "Errado. Microagressões são danosas e exigem ação educativa."
  },
  {
    q: "8) Um aluno diz que não quer participar das atividades de Consciência Negra porque 'não tem nada a ver com ele'. A escola deve dialogar?",
    correct: "Sim",
    fbC: "Correto! Educação antirracista é para todos. A escola deve orientar o estudante.",
    fbE: "Errado. A escola deve dialogar e explicar que o tema é coletivo."
  },
  {
    q: "9) É correto tratar religiões de matriz africana como folclore na escola?",
    correct: "Não",
    fbC: "Isso mesmo! Religiões de matriz africana são patrimônios culturais e devem ser respeitados.",
    fbE: "Errado. Essas religiões têm valor histórico e cultural importante."
  },
  {
    q: "10) Trazer artistas e lideranças negras para palestras na escola fortalece o combate ao racismo?",
    correct: "Sim",
    fbC: "Exatamente! A presença de referências negras combate estereótipos e amplia horizontes.",
    fbE: "Incorreto. A participação de referências negras é essencial na educação antirracista."
  }
];


/* ============================================================
    SISTEMA DO QUIZ — LÓGICA COMPLETA
============================================================ */

const quizContainer = document.getElementById("quiz-container");
const quizResult = document.getElementById("quizResult");
const startBtn = document.getElementById("startQuiz");

startBtn.addEventListener("click", () => {

  quizContainer.innerHTML = "";
  quizResult.hidden = true;
  let score = 0;

  // Criar cada questão
  questions.forEach(item => {

    const card = document.createElement("div");
    card.classList.add("quiz-card");

    const p = document.createElement("p");
    p.className = "quiz-q";
    p.textContent = item.q;

    const area = document.createElement("div");
    area.className = "qa";

    const btnSim = document.createElement("button");
    btnSim.className = "btn";
    btnSim.textContent = "Sim";

    const btnNao = document.createElement("button");
    btnNao.className = "btn";
    btnNao.textContent = "Não";

    const fb = document.createElement("div");
    fb.classList.add("feedback");
    fb.style.display = "none";

    // Função verificadora
    function verificar(resp){
      btnSim.disabled = true;
      btnNao.disabled = true;

      if(resp === item.correct){
        score++;
        fb.textContent = item.fbC;
        fb.classList.add("correct");
      } else {
        fb.textContent = item.fbE;
        fb.classList.add("incorrect");
      }

      fb.style.display = "block";
    }

    btnSim.onclick = () => verificar("Sim");
    btnNao.onclick = () => verificar("Não");

    area.appendChild(btnSim);
    area.appendChild(btnNao);

    card.appendChild(p);
    card.appendChild(area);
    card.appendChild(fb);

    quizContainer.appendChild(card);
  });

  // Botão Finalizar
  const finalizar = document.createElement("button");
  finalizar.className = "primary";
  finalizar.textContent = "Finalizar Quiz";

  finalizar.onclick = () => {
    quizResult.hidden = false;
    quizResult.textContent =
      `Você acertou ${score} de ${questions.length} perguntas.`;
  };

  quizContainer.appendChild(finalizar);
});
