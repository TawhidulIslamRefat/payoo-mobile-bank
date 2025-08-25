document
  .getElementById("click button")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const mobileNumber = 123456789;
    const pinNumber = 8888;
    const mobileNumberValue = document.getElementById("mobile-number").value;
    const pinNumberValue = document.getElementById("pin-number").value;
    const mobileNumberValueConvart = parseInt(mobileNumberValue);
    const pinNumberValueConvart = parseInt(pinNumberValue);
    console.log(mobileNumberValueConvart, pinNumberValueConvart);
    if (
      mobileNumberValueConvart === mobileNumber &&
      pinNumberValueConvart === pinNumber
    ) {
      window.location.href = "./home-page.html";
    } else {
      alert("Invalid User");
    }
  });
