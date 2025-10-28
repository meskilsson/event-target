const cont = document.getElementById('container');
const addBtn = document.getElementById('add-btn');
const boxes = document.querySelectorAll('.box');


addBtn.addEventListener('click', () => {
    const box = document.createElement('div');
    box.classList.add('box');
    cont.appendChild(box);
});

cont.addEventListener('click', (e) => {
    if (e.target.matches('.box')) {
        e.target.classList.toggle('clicked');
    }
});