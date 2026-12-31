const search = document.querySelector('#search');
const buttons = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.card')];
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
let active = 'Toutes';
function update(){
  const q = search.value.trim().toLocaleLowerCase('fr');
  let visible = 0;
  cards.forEach(card=>{
    const category = card.dataset.category;
    const haystack = (card.dataset.search + ' ' + card.innerText).toLocaleLowerCase('fr');
    const show = (active === 'Toutes' || category === active) && (!q || haystack.includes(q));
    card.hidden = !show;
    if(show) visible++;
  });
  count.textContent = visible;
  empty.hidden = visible !== 0;
}
buttons.forEach(button=>button.addEventListener('click',()=>{
  active = button.dataset.filter;
  buttons.forEach(b=>b.classList.toggle('active',b===button));
  update();
}));
search.addEventListener('input',update);
