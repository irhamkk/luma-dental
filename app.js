const $ = selector => document.querySelector(selector)
const services = [
  ['Check-up & clean', 'Rp350,000', '45 min', 'A conversation about your concerns, a dental exam, and a professional clean. We’ll share what we see and discuss any next steps with you.'],
  ['Teeth whitening', 'Rp1,800,000', '60 min', 'Talk through the shade you have in mind and see whether in-studio whitening suits you. Your dentist will confirm the full cost before you decide.'],
  ['Clear aligners', 'Rp12,000,000', '30 min', 'Meet your dentist for an initial assessment and digital scan. The starting price is for a set of aligners. We’ll explain the plan and total cost at your consultation.'],
  ['Kids’ dentistry', 'Rp250,000', '30 min', 'A friendly introduction to the chair, mirror, and tools. We’ll check your child’s teeth at their pace and leave time for your questions.']
]
const arrow = '<svg class="icon"><use href="#diagonal"/></svg>'
const dialog = $('dialog')
const panel = $('#panel')
const dropdown = $('#dropdown')
const menu = $('#menu')
const toggle = $('#treatToggle')
function showDropdown(open) {
  toggle.setAttribute('aria-expanded', open)
  dropdown.hidden = !open
}
function showMenu(open) {
  menu.setAttribute('aria-expanded', open)
  $('#nav').classList.toggle('open', open)
  if (!open) showDropdown(false)
}
menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') === 'false')
toggle.onclick = () => showDropdown(dropdown.hidden)
document.addEventListener('click', e => {
  if (!e.target.closest('.subnav')) showDropdown(false)
  if (!e.target.closest('header') || e.target.closest('nav a, [data-book], [data-service], .brand')) showMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || dialog.open) return
  if (!dropdown.hidden) { showDropdown(false); toggle.focus() }
  else if ($('#nav').classList.contains('open')) { showMenu(false); menu.focus() }
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('.subnav')) showDropdown(false)
  if (!e.target.closest('header')) showMenu(false)
})
matchMedia('(max-width: 940px)').onchange = () => showMenu(false)

services.forEach(([name, price], i) => {
  $('.cards').insertAdjacentHTML('beforeend', `<button class="card c${i}" data-service="${i}"><span class="art"></span>${arrow}<strong>${name}</strong><small>From ${price}</small></button>`)
  dropdown.insertAdjacentHTML('beforeend', `<button data-service="${i}">${name}</button>`)
})
let greeting = 0
$('.mascot').onclick = () => {
  $('.note span').textContent = ['Hi, I’m Lumi!', 'Hello there!', 'Big smiles!'][++greeting % 3]
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.mascot').animate([
    {transform:'rotate(2deg)'},{transform:'translateY(-7%) rotate(-7deg)',offset:.4},
    {transform:'translateY(1%) rotate(4deg)',offset:.8},{transform:'rotate(2deg)'}
  ], {duration:590, easing:'ease-out'})
}
let scan = false
$('.gallery button').onclick = () => {
  scan = !scan
  $('.gallery img').src = scan ? 'assets/scan.jpg' : 'assets/studio.jpg'
  $('.gallery img').alt = scan ? 'A dentist looking at dental scans' : 'The bright treatment room at our studio'
}
const reviews = [
  ['Ella','I was nervous walking in. My dentist showed me the tools and let me set the pace. That made the whole visit easier.'],
  ['Alex','I left with a plan I could actually understand, right down to the price of each visit.'],
  ['Kai','My little one was so proud to ride in the big chair. She’s already asking when we can go back.'],
  ['Maya','I booked the first Saturday slot. There was time for all my questions and I still made it to brunch.']
]
let current = 0
function review(step) {
  current = (current + step + reviews.length) % reviews.length
  const [name, quote] = reviews[current]
  $('blockquote').textContent = '“' + quote + '”'
  $('.person span').textContent = name
  $('.person img').src = 'assets/' + name.toLowerCase() + '.jpg'
}
$('.controls button:first-child').onclick = () => review(-1)
$('.controls button:last-child').onclick = () => review(1)
review(0)

function display(title, content) {
  panel.innerHTML = '<h2 id="dialogTitle" tabindex="-1">' + title + '</h2>' + content
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  $('#dialogTitle').focus({preventScroll:true})
}
$('.close').onclick = () => dialog.close()
dialog.onclick = e => {
  if (e.target !== dialog) return
  const rect = dialog.getBoundingClientRect()
  if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close()
}
function prices() {
  display('Treatment prices', '<p>Starting prices in Indonesian rupiah. Select a treatment to see what’s included.</p>' +
    services.map(([name,price], i) => `<button class="price" data-service="${i}">${name}<span>${price}</span>${arrow}</button>`).join(''))
}
$('#prices').onclick = $('#faqPrices').onclick = prices
function detail(i) {
  const [name,price,minutes,details] = services[i]
  display(name, `<div class="service c${i}"><span class="art"></span></div><strong>From ${price} · ${minutes}</strong><p>${details}</p>
    <button class="btn" data-book="${i}">Book a visit ${arrow}</button><button class="more">All prices</button>`)
  $('.more').onclick = prices
}
function visit(selected = 0, day = 0, time = '') {
  const dates = []
  const now = new Date()
  while (dates.length < 14) {
    now.setDate(now.getDate()+1)
    if (now.getDay() !== 0) dates.push(new Date(now))
  }
  const format = d => d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long'})
  display('Book a visit', `<p>Try the booking demo. No personal details or real appointments are saved.</p>
    <form><label>Treatment<select name="care">${services.map(([name],i) => `<option value="${i}">${name}</option>`).join('')}</select></label>
    <label>Preferred date<select name="date">${dates.map((d,i) => `<option value="${i}">${format(d)}</option>`).join('')}</select></label>
    <fieldset><legend>Time in Bandung (WIB)</legend><div class="slots"></div></fieldset>
    <button class="btn" type="submit">Review visit ${arrow}</button></form>`)
  const form = $('dialog form')
  const care = form.elements.care
  const date = form.elements.date
  care.value = selected
  date.value = day
  function slots() {
    const choices = ['09:00','10:30','11:30','13:00','14:00','15:30','16:00','17:00']
    if (dates[date.value].getDay() === 6) choices.length = 5
    $('.slots').innerHTML = choices.map(t => `<label><input type="radio" name="time" value="${t}" required ${t === time ? 'checked' : ''}><span>${t}</span></label>`).join('')
  }
  date.onchange = () => { time = ''; slots() }
  slots()
  form.onsubmit = e => {
    e.preventDefault()
    const index = +care.value, n = +date.value, hour = form.elements.time.value
    const summary = `<div class="summary"><strong>${services[index][0]}</strong><br>${format(dates[n])} at ${hour} WIB<br>Luma Dental, Dago, Bandung<br>From ${services[index][1]}</div>`
    display('Review your visit', summary + '<p>This is a preview. No appointment will be sent to a clinic.</p><button class="btn" id="confirm">Confirm demo visit</button><button class="more">Edit details</button>')
    $('.more').onclick = () => visit(index, n, hour)
    $('#confirm').onclick = () => {
      display('Demo complete!', summary + '<p>Thanks for trying Luma Dental. No real visit was booked.</p><button class="btn" id="done">Done</button>')
      $('#done').onclick = () => dialog.close()
    }
  }
}
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-service], [data-book]')
  if (!trigger) return
  if (trigger.hasAttribute('data-service')) detail(+trigger.dataset.service)
  else visit(+trigger.dataset.book)
})
