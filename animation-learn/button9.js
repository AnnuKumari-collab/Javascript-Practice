const butn = document.getElementById('butn');
const countText = document.getElementById('count');
let countClick = 0;

function addOne() {
  countClick++;
  countText.textContent = countClick;
  countText.classList.add('pop');
}

butn.addEventListener('click', addOne);

countText.addEventListener('animationend', function () {
  countText.classList.remove('pop');
});