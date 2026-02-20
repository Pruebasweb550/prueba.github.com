document.addEventListener('DOMContentLoaded', () => {
    const cartCountElement = document.querySelector('.cart-count');
    const addButtons = document.querySelectorAll('.btn-add-cart');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const updateCartUI = () => {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        
        localStorage.setItem('cart', JSON.stringify(cart));
    };

    addButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            
            const card = button.closest('.product-card');
            const product = {
                id: index, 
                name: card.querySelector('h3').textContent,
                price: card.querySelector('.price').textContent,
                image: card.querySelector('img').src,
                quantity: 1
            };

            const existingProductIndex = cart.findIndex(item => item.name === product.name);

            if (existingProductIndex > -1) {
                cart[existingProductIndex].quantity += 1;
            } else {
                cart.push(product);
            }
            
            const originalText = button.innerHTML;
            button.style.backgroundColor = "#27ae60"; 
            button.innerHTML = '<i class="fas fa-check"></i> ¡Agregado!';
            
            setTimeout(() => {
                button.style.backgroundColor = ""; 
                button.innerHTML = originalText;
            }, 1000);

            updateCartUI();
        });
    });
    updateCartUI();
});