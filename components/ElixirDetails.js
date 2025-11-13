export class ElixirDetails {

    constructor(modalSelector, closeSelector, contentSelector) {
        this.modal = document.querySelector(modalSelector);
        this.closeButton = document.querySelector(closeSelector);
        this.contentContainer = document.querySelector(contentSelector);

        if (!this.modal || !this.closeButton || !this.contentContainer) {
            throw new Error('Modal components not found');
        }

        this.hide = this.hide.bind(this);
        
        this.closeButton.addEventListener('click', this.hide);
        this.modal.addEventListener('click', (event) => {
            if (event.target === this.modal) {
                this.hide();
            }
        });
    }


    show() {
        this.modal.classList.add('show');
    }

    hide() {
        this.modal.classList.remove('show');
        this.contentContainer.innerHTML = ''; 
    }

    showLoading() {
        this.contentContainer.innerHTML = '<p class="loading">Loading details...</p>';
        this.show();
    }

    showError(message) {
        this.contentContainer.innerHTML = `<p class="error">Error: ${message}</p>`;
        this.show();
    }


    render(elixir) {
        const ingredientsList = elixir.ingredients.length > 0
            ? `<ul>${elixir.ingredients.map(ing => `<li>${ing.name}</li>`).join('')}</ul>`
            : 'None listed';

        const html = `
            <h3>${elixir.name}</h3>
            <p><strong>Effect:</strong> ${elixir.effect || 'Unknown'}</p>
            <p><strong>Side Effects:</strong> ${elixir.sideEffects || 'None'}</p>
            <p><strong>Difficulty:</strong> ${elixir.difficulty}</p>
            <p><strong>Time:</strong> ${elixir.time || 'Unknown'}</p>
            <p><strong>Ingredients:</strong></p>
            ${ingredientsList}
        `;
        
        this.contentContainer.innerHTML = html;
        this.show();
    }
}