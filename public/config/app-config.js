// Configuração Centralizada
// No Vercel, estas variáveis serão injetadas automaticamente se configuradas no painel.
// Localmente, usamos os valores padrão (que devem ser substituídos em produção real).

const APP_CONFIG = {
  supabaseUrl:
    import.meta?.env?.SUPABASE_URL ||
    "https://qvukdofsmcfvxdcstjef.supabase.co",
  supabaseKey:
    import.meta?.env?.SUPABASE_ANON_KEY ||
    "sb_publishable_vJCdF__twZn6Onr4J__M4w_k0xt6T5w",
  appName: "Igor Leys FitPro",
  version: "2.0.0",
};

console.log(`[${APP_CONFIG.appName}] Sistema iniciado v${APP_CONFIG.version}`);
