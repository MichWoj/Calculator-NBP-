function preventDefault() {
  alert('Formularz OK!!');
}

function openTabs(evt, tabsName) {
  const tabcontent = document.getElementsByClassName('tabcontent');
  for (let i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = 'none';
  }

  const tablinks = document.getElementsByClassName('tablinks');
  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(' active', '');
  }

  const targetTab = document.getElementById(tabsName);
  if (targetTab) {
    targetTab.style.display = 'block';
  }

  if (evt && evt.currentTarget) {
    evt.currentTarget.className += ' active';
  }
}

async function fetchRates() {
  const response = await fetch('https://api.nbp.pl/api/exchangerates/tables/A/?format=json');

  if (!response.ok) {
    throw new Error('Nie udało się pobrać danych z NBP');
  }

  const data = await response.json();
  return data[0].rates;
}

function renderMainRates(rates) {
  const usd = rates.find(rate => rate.code === 'USD');
  const eur = rates.find(rate => rate.code === 'EUR');
  const gbp = rates.find(rate => rate.code === 'GBP');

  if (usd) {
    document.getElementById('dolar').textContent = `1 USD = ${usd.mid.toFixed(4)} PLN`;
  }

  if (eur) {
    document.getElementById('euro').textContent = `1 EUR = ${eur.mid.toFixed(4)} PLN`;
  }

  if (gbp) {
    document.getElementById('funt').textContent = `1 GBP = ${gbp.mid.toFixed(4)} PLN`;
  }
}

function addCurrencySelector(rates) {
  const container = document.getElementById('curriences');
  if (!container) return;

  container.innerHTML = '';

  const select = document.createElement('select');
  select.id = 'otherCurr';

  rates.forEach(rate => {
    const option = document.createElement('option');
    option.value = rate.code;
    option.textContent = `${rate.currency} ${rate.code}`;
    select.appendChild(option);
  });

  const result = document.getElementById('wybranaWaluta');
  select.addEventListener('change', () => {
    const selectedRate = rates.find(rate => rate.code === select.value);
    if (selectedRate && result) {
      result.textContent = `Wartość 1 ${selectedRate.code} to ${selectedRate.mid.toFixed(4)} złotych.`;
    }
  });

  container.appendChild(select);
}

function buildPlnToOtherForm(rates) {
  const container = document.getElementById('przeliczWalutę');
  if (!container) return;

  container.innerHTML = '';

  const title = document.createElement('h5');
  title.textContent = 'Przelicz wpisaną wartość z PLN na obcą walutę';
  container.appendChild(title);

  const input = document.createElement('input');
  input.type = 'number';
  input.value = 100;
  input.className = 'wartoscWaluty';
  input.placeholder = 'wartość w PLN';
  input.addEventListener('focus', () => {
    input.value = input.value === '100' ? '' : input.value;
  });
  container.appendChild(input);

  const select = document.createElement('select');
  select.id = 'waluta';

  rates.forEach(rate => {
    const option = document.createElement('option');
    option.value = rate.code;
    option.textContent = `${rate.currency} ${rate.code}`;
    option.dataset.mid = String(rate.mid);
    select.appendChild(option);
  });

  container.appendChild(select);

  const button = document.getElementById('wynik1fromPLNtoOther');
  const result = document.getElementById('wynikzPLNnainna');

  const updateResult = () => {
    const value = Number(input.value) || 0;
    const selectedRate = rates.find(rate => rate.code === select.value);

    if (!selectedRate || !result) return;

    const converted = value / selectedRate.mid;
    result.textContent = `Wartość ${value} PLN to ${converted.toFixed(4)} ${selectedRate.code}.`;
  };

  select.addEventListener('change', updateResult);
  if (button) {
    button.addEventListener('click', updateResult);
  }
}

function buildOtherToPlnForm(rates) {
  const container = document.getElementById('titleFromOtherToPLN');
  if (!container) return;

  container.innerHTML = '';

  const title = document.createElement('h5');
  title.textContent = 'Przelicz wpisaną wartość waluty obcej na PLN';
  container.appendChild(title);

  const input = document.createElement('input');
  input.type = 'number';
  input.value = 100;
  input.className = 'wartosc_waluty_from_other_to_PLN';
  input.placeholder = 'wartość waluty';
  input.addEventListener('focus', () => {
    input.value = input.value === '100' ? '' : input.value;
  });
  container.appendChild(input);

  const select = document.createElement('select');
  select.id = 'waluta2';

  rates.forEach(rate => {
    const option = document.createElement('option');
    option.value = rate.code;
    option.textContent = `${rate.currency} ${rate.code}`;
    option.dataset.mid = String(rate.mid);
    select.appendChild(option);
  });

  container.appendChild(select);

  const button = document.getElementById('wynik2fromOthertoPLN');
  const result = document.getElementById('wynikFromOtherToPLN');

  const updateResult = () => {
    const value = Number(input.value) || 0;
    const selectedRate = rates.find(rate => rate.code === select.value);

    if (!selectedRate || !result) return;

    const converted = value * selectedRate.mid;
    result.textContent = `Wartość ${value} ${selectedRate.code} to ${converted.toFixed(4)} PLN.`;
  };

  select.addEventListener('change', updateResult);
  if (button) {
    button.addEventListener('click', updateResult);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const rates = await fetchRates();

    renderMainRates(rates);
    addCurrencySelector(rates);
    buildPlnToOtherForm(rates);
    buildOtherToPlnForm(rates);

    const firstTabButton = document.querySelector('.tablinks');
    if (firstTabButton) {
      openTabs({ currentTarget: firstTabButton }, 'SimplyCurr');
    }
  } catch (error) {
    console.error(error);
    const errorMessage = document.getElementById('dolar');
    if (errorMessage) {
      errorMessage.textContent = 'Nie udało się pobrać kursów walut.';
    }
  }
});


