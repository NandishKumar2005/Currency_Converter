const BASE_URL = "https://open.er-api.com/v6/latest";

// Grab dropdown selects
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");


const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

// Safety check
if (!fromCurr || !toCurr) {
  console.error("Currency dropdown elements not found. Check HTML structure.");
}

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name.toLowerCase() === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if (select.name.toLowerCase() === "to" && currCode === "INR") {
      newOption.selected = true;
    }
    select.append(newOption);
  }

  // Update flag on change
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateExchangeRate = async () => {
  if (!fromCurr || !toCurr) {
    msg.innerText = "Currency dropdowns not found — check HTML.";
    return;
  }

  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const URL = `${BASE_URL}/${fromCurr.value}`;
  try {
    let response = await fetch(URL);
    let data = await response.json();

    if (!data.rates || !data.rates[toCurr.value]) {
      throw new Error("Invalid currency data");
    }

    let rate = data.rates[toCurr.value];
    let finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    console.error(error);
    msg.innerText = "Error fetching exchange rate.";
  }
};

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// Event listeners
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});