const $ = selector => document.querySelector(selector);
const apps = [
  ['ValuMetric', $('h3').textContent, $('#copy p').textContent, [
    ['screen-eic','Company research'],['audit','Research workbench'],['screen-statements','Statements and ratios'],
    ['screen-assumptions','Scenarios'],['screen-preview','Model preview'],['screen-export','Export and history'],['screen-decision','Decision review']]],
  ['Charter Prep','What should I revise next?', 'Use your own study PDFs, practise against a timer and revisit missed questions. Keep formulas, flashcards and mock scores together.', [
    ['practice','Practice dashboard'],['formulas','Formula library'],['mistakes','Mistakes and flashcards']]],
  ['AlphaScout','Which applications need a follow-up?', 'Find finance jobs, save promising openings and track applications. Export your shortlist to a spreadsheet when you want to review it elsewhere.', [
    ['roles','Finance job search'],['tracker','Application tracker'],['search','Opportunities in light mode']]]
];
let current = 0, frame = 0;
function show(app, index) {
  current = app;
  const [name, title, body, shots] = apps[app];
  frame = (index + shots.length) % shots.length;
  const [file, caption] = shots[frame];
  document.querySelectorAll('[data-app]').forEach((button,i) => button.setAttribute('aria-pressed',String(app === i)));
  $('#copy h3').textContent = title;
  $('#copy p').textContent = body;
  $('#shot').src = 'assets/analystdeck/' + file + '.png';
  $('#shot').alt = name + ' — ' + caption;
  $('#caption').textContent = (frame+1) + ' / ' + shots.length + ' · ' + caption;
}
document.querySelectorAll('[data-app]').forEach((button,i) => button.onclick = () => show(i,0));
$('#prev').onclick = () => show(current,frame-1);
$('#next').onclick = () => show(current,frame+1);
$('.zoom').onclick = () => {
  $('dialog img').src = $('#shot').src;
  $('dialog img').alt = $('#shot').alt;
  $('dialog').showModal();
};
$('#close').onclick = () => $('dialog').close();

const bills = [['Camera rental',18000,'12 Jan'],['Sound crew',12000,'14 Jan'],['Transport',6500,'10 Jan']];
const money = n => '₹' + n.toLocaleString('en-IN');
const paid = [false,false,true];
function update() {
  let due = 0;
  bills.forEach(([name, amount],i) => {
    if (!paid[i]) due += amount;
    const button = $('#bill'+i);
    button.textContent = paid[i] ? 'Paid · Undo' : 'Mark paid';
    button.setAttribute('aria-label', name + ' · ' + button.textContent);
    button.classList.toggle('paid',paid[i]);
  });
  $('output').textContent = money(due);
}
bills.forEach(([name,amount,date],i) => {
  const row = document.createElement('div');
  row.innerHTML = '<div>'+name+'<small>Due '+date+'</small></div><b>'+money(amount)+'</b><button id="bill'+i+'"></button>';
  $('#bills').append(row);
  row.querySelector('button').onclick = () => { paid[i] = !paid[i]; update(); };
});
$('#reset').onclick = () => { paid.splice(0,3,false,false,true); update(); };
update();
