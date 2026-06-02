/**
 * Funções utilitárias gerais do sistema FitPro
 */

const Utils = {
  // Formata moeda para Real Brasileiro
  formatCurrency: (value) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  },

  // Exibe mensagens de erro ou sucesso (pode ser expandido para Toasts)
  showMessage: (message, type = "info") => {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // Futuramente: implementar UI de notificação
    alert(message);
  },

  // Validação simples de email
  isValidEmail: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },
};
