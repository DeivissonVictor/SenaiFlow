// Recupera a sala selecionada na aba anterior
const salaSelecionada = localStorage.getItem('sala_selecionada');
// É boa prática garantir que existe um valor antes de manipular o DOM
if (salaSelecionada) {
    document.getElementById('tituloSala').innerText = "Reservando: " + salaSelecionada;
}

function confirmar() {
    const data = document.getElementById('dataReserva').value;
    const hInicio = document.getElementById('hInicio').value;
    const hFim = document.getElementById('hFim').value;
    const instrutor = localStorage.getItem('instrutor_nome') || "Instrutor Desconhecido";

    if (!data || !hInicio || !hFim) {
        alert("Preencha todos os campos.");
        return;
    }

    // RF03 - Cálculo Automático de Carga Horária 
    // Correção: Usar template strings corretamente com crases ``
    const inicio = new Date(`${data}T${hInicio}:00`);
    const fim = new Date(`${data}T${hFim}:00`);
    
    if (fim <= inicio) {
        alert("A hora de fim deve ser posterior à hora de início.");
        return;
    }

    // RF04 - Bloqueio de Conflitos de Agenda
    let reservasExistentes = JSON.parse(localStorage.getItem('reservas') || '[]');
    
    // Lógica de conflito aprimorada: checa se os horários se sobrepõem na mesma sala e dia
    const conflito = reservasExistentes.find(r => {
        if (r.data !== data || r.sala !== salaSelecionada) return false;

        // Verifica se o novo horário inicia ou termina dentro de uma reserva existente
        // Ou se a nova reserva engloba uma reserva existente
        return (hInicio < r.hF && hFim > r.hI);
    });

    if (conflito) {
        alert(`Erro: A ${salaSelecionada} já possui uma reserva das ${conflito.hI} às ${conflito.hF} neste dia.`);
        return;
    }

    // Converte milissegundos em horas decimais 
    const diffHoras = (fim - inicio) / (1000 * 60 * 60);

    const novaReserva = {
        id: Date.now(),
        instrutor: instrutor,
        sala: salaSelecionada,
        data: data,
        hI: hInicio,
        hF: hFim,
        horas: diffHoras.toFixed(2) // Limita a duas casas decimais
    };

    reservasExistentes.push(novaReserva);
    localStorage.setItem('reservas', JSON.stringify(reservasExistentes));

    alert("Reserva confirmada com sucesso!");
    window.location.href = 'minhas-reservas.html';
}