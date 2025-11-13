export class ElixirsList {

    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) {
            throw new Error('Elixir list container not found');
        }
    }

    render(elixirs) {
        this.container.innerHTML = '';

        if (!elixirs || elixirs.length === 0) {
            this.container.innerHTML = '<p>No elixirs found matching your criteria.</p>';
            return;
        }

        elixirs.forEach(elixir => {
            const elixirCard = document.createElement('div');
            elixirCard.className = 'elixir-card';
            elixirCard.dataset.id = elixir.id; 
            
            elixirCard.innerHTML = `
                <h3>${elixir.name || 'Unknown Name'}</h3>
                <p>Difficulty: ${elixir.difficulty}</p>
            `;
            
            this.container.appendChild(elixirCard);
        });
    }
}