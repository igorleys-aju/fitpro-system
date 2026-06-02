<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Igor Leys FitPro - Treino e Evolução</title>
    <!-- Ícone -->
    <link rel="icon" type="image/png" href="assets/favicon.png">
    <!-- CSS Modularizado -->
    <link rel="stylesheet" href="css/styles.css">
    <!-- Fonte Google -->
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
</head>
<body>

    <!-- Header -->
    <header class="header">
        <div class="container header-content">
            <div class="logo">
                <h1>IGOR LEYS <span class="highlight">FITPRO</span></h1>
            </div>
            <nav class="nav-menu">
                <a href="#home">Início</a>
                <a href="#treinos">Treinos</a>
                <a href="#planos">Planos</a>
                <a href="#contato">Contato</a>
            </nav>
            <button id="theme-toggle" class="btn-icon" aria-label="Alternar tema">🌙</button>
        </div>
    </header>

    <!-- Hero Section -->
    <section id="home" class="hero">
        <div class="container hero-content">
            <h2>Transforme seu Corpo,<br><span class="highlight">Domine sua Mente</span></h2>
            <p>Treinos personalizados, acompanhamento nutricional e resultados reais.</p>
            <a href="#planos" class="btn-primary">Começar Agora</a>
        </div>
    </section>

    <!-- Seção de Treinos (Exemplo Dinâmico) -->
    <section id="treinos" class="section">
        <div class="container">
            <h2 class="section-title">Nossos Treinos</h2>
            <div id="workout-grid" class="grid-container">
                <!-- Conteúdo carregado via JS -->
                <p class="loading">Carregando treinos...</p>
            </div>
        </div>
    </section>

    <!-- Seção de Planos -->
    <section id="planos" class="section bg-alt">
        <div class="container">
            <h2 class="section-title">Escolha seu Plano</h2>
            <div class="pricing-grid">
                <div class="card">
                    <h3>Iniciante</h3>
                    <p class="price">R$ 49,90/mês</p>
                    <ul>
                        <li>Acesso aos treinos básicos</li>
                        <li>Suporte por e-mail</li>
                    </ul>
                    <button class="btn-secondary">Assinar</button>
                </div>
                <div class="card featured">
                    <h3>Pro Athlete</h3>
                    <p class="price">R$ 99,90/mês</p>
                    <ul>
                        <li>Treinos avançados</li>
                        <li>Acompanhamento semanal</li>
                        <li>Plano alimentar</li>
                    </ul>
                    <button class="btn-primary">Assinar</button>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 Igor Leys FitPro. Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Scripts Modularizados -->
    <!-- 1. Configurações (Variáveis de Ambiente) -->
    <script src="config/app-config.js"></script>
    <!-- 2. Utilitários -->
    <script src="js/utils.js"></script>
    <!-- 3. Lógica Principal -->
    <script src="js/app.js"></script>

</body>
</html>
