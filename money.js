const apiurl = "https://api.currencyapi.com/v3/latest?apikey=";
// API_KEY is loaded from config.js

let btn = document.querySelector(".btn");
//&basecurrency=
async function getconvert(code, value) {
  if (!value) {
    value = 1;
  }
  let response = await fetch(apiurl + API_KEY + `&base_currency=${code}`);
  let jsonr = await response.json();
  let str = "";
  for (let key in jsonr.data) {
    str += `
        <tr>
        <td>${key}</td>
        <td>${jsonr.data[key].code}</td>
        <td>${Math.round(jsonr.data[key].value) * value}</td>
        </tr>
        `;
  }
  document.querySelector("tbody").innerHTML = str;
  document.querySelector(".container2").style.display = "block";
}

btn.addEventListener("click", (e) => {
  e.preventDefault();
  let code = document.querySelector("select").value;
  let value = parseInt(document.querySelector("input[type='number']").value);
  getconvert(code, value);
});
