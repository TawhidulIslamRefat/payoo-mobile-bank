const pinNumberCheck = 8888;
const transectionData = [];
//  function to get input values
function getInputNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);
  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}
//  function get innertext
function getInnerText(id) {
  const element = document.getElementById(id);
  const elementValue = element.innerText;
  const elementValueNumber = parseInt(elementValue);
  return elementValueNumber;
}
// function to set innerText
function setInnerText(value) {
  const availebleBalance = document.getElementById("balance");
  availebleBalance.innerText = value;
}
// toggle handler
function gethandler(id) {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}
// handlerbuttoncoloer toggle
function handleButtonToggle(id){
   const formBtns = document.getElementsByClassName("form-btn");
    for (const btn of formBtns) {
      btn.classList.remove("border-[#0874F2]","bg-[#0874f20d]");
      btn.classList.add("border-gray-300");
    }
    document.getElementById(id).classList.remove("border-gray-300");
    document.getElementById(id).classList.add("border-[#0874F2]","bg-[#0874f20d]");
}


// add money
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    // console.log("click the add money button");
    const bank = getInputValue("bank");
    const accountNumber = getInputValue("account-number");
    const amount = getInputNumber("add-amount");
    const pinNumber = getInputNumber("pin-number");
    // console.log(bank,accountNumber,amount,pinNumber);
    const abBalance = getInnerText("balance");
    // console.log(abBalance);
    if (accountNumber.length < 11) {
      alert("Please Provaide valid account number");
      return;
    }
    if (pinNumberCheck != pinNumber) {
      alert("Please provaide a valid pin number");
      return;
    }
    const newAbBalance = amount + abBalance;
    setInnerText(newAbBalance);

    const data = {
      name:"Add money",
      date:new date().tolocalTimeString()
    }
    transectionData.push(data)
  });


// toggling feature
// add money
document
  .getElementById("add-money-button")
  .addEventListener("click", function () {
    //  document.getElementById("leastest-pay-parent").style.display ='none';
    //  document.getElementById("cash-out-parent").style.display ='none';
    //  document.getElementById("transfer-money-parent").style.display ='none';
    //  document.getElementById("get-bonus-parent").style.display ='none';
    //  document.getElementById("pay-bill-parent").style.display ='none';
    //  document.getElementById("transaction-parent").style.display ='none';
    //  document.getElementById("add-money-parent").style.display = 'block';
    gethandler("add-money-parent");
    handleButtonToggle("add-money-button");

  });
// cash out
document
  .getElementById("cash-out-button")
  .addEventListener("click", function () {
    //  document.getElementById("leastest-pay-parent").style.display ='none';
    //  document.getElementById("transfer-money-parent").style.display ='none';
    //  document.getElementById("get-bonus-parent").style.display ='none';
    //  document.getElementById("pay-bill-parent").style.display ='none';
    //  document.getElementById("transaction-parent").style.display ='none';
    //  document.getElementById("add-money-parent").style.display = 'none';
    //  document.getElementById("cash-out-parent").style.display ='block';
    gethandler("cash-out-parent");
   handleButtonToggle("cash-out-button");
  });

// transfer money
document
  .getElementById("transfer-button")
  .addEventListener("click", function () {
    //     document.getElementById("leastest-pay-parent").style.display ='none';
    //     document.getElementById("cash-out-parent").style.display ='none';
    //     document.getElementById("get-bonus-parent").style.display ='none';
    //     document.getElementById("pay-bill-parent").style.display ='none';
    //     document.getElementById("transaction-parent").style.display ='none';
    //     document.getElementById("add-money-parent").style.display = 'none';
    //     document.getElementById("transfer-money-parent").style.display ='block';
    //  ;
    gethandler("transfer-money-parent");
    handleButtonToggle("transfer-button");
  });
// get bonus
document
  .getElementById("get-bonus-button")
  .addEventListener("click", function () {
    //   document.getElementById("leastest-pay-parent").style.display ='none';
    //  document.getElementById("cash-out-parent").style.display ='none';
    //  document.getElementById("pay-bill-parent").style.display ='none';
    //  document.getElementById("transaction-parent").style.display ='none';
    //  document.getElementById("add-money-parent").style.display = 'none';
    //  document.getElementById("transfer-money-parent").style.display ='none';
    //  document.getElementById("get-bonus-parent").style.display ='block';
    gethandler("get-bonus-parent");
    handleButtonToggle("get-bonus-button");
  });
// pay bill
document
  .getElementById("pay-bill-button")
  .addEventListener("click", function () {
    //   document.getElementById("leastest-pay-parent").style.display ='none';
    //  document.getElementById("cash-out-parent").style.display ='none';
    //  document.getElementById("get-bonus-parent").style.display ='none';
    //  document.getElementById("transaction-parent").style.display ='none';
    //  document.getElementById("add-money-parent").style.display = 'none';
    //  document.getElementById("transfer-money-parent").style.display ='none';
    //  document.getElementById("pay-bill-parent").style.display ='block';
    gethandler("pay-bill-parent");
    handleButtonToggle("pay-bill-button");
  });
// transaction
document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    //  document.getElementById("leastest-pay-parent").style.display ='none';
    //  document.getElementById("cash-out-parent").style.display ='none';
    //  document.getElementById("get-bonus-parent").style.display ='none';
    //  document.getElementById("pay-bill-parent").style.display ='none';
    //  document.getElementById("add-money-parent").style.display = 'none';
    //  document.getElementById("transfer-money-parent").style.display ='none';
    //  document.getElementById("transaction-parent").style.display ='block';
    gethandler("transaction-parent");
    handleButtonToggle("transaction-button");
  });

// cash out
const pin_4 = 8888;
document.getElementById("withdrow-btn").addEventListener("click", function (e) {
  e.preventDefault();
  console.log("withDrow money button click");
  const account = getInputValue("account");
  const withdrowAmount = getInputNumber("withdrow-amount");
  const pin4 = document.getElementById("4digit-pin").value;
  console.log(account, withdrowAmount, pin4);
  const abBalance = getInnerText("balance");
  if (account.length < 11) {
    alert("Please Provaide valid account number");
    return;
  }
  if (pin4 != pin_4) {
    alert("Please provaide a valid pin number");
    return;
  }
  const withdrowBalnce = abBalance - withdrowAmount;

  setInnerText(withdrowBalnce);
  const data = {
      name:"Cash out",
      date:new date().tolocalTimeString()
    }
    transectionData.push(data)
});
