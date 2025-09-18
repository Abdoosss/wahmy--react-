import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";
import img7 from "../assets/7.png";

export const PRODUCTS = [
    { 
        id: 1, 
        title: "Beef Deluxe", 
        desc: "Premium beef patty with fresh vegetables and special sauce. Juicy beef patty with premium ingredients.", 
        price: 60, 
        category: "burgers", 
        img: img1
    },
    { 
        id: 2, 
        title: "Cheese Special", 
        desc: "Double beef with melted cheddar and crispy bacon. Two beef patties with melted cheese.", 
        price: 75, 
        category: "burgers", 
        img: img2
    },
    { 
        id: 3, 
        title: "Chicken Supreme", 
        desc: "Crispy chicken breast with lettuce and mayo. Crispy chicken breast with special sauce.", 
        price: 50, 
        category: "chicken", 
        img: img3
    },
    { 
        id: 4, 
        title: "Bacon Special", 
        desc: "Beef patty with crispy bacon and BBQ sauce. Golden, salty, and dangerously addictive.", 
        price: 55, 
        category: "burgers", 
        img: img5
    },
    { 
        id: 5, 
        title: "Veggie Delight", 
        desc: "Plant-based patty with fresh vegetables. Get the best of both worlds: juicy beef patties paired with fresh, crispy vegetables.", 
        price: 40, 
        category: "vegetarian", 
        img: img6
    },
    // Hero products added to menu
    { 
        id: 6, 
        title: "Double Cheese", 
        desc: "Two beef patties with melted cheese. Double the beef, double the flavor.", 
        price: 80, 
        category: "burgers", 
        img: img1
    },
    { 
        id: 7, 
        title: "Crispy Fries", 
        desc: "Golden, salty, and dangerously addictive. Perfect side to complement any burger.", 
        price: 25, 
        category: "sides", 
        img: img3
    },
    ];