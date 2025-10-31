let atletas = [
    {
        nome: "Cesar Abascal",
        notas: [10, 9.34, 8.42, 10, 7.88]
    },
    {
        nome: "Fernando Puntel",
        notas:  [8, 10, 10, 7, 9.33]
    },
    {
        nome: "Daiane Jelinsky",
        notas: [7, 10, 9.5, 9.5, 8]
    },
    {
        nome: "Bruno Castro",
        notas: [10, 10, 10, 9, 9.5]
    }
];

class Competicao {
    constructor(competidores) {
        this.competidores = competidores;
    }

    classificacao() {
        for (let i = 0; i < this.competidores.length; i++) {
            this.competidores[i].mediaValida = this.competidores[i].notas.sort(function(a, b) {a - b}).slice(1, 4).reduce(function(total, nota){return total + nota}, 0) / 3;
        }

        this.competidores.forEach(function(competidor) {
            return console.log(`Atleta: ${competidor.nome}\nNotas Obtidas: ${competidor.notas.join(", ")}\nMédia Válida: ${competidor.mediaValida}`);
        });
    }
}

let competidores = new Competicao(atletas);

competidores.classificacao();