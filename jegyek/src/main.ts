import './style.css'
import type Ticket from './Ticket.ts'

const tbody = document.getElementById('tbody')!;
const osszes = document.getElementById('osszes')!;
osszes.textContent = '0';
let osszeg = 0;

async function beolvas(){
const response = await fetch('src/tickets.json');
  if (!response.ok){
    throw new Error('Betöltési hiba!');
  }
  const adat = await response.json() as Ticket[];
  return adat;
}

document.querySelector('form')!.addEventListener('submit', async (e) => {
  e.preventDefault();
  const tr = document.createElement('tr');
  const nev = document.createElement('td');
  const program = document.createElement('td');
  const szam = document.createElement('td');
  const ar = document.createElement('td');
  const nevInput = document.getElementById('nev') as HTMLInputElement;
  const programInput = document.getElementById('program') as HTMLSelectElement;
  const szamInput = document.getElementById('szam') as HTMLInputElement;
  nev.textContent = nevInput.value;
  program.textContent = programInput.value;
  szam.textContent = szamInput.value;
  const adat = await beolvas();
  const arKeres = adat.findIndex(a => a.name == programInput.value);
  ar.textContent = (adat[arKeres].price * parseInt(szamInput.value)).toString();
  osszeg += adat[arKeres].price * parseInt(szamInput.value);
  tr.appendChild(nev);
  tr.appendChild(program);
  tr.appendChild(szam);
  tr.appendChild(ar);
  tbody.appendChild(tr);
  osszes.textContent = osszeg.toString();
  
})

async function init(){
  const adat = await beolvas();
  const prgramok: string[] = [];
  for (const item of adat){
    prgramok.push(item.name);
  }
  const menu = document.getElementById('program') as HTMLSelectElement;
  for (const item of prgramok){
    const option: HTMLOptionElement = document.createElement('option');
    option.innerText = item;
    menu.append(option);
  }
  menu.addEventListener('change', () => {
    const szam = document.getElementById('szam') as HTMLInputElement;
    const i = menu.selectedIndex;
    switch (i) {
      case 0: szam.max = '2';break;
      case 1: szam.max = '16';break;
      default: szam.max = '4';break;
    }
  })
}

document.addEventListener('DOMContentLoaded',init);