/**
 * Aplicação Principal - Igor Leys FitPro
 * Responsável pela inicialização e interação com o usuário
 */

document.addEventListener("DOMContentLoaded", () => {
  console.log("FitPro App Iniciado");

  initTheme();
  loadWorkouts();
});

// Controle de Tema (Claro/Escuro)
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const currentBg = getComputedStyle(document.body).backgroundColor;
    // Lógica simplificada de toggle
    const isDark = currentBg === "rgb(15, 15, 15)" || currentBg === "#0f0f0f";

    if (isDark) {
      document.documentElement.style.setProperty("--bg-color", "#f4f4f4");
      document.documentElement.style.setProperty("--text-color", "#1a1a1a");
      document.documentElement.style.setProperty("--card-bg", "#ffffff");
      toggleBtn.textContent = "☀️";
    } else {
      document.documentElement.style.setProperty("--bg-color", "#0f0f0f");
      document.documentElement.style.setProperty("--text-color", "#f0f0f0");
      document.documentElement.style.setProperty("--card-bg", "#252525");
      toggleBtn.textContent = "🌙";
    }
  });
}

// Carregar Treinos (Simulação ou Integração Supabase)
async function loadWorkouts() {
  const grid = document.getElementById("workout-grid");
  if (!grid) return;

  try {
    // Aqui entraria a chamada real ao Supabase usando APP_CONFIG
    // const { data, error } = await supabase.from('workouts').select('*');

    // Simulação de dados para demonstração visual imediata
    const mockData = [
      {
        title: "Hipertrofia A",
        level: "Intermediário",
        desc: "Foco em membros superiores.",
      },
      {
        title: "Cardio Intenso",
        level: "Avançado",
        desc: "HIIT para queima calórica.",
      },
      {
        title: "Força Bruta",
        level: "Iniciante",
        desc: "Fundamentos de levantamento.",
      },
    ];

    grid.innerHTML = ""; // Limpa loading

    mockData.forEach((workout) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
                <h3>${workout.title}</h3>
                <p style="color: var(--primary-color); margin: 10px 0;">${workout.level}</p>
                <p>${workout.desc}</p>
                <button class="btn-secondary" style="margin-top: 15px;">Ver Detalhes</button>
            `;
      grid.appendChild(card);
    });
  } catch (error) {
    console.error("Erro ao carregar treinos:", error);
    grid.innerHTML =
      "<p>Erro ao carregar treinos. Tente novamente mais tarde.</p>";
  }
}
