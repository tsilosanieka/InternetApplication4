function debounce(func, delay = 300) {
    let timeoutId;
    
    return (...args) => {
        clearTimeout(timeoutId);
        
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

export function setupSearchAndFilter(onSearch, onFilter) {
    const searchInput = document.querySelector('#search-input');
    const filterInput = document.querySelector('#filter-difficulty');

    if (!searchInput || !filterInput) {
        console.error('Search or filter inputs not found');
        return;
    }

    searchInput.addEventListener('input', debounce((event) => {
        onSearch(event.target.value);
    }, 300)); 
    
    filterInput.addEventListener('change', (event) => {
        onFilter(event.target.value);
    });
}