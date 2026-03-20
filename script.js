
function preventDefault(){
  alert("Formularz OK!!")
}

function openTabs(evt, tabsName) {
  var i, tabcontent, tablinks;

  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }
  document.getElementById(tabsName).style.display = "block";
  evt.currentTarget.className += " active";
}

fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
  .then(response => response.json())
  .then(dataObject => console.log(dataObject))

fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
  .then(response => response.json())
  .then(data => {
    const usd = data[0].rates.find(rate => rate.code === 'USD');
    usdExit = '';
    console.log(`Wartość 1 dolara to ${usd.mid} złotych.`);
    usdExit += `&#9745 Wartość 1 dolara to ${usd.mid} złotych.`;
    document.getElementById("dolar").innerHTML = usdExit;

    const eur = data[0].rates.find(rate => rate.code === 'EUR');
    eurExit = '';
    console.log(`Wartość 1 euro to ${eur.mid} złotych.`);
    eurExit += `&#9745 Wartość 1 euro to ${eur.mid} złotych.`;
    document.getElementById("euro").innerHTML = eurExit;

    const gbp = data[0].rates.find(rate => rate.code === 'GBP');
    gbpExit = '';
    console.log(`Wartość 1 funta to ${gbp.mid} złotych.`);
    gbpExit += `&#9745 Wartość 1 funta to ${gbp.mid} złotych.`;
    document.getElementById("funt").innerHTML = gbpExit;

  }
  )
  .catch(error => console.error(error));

// dodawanie selecta z walutami do przeliczenia
let name1 = "Mich";
fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
.then(response => response.json())
.then(data => {
      console.log(data[0].rates.length);
      let select = document.createElement("select");
      select.id = 'otherCurr'
      for (let i = 0; i < data[0].rates.length; i++) {
      let option = document.createElement("option");
      
      option.value = `${data[0].rates[i].code}`
      option.text = `${data[0].rates[i].currency} ${data[0].rates[i].code}` ;
      select.appendChild(option);
      
      document.getElementById('curriences').appendChild(select);
      }
      

      const jakaWaluta = document.querySelector('select');
      jakaWaluta.addEventListener('change', () => {
      console.log(`Wybrano opcję ${jakaWaluta.value}`);
      
})
}
)

// wyświetlanie wartości obcej waluty w PLN. 
window.addEventListener('DOMContentLoaded', (event) => {
fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
.then(response => response.json())
.then(data => {
const inneWaluty = document.getElementById('otherCurr');
inneWaluty.addEventListener('change', () => {
  const jakaWaluta = document.querySelector(`#otherCurr`);
  //alert(`Wybrano opcję ${jakaWaluta.value}`);
  const wybranaWaluta = data[0].rates.find(rate => rate.code === jakaWaluta.value);
  console.log(wybranaWaluta);
  wybranaWalutaExit = '';
  alert(`Wartość 1 ${jakaWaluta.value} to ${wybranaWaluta.mid} złotych.`);
  wybranaWalutaExit += `Wartość 1 ${jakaWaluta.value} to ${wybranaWaluta.mid} złotych.`;
  document.getElementById("wybranaWaluta").innerHTML = wybranaWalutaExit;
})
})
})

// dodawanie inputa oraz selecta z walutami do przeliczenia z PLN do innej
fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
.then(response => response.json())
.then(data => {
const howValue = document.createElement("h5");
howValue.innerText = "Przelicz wpisaną wartość z PLN na obcą walutę";
document.getElementById('przeliczWalutę').appendChild(howValue);

const calculateCurriences = document.createElement("input");
calculateCurriences.className = "wartoscWaluty";
calculateCurriences.value = "wartość_w_PLN";
calculateCurriences.onclick = function(){
  this.value = "";
}
calculateCurriences.innerText = "przeliczWalute :)";
document.getElementById('przeliczWalutę').appendChild(calculateCurriences);
//
let select = document.createElement("select");
select.id = "waluta"
for (let i = 0; i < data[0].rates.length; i++) {
  // kod, który zostanie wykonany w każdej iteracji
let option = document.createElement("option");

option.value = `${data[0].rates[i].code}`;
option.mid = `${data[0].rates[i].mid}`;
option.text = `${data[0].rates[i].currency} ${data[0].rates[i].code}`;
select.appendChild(option);

document.getElementById('przeliczWalutę').appendChild(select);
}

})

