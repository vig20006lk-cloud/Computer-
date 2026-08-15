export const offers = [
  {
    id: 'off_1',
    code: 'WELCOME50',
    title: '50% OFF on First Order',
    description: 'Get 50% discount up to ₹120 on your very first order with FoodieExpress!',
    discount: 50,
    type: 'percent',
    maxDiscount: 120,
    minOrder: 199,
    validity: 'Valid till 31 Dec 2025',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
    badge: 'NEW USER'
  },
  {
    id: 'off_2',
    code: 'BIRYANILOVE',
    title: 'Flat ₹100 OFF on Biryani',
    description: 'Enjoy delicious Biryani with flat ₹100 instant discount.',
    discount: 100,
    type: 'flat',
    minOrder: 399,
    validity: 'Valid till 30 Jun 2025',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',
    badge: 'POPULAR'
  },
  {
    id: 'off_3',
    code: 'PIZZAPARTY',
    title: '20% OFF on Pizzas & Burgers',
    description: 'Order your favorite pizzas and fast food with 20% savings.',
    discount: 20,
    type: 'percent',
    maxDiscount: 150,
    minOrder: 299,
    validity: 'Valid on Weekends',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
    badge: 'WEEKEND SPECIAL'
  },
  {
    id: 'off_4',
    code: 'FREEDEL',
    title: 'Free Delivery Offer',
    description: 'Zero delivery fee on all orders above ₹249.',
    discount: 40,
    type: 'flat',
    minOrder: 249,
    validity: 'Limited Time Offer',
    image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=600',
    badge: 'FREE DELIVERY'
  }
];
