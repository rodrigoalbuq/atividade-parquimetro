//Criando a classe Parquimetro
class Parquimetro {
    // Constructor da classe
    constructor(valorPorDinheiro) {
        this.valorPorDinheiro = valorPorDinheiro;
        this.duracao = 0;
        this.valorEstacionamento1 = 1.00;
        this.valorEstacionamento2 = 1.75;
        this.valorEstacionamento3 = 3.00;

    }
    //Métodos
    calcularDuracao(valorInserido) {

        if (valorInserido < 1) {
            this.duracao = 0;
        } else if (valorInserido >= 1 && valorInserido < 1.75) {
            this.duracao = 30;
        } else if (valorInserido >= 1.75 && valorInserido < 3) {
            this.duracao = 60;
        } else if (valorInserido >= 3) {
            this.duracao = 120;
        }
        return this.duracao; // Retorna a duração em minutos
    }


    calcularTroco(valorInserido) {

        if (valorInserido > 1 && valorInserido < 1.75) {
            return valorInserido - this.valorEstacionamento1;

        } else if (valorInserido > 1.75 && valorInserido < 3) {
            return valorInserido - this.valorEstacionamento2;

        } else if (valorInserido > 3) {
            return valorInserido - this.valorEstacionamento3;
        }

        return 0; // Retorna 0 se o valor inserido for insuficiente
    }


    atualizarDisplay(duracao, troco) {
        const elementoDuracao = document.getElementById('tempo-valor');
        const elementoTroco = document.getElementById('troco-valor');

        elementoDuracao.textContent = `Você pode estacionar por ${this.duracao} minutos.`;
        elementoTroco.textContent = duracao > 0 ? ` O valor do seu troco é R$ ${troco.toFixed(2)}` : 'Valor insuficiente ';
    }
}

const parquimetro = new Parquimetro();

document.getElementById('Calcular').addEventListener('click', () => {
    const valor = parseFloat(document.getElementById('valor').value);
    const duracao = parquimetro.calcularDuracao(valor);
    const troco = parquimetro.calcularTroco(valor);
    parquimetro.atualizarDisplay(duracao, troco);
});