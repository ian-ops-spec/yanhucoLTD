const WHATSAPP_NUMBER = "254740438257";

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappLink = document.getElementById("whatsappLink");
whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
whatsappLink.target = "_blank";
whatsappLink.rel = "noopener";

document.getElementById("enquiryForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const form = new FormData(this);
  const message = [
    "Hello Yanhu Building & Construction,",
    "",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Service: ${form.get("service")}`,
    `Project details: ${form.get("message")}`
  ].join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
