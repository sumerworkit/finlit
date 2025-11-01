async function currency() {

    const data = await fetch('https://api.currencyfreaks.com/v2.0/rates/latest?apikey=7d3fc633d4d84ca094460f61534193ab');
    const response = await data.json();

    console.log(response);

    document.getElementById('base').innerHTML = 'Base : ' + response.base;

    document.getElementById('INR').innerHTML = response.rates.INR;
    document.getElementById('JPY').innerHTML = response.rates.JPY;
    document.getElementById('AUD').innerHTML = response.rates.AUD;
    document.getElementById('CAD').innerHTML = response.rates.CAD;
    document.getElementById('CHF').innerHTML = response.rates.CHF;
    document.getElementById('CNY').innerHTML = response.rates.CNY;
    document.getElementById('BRL').innerHTML = response.rates.BRL;
    document.getElementById('MXN').innerHTML = response.rates.MXN;
    document.getElementById('RUB').innerHTML = response.rates.RUB;
    document.getElementById('AED').innerHTML = response.rates.AED;
    document.getElementById('SAR').innerHTML = response.rates.SAR;
    document.getElementById('IDR').innerHTML = response.rates.IDR;
    document.getElementById('TRY').innerHTML = response.rates.TRY;
    document.getElementById('EGP').innerHTML = response.rates.EGP;
    document.getElementById('SGD').innerHTML = response.rates.SGD;
    
};

currency();