// przeliczanie z PLN na inną walutę
window.addEventListener('DOMContentLoaded', (event) => {
  fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
.then(response => response.json())
.then(data => {

const oblicz = document.getElementById("waluta");
oblicz.addEventListener('change', () => {
  let licznik1 = document.getElementsByClassName('wartoscWaluty')[0].value;
  console.log(licznik1);
  
  const licznik2Waluta = document.querySelector('#waluta');
  const licznik2Value = data[0].rates.find(rate => rate.code === licznik2Waluta.value);
  console.log(licznik2Value.mid);
  const iloczyn = licznik1 / licznik2Value.mid
  console.log(iloczyn);
  
  valueFromPLNToOther = '';
  valueFromPLNToOther = `Wartość ${licznik1} PLN to ${Math.round(iloczyn * 1000) / 1000} ${licznik2Value.code}.`
  document.getElementById('wynikzPLNnainna').innerHTML = valueFromPLNToOther;

})

const oblicz1 = document.getElementById("wynik1fromPLNtoOther");
oblicz1.addEventListener('click', () => {
  let licznik1 = document.getElementsByClassName('wartoscWaluty')[0].value;
  console.log(licznik1);
  
  const licznik2Waluta = document.querySelector('#waluta');
  const licznik2Value = data[0].rates.find(rate => rate.code === licznik2Waluta.value);
  console.log(licznik2Value.mid);
  const iloczyn = licznik1 / licznik2Value.mid
  console.log(iloczyn);
  
  valueFromPLNToOther = '';
  valueFromPLNToOther = `Wartość ${licznik1} PLN to ${Math.round(iloczyn * 1000) / 1000} ${licznik2Value.code}.`
  document.getElementById('wynikzPLNnainna').innerHTML = valueFromPLNToOther;

})
})
})

// dodawanie inputa oraz selecta z walutami do przeliczenia z innej do PLN
fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
.then(response => response.json())
.then(data => {
const tytul = document.createElement("h5");
tytul.innerText = "Przelicz wpisaną wartość waluty obcej na PLN";
document.getElementById('titleFromOtherToPLN').appendChild(tytul);

const calculateCurriences = document.createElement("input");
calculateCurriences.className = "wartosc_waluty_from_other_to_PLN";
calculateCurriences.value = "wartość_obcej_waluty";
calculateCurriences.onclick = function(){
  this.value = "";
}
document.getElementById('titleFromOtherToPLN').appendChild(calculateCurriences);
//
let select = document.createElement("select");
select.id = "waluta2"
for (let i = 0; i < data[0].rates.length; i++) {
  // kod, który zostanie wykonany w każdej iteracji
let option = document.createElement("option");

option.value = `${data[0].rates[i].code}`;
option.mid = `${data[0].rates[i].mid}`;
option.text = `${data[0].rates[i].currency} ${data[0].rates[i].code}`;
select.appendChild(option);

document.getElementById('titleFromOtherToPLN').appendChild(select);
}
})

// przeliczanie z obcej waluty na PLN
window.addEventListener('DOMContentLoaded', (event) => {
  fetch('http://api.nbp.pl/api/exchangerates/tables/A/?format=json')
.then(response => response.json())
.then(data => {

const oblicz = document.getElementById("waluta2");
oblicz.addEventListener('change', () => {
  let licznik1 = document.getElementsByClassName('wartosc_waluty_from_other_to_PLN')[0].value;
  console.log(licznik1);
  
  const licznik2Waluta = document.querySelector('#waluta2');
  const licznik2Value = data[0].rates.find(rate => rate.code === licznik2Waluta.value);
  console.log(licznik2Value.mid);
  const iloczyn = licznik1 * licznik2Value.mid
  console.log(iloczyn);
  
  valueFromPLNToOther = '';
  valueFromPLNToOther = `Wartość ${licznik1} ${licznik2Value.code} to ${Math.round(iloczyn * 1000) / 1000} PLN.`
  document.getElementById('wynikFromOtherToPLN').innerHTML = valueFromPLNToOther;
})


})
})
//})

console.log("hej");
function wynik(){
  console.log("wynik")
}


