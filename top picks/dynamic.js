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

const list = document.querySelector('.foods');

list.style.listStyle = 'none';
list.style.padding = '5px';
list.style.margin = '5px';

function showpicks(picks){
    picks.forEach(pick => {
        const li = document.createElement('li');
        li.textContent = `${pick.name}, ${pick.detail}, ${pick.rating}/10`;
        li.setAttribute('title', `Rated ${pick.rating} out of 10`);
        if (pick.rating > 8) {
            li.classList.add('favourite');
        }
        list.append(li);    
    });
}
showpicks(foods);

const favourites = document.querySelectorAll('.favourite');
console.log(`Favourites: ${favourites.length}`);

