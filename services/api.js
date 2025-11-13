const BASE_URL = 'https://wizard-world-api.herokuapp.com';

export async function getElixirs(name = '', difficulty = '') {
    const url = new URL(`${BASE_URL}/Elixirs`);
    
    if (name) {
        url.searchParams.append('Name', name);
    }
    if (difficulty && difficulty !== 'All') {
        url.searchParams.append('Difficulty', difficulty);
    }

    try {
        const response = await fetch(url.toString());
        
        if (!response.ok) {

            if (response.status === 404) {
                return []; 
            }
            throw new Error(`API call failed with status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch elixirs:', error);
        throw error; 
    }
}

export async function getElixirById(id) {
    const url = `${BASE_URL}/Elixirs/${id}`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`API call failed with status: ${response.status}`);
        }
        
        const data = await response.json();

        return data;
    } catch (error) {
        console.error(`Failed to fetch elixir with id ${id}:`, error);
        throw error; 
    }
}