import trainingApi from "./Training/apiTraining.js";
import exercisesApi from "./Exercises/apiExercises.js";

const PROGRAM_TAG = "GT FEM V1";
const PROGRAM_SUBTITLE = "Plano feminino de 5 dias • GT FEM V1";

const FEMALE_WEEK = [
  {
    day: "SEG",
    name: "FEMININO | Segunda – Glúteos e Quadríceps",
    subtitle: PROGRAM_SUBTITLE + " • Segunda",
    icon: "legs",
    exercises: [
      ["Elevação pélvica", "Glúteos", "Banco e barra ou máquina de hip thrust", 4, "12–15", "90–120 s", "Apoie a parte alta das costas, mantenha o abdômen firme e suba até alinhar tronco e coxas sem hiperestender a lombar."],
      ["Agachamento", "Quadríceps e glúteos", "Barra, halteres ou peso corporal", 4, "8–10", "90–120 s", "Desça apenas até a amplitude em que mantenha os pés apoiados e os joelhos alinhados com os pés."],
      ["Agachamento búlgaro", "Glúteos e quadríceps", "Banco e halteres", 3, "10–12 por perna", "90 s", "Faça as repetições de cada perna, mantenha equilíbrio e controle a descida. Use apoio se necessário."],
      ["Leg press", "Quadríceps e glúteos", "Máquina leg press", 4, "10–12", "90–120 s", "Mantenha quadril e coluna apoiados no encosto; não trave os joelhos no final da subida."],
      ["Cadeira extensora", "Quadríceps", "Máquina extensora", 3, "12–15", "60–75 s", "Ajuste o eixo da máquina à articulação do joelho e estenda sem impulso."],
      ["Cadeira abdutora", "Glúteo médio", "Máquina abdutora", 3, "15–20", "60 s", "Mantenha o tronco estável e abra as pernas sem usar balanço."]
    ]
  },
  {
    day: "TER",
    name: "FEMININO | Terça – Costas e Braços",
    subtitle: PROGRAM_SUBTITLE + " • Terça",
    icon: "back",
    exercises: [
      ["Puxada frontal", "Costas e dorsais", "Polia alta com barra", 4, "10–12", "90 s", "Puxe a barra à frente do corpo em direção à parte alta do peito, sem levar atrás da nuca."],
      ["Remada baixa com barra", "Costas", "Polia baixa com barra reta", 3, "10–12", "90 s", "Mantenha o tronco firme, conduza os cotovelos para trás e evite balançar o corpo."],
      ["Remada sentada com triângulo", "Costas e dorsais", "Polia baixa com triângulo", 3, "10–12", "90 s", "Inicie com as escápulas controladas e traga o triângulo em direção ao abdômen."],
      ["Pulldown na polia", "Dorsais", "Polia alta com corda ou barra", 3, "10–12", "60–75 s", "Mantenha os cotovelos levemente flexionados e leve as mãos em direção às coxas sem inclinar excessivamente o tronco."],
      ["Desenvolvimento com halteres", "Ombros", "Halteres e banco", 3, "10–12", "75–90 s", "Empurre os halteres acima da cabeça sem arquear a lombar; use amplitude confortável."],
      ["Rosca simultânea", "Bíceps", "Halteres", 3, "10–12", "60–75 s", "Mantenha os cotovelos próximos ao tronco e evite impulso com o quadril."],
      ["Tríceps francês", "Tríceps", "Halter único", 3, "10–12", "60–75 s", "Mantenha os cotovelos apontados para cima e desça o halter atrás da cabeça com controle."]
    ]
  },
  {
    day: "QUA",
    name: "FEMININO | Quarta – Glúteos e Posterior",
    subtitle: PROGRAM_SUBTITLE + " • Quarta",
    icon: "legs",
    exercises: [
      ["Elevação pélvica", "Glúteos", "Banco e barra ou máquina de hip thrust", 4, "10–12", "90–120 s", "Pause brevemente no topo e mantenha as costelas alinhadas à pelve."],
      ["Abdução de quadril no cabo", "Glúteo médio", "Polia baixa e tornozeleira", 4, "10–12 por perna", "60–75 s", "Afaste a perna lateralmente sem girar o tronco ou inclinar a pelve."],
      ["Stiff com barra", "Posterior de coxa e glúteos", "Barra e anilhas", 4, "10–12", "90–120 s", "Faça a dobradiça do quadril com coluna neutra e joelhos levemente flexionados. Reduza a amplitude se perder a postura."],
      ["Mesa flexora", "Posterior de coxa", "Máquina flexora deitada", 3, "12", "60–75 s", "Mantenha o quadril apoiado e retorne a carga lentamente."],
      ["Recuo no Smith", "Glúteos e quadríceps", "Smith", 3, "10–12 por perna", "90 s", "Dê um passo para trás, desça com controle e mantenha o joelho da frente alinhado ao pé."],
      ["Coice na polia", "Glúteos", "Polia baixa e tornozeleira", 3, "12–15 por perna", "60–75 s", "Estenda o quadril sem arquear a lombar ou girar o tronco."]
    ]
  },
  {
    day: "QUI",
    name: "FEMININO | Quinta – Braços e Abdômen",
    subtitle: PROGRAM_SUBTITLE + " • Quinta",
    icon: "arm-muscle",
    exercises: [
      ["Desenvolvimento com barra", "Ombros", "Barra e banco", 3, "10–12", "75–90 s", "Mantenha abdômen ativo e evite compensar com extensão da lombar."],
      ["Elevação lateral", "Deltoide lateral", "Halteres", 4, "12", "60 s", "Eleve até aproximadamente a linha dos ombros, com cotovelos levemente flexionados."],
      ["Tríceps testa", "Tríceps", "Barra W e banco", 3, "10–12", "60–75 s", "Flexione os cotovelos mantendo os braços estáveis; não force a articulação."],
      ["Tríceps francês", "Tríceps", "Halter único", 3, "10–12", "60–75 s", "Mantenha os cotovelos próximos e escolha uma carga que permita controle."],
      ["Rosca Scott", "Bíceps", "Banco Scott e barra W", 3, "10–12", "60–75 s", "Apoie os braços no banco e evite estender os cotovelos de forma brusca."],
      ["Abdominal remador", "Abdômen", "Colchonete", 3, "15–20", "45–60 s", "Suba e desça com controle. Se houver desconforto lombar, interrompa e substitua após orientação profissional."]
    ]
  },
  {
    day: "SEX",
    name: "FEMININO | Sexta – Glúteos e Quadríceps",
    subtitle: PROGRAM_SUBTITLE + " • Sexta",
    icon: "legs",
    exercises: [
      ["Agachamento sumô", "Glúteos e adutores", "Halter ou kettlebell", 4, "10–12", "90–120 s", "Use base confortável, joelhos acompanhando a direção dos pés e tronco firme."],
      ["Terra sumô", "Glúteos, adutores e posterior", "Barra e anilhas", 4, "10–12", "90–120 s", "Mantenha a barra próxima ao corpo, coluna neutra e inicie o movimento pelo quadril e pernas. Priorize técnica antes da carga."],
      ["Agachamento búlgaro", "Glúteos e quadríceps", "Banco e halteres", 3, "10–12 por perna", "90 s", "Faça cada lado com equilíbrio e amplitude controlada."],
      ["Agachamento hack", "Quadríceps e glúteos", "Máquina hack", 3, "10–12", "90 s", "Mantenha as costas apoiadas, pés firmes e não trave os joelhos."],
      ["Coice na polia", "Glúteos", "Polia baixa e tornozeleira", 3, "12–15 por perna", "60–75 s", "Estenda o quadril sem balançar o tronco ou arquear a lombar."]
    ]
  }
];

