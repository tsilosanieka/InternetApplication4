import * as api from './services/api.js';
import { ElixirsList } from './components/ElixirsList.js';
import { ElixirDetails } from './components/ElixirDetails.js';
import { setupSearchAndFilter } from './components/SearchBar.js';

document.addEventListener('DOMContentLoaded', () => {

    let currentSearchTerm = '';
    let currentDifficulty = 'All';

    const statusMessages = document.querySelector('#status-messages');

    const elixirsList = new ElixirsList('#elixirs-list-container');
    const elixirDetails = new ElixirDetails(
        '#elixir-details-modal', 
        '.close-button', 
        '#elixir-details'
    );

    async function loadElixirs() {
        statusMessages.textContent = 'Loading elixirs...';
        statusMessages.className = 'loading';
        elixirsList.render([]);

        try {
            const elixirs = await api.getElixirs(currentSearchTerm, currentDifficulty);
            
            elixirsList.render(elixirs);
            
            statusMessages.textContent = '';
            statusMessages.className = '';
        } catch (error) {
            statusMessages.textContent = `Error: ${error.message}`;
            statusMessages.className = 'error';
        }
    }

    async function showDetails(elixirId) {
        elixirDetails.showLoading();

        try {
            const elixir = await api.getElixirById(elixirId);
            
            elixirDetails.render(elixir);
        } catch (error) {
            elixirDetails.showError(error.message);
        }
    }

    setupSearchAndFilter(
        (searchTerm) => {
            currentSearchTerm = searchTerm;
            loadElixirs(); 
        },
        (difficulty) => {
            currentDifficulty = difficulty;
            loadElixirs(); 
        }
    );

    elixirsList.container.addEventListener('click', (event) => {
        const card = event.target.closest('.elixir-card');
        
        if (card && card.dataset.id) {
            showDetails(card.dataset.id);
        }
    });

    loadElixirs();

});