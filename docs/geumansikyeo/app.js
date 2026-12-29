const $ = (id) => document.getElementById(id);
const won = (n) => n.toLocaleString('ko-KR') + '원';
const RUN = 8.3 * 3.5 * 65 / 200; // 65kg, 시속 8km, 1분에 쓰는 kcal
const DISHES = [['a02', '양념치킨', 23000, 1200], ['e02', '페퍼로니 피자', 25900, 950], ['a05', '앞다리 족발', 38000, 800], ['g04', '떡튀순김 세트', 21900, 1050], ['b03', '로제 떡볶이', 16000, 800], ['c05', '비빔밥', 10000, 580]];
let pick = 0, timers = [];
DISHES.forEach(([img, name, price], i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'dish'; b.setAttribute('aria-pressed', i === 0);
  b.innerHTML = `<img src="img/${img}.webp" alt="" width="360" height="360"><b>${name}</b><span>${won(price)}</span>`;
  b.onclick = () => { pick = i; [...$('menu').children].forEach((x, k) => x.setAttribute('aria-pressed', k === i)); };
  $('menu').append(b);
});
function step(n, say, sub, who, mode) {
  $('say').textContent = say; $('sub').textContent = sub; $('who').src = `img/${who}.webp`; $('scene').className = 'scene ' + mode;
  [...$('steps').children].forEach((li, i) => li.classList.toggle('on', i <= n));
}
$('order').onclick = () => {
  const [, name, price, kcal] = DISHES[pick];
  $('pick').hidden = $('order').hidden = true; $('run').hidden = false; $('done').hidden = true; $('scene').hidden = false;
  step(0, '주문을 받았어요', `${name}, 결제 0원`, 'p_bell', 'bob');
  const at = (ms, f) => timers.push(setTimeout(f, ms));
  at(2000, () => step(1, '열심히 안 만드는 중', '빈 프라이팬이 달궈졌어요', 'p_cook2', 'bob'));
  at(5000, () => step(2, '빈 상자가 출발했어요', '앱에서는 5~10분, 여기서는 6초', 'r_scooter1', 'ride'));
  at(11000, () => {
    step(3, '도착했어요. 상자는 비었어요', `${name} 대신 돈이 남았어요`, 'p_coin', '');
    $('won').textContent = won(price); $('km').textContent = (kcal / RUN / 60 * 8).toFixed(1) + 'km'; $('done').hidden = false;
  });
};
$('again').onclick = () => { timers.forEach(clearTimeout); timers = []; $('run').hidden = true; $('pick').hidden = $('order').hidden = false; $('order').focus({ preventScroll: true }); };
function calc() {
  const p = +$('price').value, t = +$('times').value, n = t * 4.3;
  $('priceOut').textContent = won(p); $('timesOut').textContent = t + '번';
  $('month').textContent = won(Math.round(p * n / 1000) * 1000);
  $('runs').textContent = `먹었다면 ${Math.round(n * 900 / RUN / 60)}시간쯤 뛰어야 했을 열량도 함께 남아요.`;
}
$('price').oninput = $('times').oninput = calc; calc();