function isFemaleProfile(user) {
  return String(user?.gender || "").trim().toLowerCase() === "feminino";
}

export function renderFemaleProgramBanner(visible = true) {
  const existing = document.getElementById("gt-female-program-banner");
  if (!visible) {
    existing?.remove();
    return;
  }

  if (existing) return;
  const section = document.querySelector(".workouts-section");
  const header = section?.querySelector(".library-header");
  if (!section || !header) return;

  const banner = document.createElement("aside");
  banner.id = "gt-female-program-banner";
  banner.style.cssText = "margin:14px 0 18px;padding:14px 16px;border:1px solid #f0c94a;border-left:5px solid #e2b628;border-radius:12px;background:#fff9e8;color:#29251b;";
  banner.innerHTML = `
    <strong style="display:block;margin-bottom:5px;">Programa feminino • 5 dias</strong>
    <span style="font-size:13px;line-height:1.5;">Seg: glúteos e quadríceps · Ter: costas e braços · Qua: glúteos e posterior · Qui: braços e abdômen · Sex: glúteos e quadríceps.</span>
    <span style="display:block;margin-top:6px;font-size:12px;">Sábado e domingo: recuperação. Descansos indicados nas observações são sugestões iniciais. Ajuste a carga para manter a técnica e encerrar normalmente com 1–3 repetições em reserva.</span>
  `;
  header.insertAdjacentElement("afterend", banner);
}

