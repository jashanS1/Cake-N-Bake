document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // ==========================================
    // Menu Data
    // ==========================================
    const menuData = [
        {
            id: "pizza",
            name: "Pizza",
            type: "table",
            headers: ["Item", "7 inch", "9 inch"],
            items: [
                { name: "Onion / Tomato / Capsicum", price7: "₹69", price9: "₹99" },
                { name: "Corn", price7: "₹79", price9: "₹109" },
                { name: "Mushroom", price7: "₹79", price9: "₹109" },
                { name: "Paneer", price7: "₹89", price9: "₹119" },
                { name: "Veg Double (Onion+Capsicum)", price7: "₹79", price9: "₹109" },
                { name: "Capsicum & Corn", price7: "₹79", price9: "₹109" },
                { name: "Mushroom & Capsicum", price7: "₹89", price9: "₹119" },
                { name: "Mushroom & Paneer", price7: "₹89", price9: "₹129" },
                { name: "Paneer & Corn", price7: "₹99", price9: "₹129" },
                { name: "Veg Loaded (Deluxe)", price7: "₹109", price9: "₹139" },
                { name: "Farm Fresh", price7: "₹119", price9: "₹149" },
                { name: "Paneer Makhani", price7: "₹119", price9: "₹169" },
                { name: "Tandoori Paneer", price7: "₹119", price9: "₹179" },
                { name: "Paneer Tikka", price7: "₹119", price9: "₹179" },
                { name: "Cake N Bake Special Pizza", price7: "₹129", price9: "₹189" }
            ]
        },
        {
            id: "tacos",
            name: "Tacos",
            type: "list",
            items: [
                { name: "Veg Taco", price: "₹59" },
                { name: "Crispy Paneer Tikka Taco", price: "₹69" },
                { name: "Cheesy Taco", price: "₹79" },
                { name: "Makhani Paneer Taco", price: "₹79" },
                { name: "Cake N Bake Special Taco", price: "₹89" }
            ]
        },
        {
            id: "quick-bites",
            name: "Quick Bites",
            type: "list",
            items: [
                { name: "Veg Spring Roll", price: "₹79" },
                { name: "Mushroom Duplex", price: "₹139" },
                { name: "Cheese Finger", price: "₹150" },
                { name: "Cheese Corn Roll", price: "₹150" },
                { name: "Paneer Kabab (4pc)", price: "₹150" },
                { name: "Dahi Kabab (1pc)", price: "₹70" },
                { name: "Cheese Pocket (2pc)", price: "₹100" }
            ]
        },
        {
            id: "shakes",
            name: "Shakes",
            type: "list",
            items: [
                { name: "Vanilla", price: "₹89" },
                { name: "Butterscotch", price: "₹99" },
                { name: "Strawberry", price: "₹99" },
                { name: "Mango", price: "₹99" },
                { name: "Chocolate Oreo", price: "₹109" },
                { name: "Chocolate KitKat", price: "₹129" },
                { name: "Lotus Biscoff", price: "₹159" }
            ]
        },
        {
            id: "momos",
            name: "Momo's",
            type: "list",
            items: [
                { name: "Steam", price: "₹59" },
                { name: "Fry", price: "₹69" },
                { name: "Creamy", price: "₹79" },
                { name: "Crispy", price: "₹89" },
                { name: "Gravy", price: "₹99" },
                { name: "Chilly", price: "₹109" }
            ]
        },
        {
            id: "noodles",
            name: "Noodles",
            type: "list",
            items: [
                { name: "Veg", price: "₹99" },
                { name: "Chilly Garlic", price: "₹109" },
                { name: "Schezwan", price: "₹109" },
                { name: "Veg Hakka", price: "₹119" },
                { name: "Cake N Bake Special", price: "₹129" }
            ]
        },
        {
            id: "fries",
            name: "French Fries",
            type: "list",
            items: [
                { name: "Classic", price: "₹79" },
                { name: "Peri Peri", price: "₹89" },
                { name: "Cheesy", price: "₹99" },
                { name: "Loaded", price: "₹109" }
            ]
        },
        {
            id: "potato-twister",
            name: "Potato Twister",
            type: "list",
            items: [
                { name: "Makhani", price: "₹69" },
                { name: "Peri Peri", price: "₹79" },
                { name: "Chilly Garlic", price: "₹79" },
                { name: "Tandoori", price: "₹79" },
                { name: "Cheesy", price: "₹89" }
            ]
        },
        {
            id: "pasta",
            name: "Pasta",
            type: "list",
            items: [
                { name: "White Sauce", price: "₹99" },
                { name: "Red Sauce", price: "₹109" },
                { name: "Mix Sauce", price: "₹119" },
                { name: "Tandoori Sauce", price: "₹119" },
                { name: "Makhani", price: "₹119" },
                { name: "Special Bake Pasta", price: "₹139" }
            ]
        },
        {
            id: "wraps",
            name: "Wraps",
            type: "list",
            items: [
                { name: "Veg", price: "₹69" },
                { name: "Makhani", price: "₹79" },
                { name: "Crispy Paneer Tikki", price: "₹89" },
                { name: "Cheese Chilly", price: "₹99" },
                { name: "Mushroom Chilly", price: "₹95" }
            ]
        },
        {
            id: "burgers",
            name: "Burgers",
            type: "list",
            items: [
                { name: "Aloo Tikki", price: "₹35" },
                { name: "Veg Crispy", price: "₹39" },
                { name: "Veg Cheese", price: "₹49" },
                { name: "Crispy Paneer Tikki", price: "₹59" },
                { name: "Veg Tandoori", price: "₹59" },
                { name: "Veg Makhani", price: "₹59" },
                { name: "Cheese Slice", price: "₹69" },
                { name: "Pizza Burger", price: "₹79" }
            ]
        },
        {
            id: "sandwiches",
            name: "Sandwiches",
            type: "list",
            items: [
                { name: "Club", price: "₹25" },
                { name: "Veg Cold Paneer", price: "₹29" },
                { name: "Veg Club Grilled", price: "₹79" },
                { name: "Veg Makhani Grilled", price: "₹89" },
                { name: "Paneer & Corn Grilled", price: "₹99" },
                { name: "Tandoori Grilled", price: "₹99" },
                { name: "Veg Overloaded Grilled", price: "₹109" }
            ]
        },
        {
            id: "chinese",
            name: "Chinese",
            type: "list",
            items: [
                { name: "Veg Gravy Manchurian", price: "₹99" },
                { name: "Veg Dry Manchurian", price: "₹129" },
                { name: "Honey Chilly Cauliflower", price: "₹139" },
                { name: "Chilly Potato", price: "₹139" },
                { name: "Honey Chilly Potato", price: "₹149" },
                { name: "Chilly Chaap", price: "₹149" },
                { name: "Veg Gravy Cheese Chilly", price: "₹149" },
                { name: "Dry Cheese Chilly", price: "₹169" }
            ]
        },
        {
            id: "chaat",
            name: "Golgappa & Chaat",
            type: "list",
            items: [
                { name: "Golgappe / Chaat Satrangi Golgappe", price: "₹40" },
                { name: "Stuffed Golgappe", price: "₹50" },
                { name: "Bhalla Papri Chaat", price: "₹50" },
                { name: "Dahi Bhalle", price: "₹70" }
            ]
        },
        {
            id: "mocktails",
            name: "Mocktails",
            type: "list",
            items: [
                { name: "Mint Mojito", price: "₹69" },
                { name: "Blue Ocean Mojito", price: "₹79" },
                { name: "Green Apple Mojito", price: "₹79" },
                { name: "Watermelon Mojito", price: "₹79" },
                { name: "Passion Fruit Mojito", price: "₹89" }
            ]
        }
    ];

    // ==========================================
    // Render Menu Tabs & Content
    // ==========================================
    const tabsContainer = document.getElementById('menu-tabs');
    const contentContainer = document.getElementById('menu-content');
    const searchInput = document.getElementById('menu-search-input');
    
    let activeCategory = menuData[0].id;
    let currentSearchTerm = "";

    function renderTabs() {
        tabsContainer.innerHTML = '';
        menuData.forEach(category => {
            const btn = document.createElement('button');
            btn.className = `menu-tab-btn ${category.id === activeCategory ? 'active' : ''}`;
            btn.textContent = category.name;
            btn.onclick = () => {
                activeCategory = category.id;
                document.querySelectorAll('.menu-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderContent();
            };
            tabsContainer.appendChild(btn);
        });
    }

    function renderContent() {
        const category = menuData.find(c => c.id === activeCategory);
        if (!category) return;

        let filteredItems = category.items;
        if (currentSearchTerm) {
            filteredItems = category.items.filter(item => 
                item.name.toLowerCase().includes(currentSearchTerm.toLowerCase())
            );
        }

        let html = `<h3 class="menu-category-title">${category.name}</h3>`;

        if (filteredItems.length === 0) {
            html += `<p style="color: var(--clr-text-light);">No items found matching "${currentSearchTerm}".</p>`;
        } else if (category.type === 'table') {
            html += `
                <div class="pizza-table-wrapper">
                    <table class="pizza-table">
                        <thead>
                            <tr>
                                <th>${category.headers[0]}</th>
                                <th>${category.headers[1]}</th>
                                <th>${category.headers[2]}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${filteredItems.map(item => `
                                <tr>
                                    <td>${item.name}</td>
                                    <td class="pizza-price">${item.price7}</td>
                                    <td class="pizza-price">${item.price9}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else {
            html += `
                <div class="menu-list">
                    ${filteredItems.map(item => `
                        <div class="menu-item">
                            <span class="menu-item-name">${item.name}</span>
                            <span class="menu-item-price">${item.price}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        contentContainer.innerHTML = html;
    }

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        currentSearchTerm = e.target.value;
        // Optionally search across all categories if desired, 
        // but it's simpler and expected to filter current active tab or switch to a "search results" view.
        // For this implementation, it filters the current active tab. 
        renderContent();
    });

    // Initial render
    renderTabs();
    renderContent();

    // ==========================================
    // Order Form Handling
    // ==========================================
    const orderForm = document.getElementById('orderForm');
    const formSuccess = document.getElementById('formSuccess');

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic validation is handled by HTML5 attributes (required, pattern)
        // Here we just show success and optionally could redirect to WhatsApp
        
        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const outlet = document.getElementById('outletSelect').value;
        const item = document.getElementById('orderItem').value;
        const message = document.getElementById('orderMessage').value;

        // Show success message
        formSuccess.style.display = 'block';
        orderForm.reset();

        // Optional: Open WhatsApp automatically after form submit
        const waMessage = `Hi, I'm ${name}. I'd like to place an order at the ${outlet} outlet.
Item: ${item}
Phone: ${phone}
Message: ${message}`;
        
        // Timeout to let them see success message before redirect
        setTimeout(() => {
            formSuccess.style.display = 'none';
            window.open(`https://wa.me/917404968358?text=${encodeURIComponent(waMessage)}`, '_blank');
        }, 2000);
    });
});
