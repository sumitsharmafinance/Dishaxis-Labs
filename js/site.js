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

const examples = [
  {
    question: 'Can we ship today’s order?',
    problem: 'A factory needs to send out 100 chairs. The workshop counts finished chairs, but the dispatch team has to call around to find out how many are packed.',
    solution: 'We’d give both teams one packing list. As each batch is packed, everyone can see how many chairs are left.',
    hint: 'Mark the first batch as packed.',
    title: 'Order 104 · 100 chairs', metric: 'Chairs left to pack', action: 'Packed', done: 'Packed',
    rows: [['Batch A','40 chairs',40],['Batch B','35 chairs',35],['Batch C','25 chairs',25]]
  },
  {
    question: 'What should we reorder?',
    problem: 'A shopkeeper often finds out an item has run out when a customer asks for it.',
    solution: 'We’d compare stock on hand with the minimum you set for each product. Staff could see what needs ordering and what someone has already ordered.',
    hint: 'Mark tea as ordered to take it off the shopping list.',
    title: 'Low stock', metric: 'Products still to order', action: 'Ordered', done: 'Ordered',
    rows: [['Tea','2 left · minimum 5',1],['Rice','4 left · minimum 8',1],['Soap','3 left · minimum 6',1]]
  },
  {
    question: 'Who still needs a reminder?',
    problem: 'Two receptionists share a clinic phone. When shifts change, it’s easy to call someone twice or miss an appointment reminder.',
    solution: 'We’d put the day’s appointments and reminder status on one list. The next receptionist could pick up exactly where the last one stopped.',
    hint: 'Mark the 10 am reminder as sent. No message will go out.',
    title: 'Tomorrow’s visits', metric: 'Reminders left to send', action: 'Mark sent', done: 'Sent',
    rows: [['10:00 am','Visit 01',1],['11:30 am','Visit 02',1],['2:00 pm','Visit 03',1]]
  },
  {
    question: 'How much is still due this month?',
    problem: 'A coaching centre receives fees by UPI, cash and bank transfer. Checking what’s due means matching receipts to a register.',
    solution: 'We’d bring payments from each class into one fee register. Record a receipt once and the unpaid total updates straight away.',
    hint: 'Record the maths fee and watch the balance change.',
    title: 'Monthly fees', metric: 'Fees still due', action: 'Mark paid', done: 'Paid', rupees:true,
    rows: [['Maths','Receipt pending',2500],['Science','Receipt pending',1800],['English','Receipt pending',1500]]
  },
  {
    question: 'Which customers are still waiting?',
    problem: 'A repair business gets requests by phone and WhatsApp. A job can get buried in the chat before anyone visits.',
    solution: 'We’d give the team a shared list of visits with a time and an assigned technician. The office could see who still needs help.',
    hint: 'Complete the AC service to update today’s list.',
    title: 'Today’s visits', metric: 'Jobs left today', action: 'Complete', done: 'Done',
    rows: [['AC service','10 am · Ravi',1],['Tap repair','1 pm · Neha',1],['Fan repair','4 pm · Ravi',1]]
  },
  {
    question: 'Have we paid the crew?',
    problem: 'A producer needs to check invoices, chats and spreadsheets to see which payments are still due.',
    solution: 'We’d put each vendor, due date and payment in one place so the team can see what’s outstanding before the next shoot.',
    hint: 'Mark the camera rental as paid.',
    title: 'Production expenses', metric: 'Outstanding balance', action: 'Mark paid', done: 'Paid', rupees:true,
    rows: [['Camera rental','Due 12 Jan',18000],['Sound crew','Due 14 Jan',12000],['Transport','Due 10 Jan',6500]]
  }
];
const choices = Array.from(document.querySelectorAll('.industries button'));
function selectExample(index) {
  const item = examples[index];
  const done = [false,false,true];
  choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  for (const key of ['question','problem','solution','metric']) $('#'+key).textContent = item[key];
  $('#try').textContent = 'Try it — ' + item.hint;
  $('#demo-title').textContent = item.title;
  $('#bills').replaceChildren();
  const money = n => '₹' + n.toLocaleString('en-IN');
  const controls = item.rows.map(([name,detail,n],i)=>{
    const row = document.createElement('div');
    const label = document.createElement('div');
    const sub = document.createElement('small');
    const amount = document.createElement('b');
    const button = document.createElement('button');
    label.textContent = name;
    label.append(sub);
    amount.textContent = item.rupees ? money(n) : '';
    button.onclick = () => { done[i] = !done[i]; update(); };
    row.append(label,amount,button);
    $('#bills').append(row);
    return {button,sub,name,detail,n};
  });
  function update(){
    let total = 0;
    controls.forEach(({button,sub,name,detail,n},i)=>{
      if (!done[i]) total+=n;
      sub.textContent = done[i] && index===3 ? 'Received' : detail;
      button.textContent = done[i] ? item.done+' · Undo' : item.action;
      button.setAttribute('aria-label',name+' · '+button.textContent);
      button.classList.toggle('paid',done[i]);
    });
    $('output').textContent = item.rupees ? money(total) : String(total);
  }
  $('#reset').onclick = () => { done.splice(0,3,false,false,true); update(); };
  update();
}
choices.forEach((button,i)=>button.onclick=()=>selectExample(i));
selectExample(0);
