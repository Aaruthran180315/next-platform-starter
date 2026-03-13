export const categories = [
    {
        id: 'fruits',
        name: 'Fresh Fruits',
        emoji: '🍎',
        description: 'Hand-picked seasonal and exotic fruits sourced daily from local farms and trusted suppliers.',
        color: 'bg-red-50',
        borderColor: 'border-red-200'
    },
    {
        id: 'vegetables',
        name: 'Fresh Vegetables',
        emoji: '🥬',
        description: 'Farm-fresh vegetables delivered every morning to ensure the highest quality and taste.',
        color: 'bg-green-50',
        borderColor: 'border-green-200'
    },
    {
        id: 'juices',
        name: 'Fresh Juices',
        emoji: '🧃',
        description: 'Made-to-order juices and smoothies from 100% fresh fruits with no added sugar or preservatives.',
        color: 'bg-orange-50',
        borderColor: 'border-orange-200'
    },
    {
        id: 'dry-fruits',
        name: 'Dry Fruits & Nuts',
        emoji: '🥜',
        description: 'Premium quality dry fruits, nuts, and seeds sourced from the finest growers.',
        color: 'bg-amber-50',
        borderColor: 'border-amber-200'
    }
];

export const products = [
    // Fruits
    { id: 1, name: 'Alphonso Mango', category: 'fruits', price: 450, unit: 'kg', emoji: '🥭', badge: 'Seasonal', description: 'The king of mangoes, known for its rich flavour and golden pulp.' },
    { id: 2, name: 'Banana (Nendran)', category: 'fruits', price: 60, unit: 'kg', emoji: '🍌', description: 'Kerala Nendran bananas, perfect for chips or ripened eating.' },
    { id: 3, name: 'Pomegranate', category: 'fruits', price: 220, unit: 'kg', emoji: '🍎', description: 'Ruby-red, juicy pomegranates packed with antioxidants.' },
    { id: 4, name: 'Watermelon', category: 'fruits', price: 30, unit: 'kg', emoji: '🍉', description: 'Sweet and refreshing, perfect for the Chennai summer.' },
    { id: 5, name: 'Sapota (Chikoo)', category: 'fruits', price: 120, unit: 'kg', emoji: '🟤', description: 'Sweet, malty-flavoured sapota sourced from Karnataka.' },
    { id: 6, name: 'Guava', category: 'fruits', price: 80, unit: 'kg', emoji: '🍐', badge: 'Popular', description: 'Crisp and flavourful guavas, rich in Vitamin C.' },
    { id: 7, name: 'Papaya', category: 'fruits', price: 50, unit: 'kg', emoji: '🟠', description: 'Ripe, golden papayas loaded with digestive enzymes.' },
    { id: 8, name: 'Dragon Fruit', category: 'fruits', price: 350, unit: 'kg', emoji: '🐉', badge: 'Exotic', description: 'Vibrant, exotic dragon fruit with a mildly sweet taste.' },

    // Vegetables
    { id: 9, name: 'Tomato', category: 'vegetables', price: 40, unit: 'kg', emoji: '🍅', description: 'Farm-fresh tomatoes, ideal for curries and chutneys.' },
    { id: 10, name: 'Green Chilli', category: 'vegetables', price: 80, unit: 'kg', emoji: '🌶️', description: 'Fiery green chillies for that perfect South Indian kick.' },
    { id: 11, name: 'Curry Leaves', category: 'vegetables', price: 10, unit: 'bunch', emoji: '🌿', badge: 'Essential', description: 'Fragrant curry leaves, a staple in every South Indian kitchen.' },
    { id: 12, name: 'Drumstick', category: 'vegetables', price: 60, unit: 'kg', emoji: '🥒', description: 'Tender drumsticks, perfect for sambar and curries.' },
    { id: 13, name: 'Ladies Finger (Okra)', category: 'vegetables', price: 50, unit: 'kg', emoji: '🟢', description: 'Fresh, tender okra for stir-fries and curries.' },
    { id: 14, name: 'Brinjal', category: 'vegetables', price: 45, unit: 'kg', emoji: '🍆', description: 'Purple brinjals for traditional ennai kathirikai and more.' },
    { id: 15, name: 'Coconut', category: 'vegetables', price: 35, unit: 'piece', emoji: '🥥', badge: 'Daily Essential', description: 'Fresh coconuts for cooking, chutney, and temple offerings.' },
    { id: 16, name: 'Bitter Gourd', category: 'vegetables', price: 70, unit: 'kg', emoji: '🥒', description: 'Fresh bitter gourd, valued for its health benefits.' },

    // Juices
    { id: 17, name: 'Sugarcane Juice', category: 'juices', price: 40, unit: 'glass', emoji: '🥤', badge: 'Bestseller', description: 'Freshly pressed sugarcane juice with a hint of ginger and lime.' },
    { id: 18, name: 'Tender Coconut Water', category: 'juices', price: 50, unit: 'piece', emoji: '🥥', description: 'Naturally refreshing tender coconut water, straight from the shell.' },
    { id: 19, name: 'Mango Lassi', category: 'juices', price: 70, unit: 'glass', emoji: '🥭', badge: 'Seasonal', description: 'Creamy mango lassi made with fresh Alphonso pulp and curd.' },
    { id: 20, name: 'Watermelon Juice', category: 'juices', price: 50, unit: 'glass', emoji: '🍉', description: 'Chilled, refreshing watermelon juice with no added sugar.' },
    { id: 21, name: 'Mixed Fruit Juice', category: 'juices', price: 80, unit: 'glass', emoji: '🍹', description: 'A blend of seasonal fruits for a burst of vitamins.' },

    // Dry Fruits
    { id: 22, name: 'Cashew Nuts', category: 'dry-fruits', price: 900, unit: 'kg', emoji: '🥜', badge: 'Premium', description: 'Whole, crunchy Goan cashews, roasted to perfection.' },
    { id: 23, name: 'Almonds (Badam)', category: 'dry-fruits', price: 850, unit: 'kg', emoji: '🌰', description: 'California almonds, perfect for snacking and health drinks.' },
    { id: 24, name: 'Pistachios', category: 'dry-fruits', price: 1200, unit: 'kg', emoji: '🟢', badge: 'Premium', description: 'Iranian pistachios, lightly salted and roasted.' },
    { id: 25, name: 'Dates (Khajoor)', category: 'dry-fruits', price: 400, unit: 'kg', emoji: '🟤', description: 'Soft, sweet Medjool-style dates, perfect for a natural energy boost.' },
    { id: 26, name: 'Raisins (Kismis)', category: 'dry-fruits', price: 350, unit: 'kg', emoji: '🍇', description: 'Sweet, seedless raisins ideal for payasam and snacking.' }
];

export const testimonials = [
    {
        name: 'Lakshmi Narayan',
        text: 'I have been buying fruits from Pazhamudir Plus for over 5 years. The quality is always excellent and the prices are very reasonable.',
        rating: 5
    },
    {
        name: 'Priya Ramesh',
        text: 'The freshest vegetables in Anna Nagar! Their sugarcane juice is absolutely divine on a hot day.',
        rating: 5
    },
    {
        name: 'Karthik Sundaram',
        text: 'Love the variety of exotic fruits they stock. The staff is always helpful and the produce is top-notch.',
        rating: 5
    }
];
