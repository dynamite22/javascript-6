const title = document.querySelector('h1');

title.textContent = 'MY TOP FOODS';
title.style.color= 'brown';
title.style.fontSize = '20px';

const foods = [
    {name:"Beans", detail:"mashed ones", rating: 7},
    {name:"Yam", detail:"pounded", rating: 8},
    {name:"Spaghetti", detail:"stir fry", rating: 7},
    {name:"Hot-dog", detail:"snack", rating: 4},
    {name:"Fish", detail:"boiled ones", rating: 4},
    {name:"chicken", detail:"all types", rating: 8.5},
    {name:"Egg", detail:"fried", rating: 9},
    {name:"Potato", detail:"all forms", rating: 6},
    {name:"Noodles", detail:"all", rating: 5},
    {name:"pancake", detail:"with honey", rating: 10},

]

const morePicks = [
    {name:"Pizza", detail:"more cheese", rating: 7},
    {name:"Donought", detail:"with jam", rating: 6},
    {name:"Meatpie", detail:"plenty meat", rating: 8},
    {name:"Bread", detail:"brown one", rating: 9.5},
    {name:"Eggrolls", detail:"fluffy ones", rating: 9},
    {name:"Turkey", detail:"all types", rating: 8},
    {name:"garri", detail:"rightly seasoned", rating: 10},

]

const list = document.querySelector('.foods');

list.style.listStyle = 'none';
list.style.padding = '5px';
list.style.margin = '5px';

const count = document.querySelector('.count');
const addButton = document.querySelector('.btn');
const favButton = document.querySelector('.fav-btn');
const aboutButton = document.querySelector('.about-btn');
const closeButton = document.querySelector('.close-btn');
const popup = document.querySelector('.popup');

function addItem(pick) {
    const li = document.createElement('li');
    li.textContent = `${pick.name}, ${pick.detail}, ${pick.rating}/10`;
    li.setAttribute('title', `Rated ${pick.rating} out of 10`);
    if (pick.rating >= 9) {
        li.classList.add('favourite');
    }
    list.append(li);
}

function updateCount() {
    count.textContent = `You have ${list.children.length} picks`;
}

function showPicks(picks) {
    picks.forEach(pick => addItem(pick));
    updateCount();
}
showPicks(foods);

const favourites = document.querySelectorAll('.favourite');
console.log(`Favourites: ${favourites.length}`);

addButton.addEventListener('click', () => {
    const index = Math.floor(Math.random() * morePicks.length);
    addItem(morePicks[index]);
    updateCount();
});

list.addEventListener('click', e => {
    if (e.target.tagName === 'LI') {
        e.target.remove();
        updateCount();
    }
});

favButton.addEventListener('click', () => {
    list.classList.toggle('favourites-only');
});

aboutButton.addEventListener('click', () => {
    popup.classList.add('show');
});

closeButton.addEventListener('click', () => {
    popup.classList.remove('show');
});

popup.addEventListener('click', e => {
    if (e.target === popup) {
        popup.classList.remove('show');
    }
});

