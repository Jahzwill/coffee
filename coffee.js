let cart = []; // Cart array

// Smooth scroll helper
function scrollTo(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Modal system (simple alert for now, customizable)
function openModal(message) {
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;top:20%;left:50%;transform:translateX(-50%);background:white;padding:2rem;border-radius:20px;box-shadow:0 20px 50px rgba(0,0,0,0.5);z-index:1000;text-align:center;max-width:400px;';
    modal.innerHTML = `<h3>${message}</h3><p>Coming soon! <button class="btn" onclick="this.parentElement.parentElement.remove()" style="margin-top:1rem;">Close</button></p>`;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    setTimeout(() => modal.remove(), 5000); // Auto-close
}

// Add to cart
function addToCart(item, price) {
    const qty = parseInt(document.getElementById(item.toLowerCase().replace(' ', '-') + '-qty').value);
    cart.push({ item, price, qty });
    updateCart();
    alert(`${qty}x ${item} added to cart!`);
}

// Update cart display
function updateCart() {
    const total = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);
    document.getElementById('cart-summary').innerHTML = `Cart: ${cart.length} items | Total: $${total.toFixed(2)}`;
}

// Checkout
function checkout() {
    if (cart.length === 0) return alert('Cart empty!');
    openModal(`Order total: $${cart.reduce((sum, c) => sum + (c.price * c.qty), 0).toFixed(2)}<br>Thanks for ordering!`);
    cart = []; updateCart();
}

// Nav smooth scroll
document.querySelectorAll('nav a').forEach(a => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
        scrollTo(a.getAttribute('href').slice(1));
    });
});

// Order form (add to #order)
document.getElementById('order').innerHTML += `
    <form style="max-width:500px;margin:2rem auto;background:white;padding:2rem;border-radius:20px;box-shadow:0 15px 40px rgba(0,0,0,0.1);">
        <h3>Quick Order Form</h3>
        <input type="text" placeholder="Name" style="width:100%;padding:1rem;margin:0.5rem 0;border:1px solid #ddd;border-radius:10px;">
        <input type="email" placeholder="Email" style="width:100%;padding:1rem;margin:0.5rem 0;border:1px solid #ddd;border-radius:10px;">
        <textarea placeholder="Order notes" style="width:100%;padding:1rem;margin:0.5rem 0;border:1px solid #ddd;border-radius:10px;height:100px;"></textarea>
        <button type="submit" class="btn" style="width:100%;">Submit Order</button>
    </form>
`;
document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    openModal('Order submitted! Check your email.');
});

// Simple service slider (rotate cards)
let slideIndex = 0;
function nextSlide() {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(c => c.style.display = 'none');
    slideIndex = (slideIndex + 3) % cards.length; // Show 3 at a time
    for (let i = 0; i < 3 && i + slideIndex < cards.length; i++) {
        cards[(slideIndex + i) % cards.length].style.display = 'block';
    }
    setTimeout(nextSlide, 5000);
}
nextSlide(); // Auto-slide services

// Toast notifications
function toast(msg) {
    const t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#4CAF50;color:white;padding:1rem 2rem;border-radius:20px;transform:translateX(300px);transition:0.3s;z-index:1000;';
    document.body.appendChild(t);
    setTimeout(() => t.style.transform = 'translateX(0)', 100);
    setTimeout(() => t.remove(), 3000);
}

// Update addToCart & checkout to use toast
// (Replace alert with toast('Item added!'); in addToCart, toast('Checkout complete! 🎉'); in checkout)

// Parallax on scroll
window.addEventListener('scroll', () => {
    document.querySelector('#hero h1').style.transform = `translateY(${window.scrollY * 0.5}px)`;
});
