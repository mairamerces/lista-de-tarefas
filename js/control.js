let contador = 0;
let adicionar = document.getElementById('botaoAdd');
let input = document.getElementById('inputTarefa');
let main = document.getElementById('areaLista');

adicionar.addEventListener('click', function () {
    let valorInput = input.value;

    if ((valorInput !== '') && (valorInput !== null) && (valorInput !== undefined)) {

        ++contador;

        let novoItem = `<div id="${contador}" class="item">
            <div onclick="marcarTarefa(${contador})" class="item-icone">
                <span id="icone_${contador}" class="material-symbols-outlined">
                    radio_button_unchecked
                </span>
            </div>
            <div onclick="marcarTarefa(${contador})" class="item-nome">
                ${valorInput}
            </div>
            <div id="itemBotao" class="item-botao">
                <button onclick="deletar(${contador})" class="delete"><span class="material-symbols-outlined">
                        delete
                    </span>Deletar</button>
            </div>`

        main.innerHTML += novoItem

        input.value = '';
        input.focus();
    }
})

input.addEventListener('keyup', function (event) {
    //se teclou enter (13)
    if (event.keyCode === 13) {
        event.preventDefault();
        botaoAdd.click();
    }
})

function marcarTarefa(id) {
    var item = document.getElementById(id);
    var classe = item.getAttribute('class');

    if (classe == 'item') {
        item.classList.add('clicado');

        var icone = document.getElementById('icone_' + id)
        icone.textContent = 'check_circle';

        item.parentNode.appendChild(item);
    } else {
        item.classList.remove('clicado');
        var icone = document.getElementById('icone_' + id)
        icone.textContent = 'radio_button_unchecked';
    }
}

function deletar(id) {
    var tarefa = document.getElementById(id);
    tarefa.remove();
}