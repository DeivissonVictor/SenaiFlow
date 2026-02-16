document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('usuario').value.trim(); // .trim() remove espaços acidentais
    const pass = document.getElementById('senha').value;

    // RF01 - Autenticação por Nível de Acesso 
    if (user === 'admin' && pass === 'admin123') {
        localStorage.setItem('tipo', 'admin');
        localStorage.setItem('usuarioLogado', 'Administrador');
        window.location.href = 'admin.html'; // Redireciona para a aba do ADM
    } 
    else if (user !== "" && pass !== "") {
        // Fluxo para Instrutores [cite: 15]
        localStorage.setItem('tipo', 'instrutor');
        localStorage.setItem('instrutor_nome', user);
        window.location.href = 'meta.html'; // Redireciona para a meta (sua imagem atual)
    } 
    else {
        alert("Por favor, preencha todos os campos.");
    }
});