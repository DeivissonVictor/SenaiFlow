function salvarMeta() {
    const metaValue = document.getElementById('inputMeta').value;
    
    if (metaValue && metaValue > 0) {
        // RNF01 - Persistência no LocalStorage
        localStorage.setItem('meta_horas', metaValue);
        alert("Meta de " + metaValue + " horas definida com sucesso!");
        window.location.href = 'salas.html';
    } else {
        alert("Por favor, insira um valor válido para a meta.");
    }
}