/**
 * Cria o modelo feminino uma única vez por conta.
 * Cada treino e exercício fica associado ao e-mail do usuário logado,
 * usando as mesmas APIs Supabase já utilizadas pelo GT TREINOS.
 */
export async function ensureFemaleTrainingProgram() {
  let user;
  try {
    user = JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    user = null;
  }

  if (!isFemaleProfile(user) || !user.email) {
    renderFemaleProgramBanner(false);
    return { isFemale: false, createdRoutines: 0 };
  }

  renderFemaleProgramBanner(true);

  const [allTrainings, allExercises] = await Promise.all([
    trainingApi.getTrainings(),
    exercisesApi.getExercises()
  ]);

  let createdRoutines = 0;
  const availableExercises = [...allExercises];

  for (const day of FEMALE_WEEK) {
    const existingTraining = allTrainings.find((training) =>
      training.name === day.name &&
      String(training.subtitle || "").includes(PROGRAM_TAG)
    );

    if (existingTraining) continue;

    const exerciseIds = [];

    for (const [index, spec] of day.exercises.entries()) {
      const [name, muscle, equipment, sets, repetitions, rest, coaching] = spec;
      const description = `${PROGRAM_TAG} • ${day.day} • Descanso sugerido: ${rest}. ${coaching} Carga inicial: escolha um peso que permita executar toda a faixa de repetições com técnica e 1–3 repetições em reserva.`;

      let exercise = availableExercises.find((item) =>
        item.userEmail === user.email &&
        item.name === name &&
        String(item.series) === String(sets) &&
        String(item.repetitions) === String(repetitions) &&
        String(item.equipment || "") === equipment &&
        String(item.description || "") === description
      );

      if (!exercise) {
        exercise = await exercisesApi.createExercises({
          name,
          icon: "dumbbell",
          muscle,
          equipment,
          series: String(sets),
          repetitions: String(repetitions),
          load: "",
          description,
          userEmail: user.email
        });
        availableExercises.push(exercise);
      }

      if (!exercise?.id) {
        throw new Error(`Não foi possível cadastrar o exercício: ${name}.`);
      }
      exerciseIds.push(exercise.id);
    }

    const created = await trainingApi.createTraining({
      name: day.name,
      subtitle: day.subtitle,
      icon: day.icon,
      exercises: exerciseIds,
      userEmail: user.email
    });

    if (!created?.id) {
      throw new Error(`Não foi possível cadastrar a ficha de ${day.day}.`);
    }

    allTrainings.push(created);
    createdRoutines += 1;
  }

  return { isFemale: true, createdRoutines };
}
