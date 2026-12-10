// ui.js: the page buttons and saving. The rules live in logic.js only.

const STORAGE_KEY = "miniKhata";

function loadSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
}

const khata = createKhata(loadSavedData());

const messageBox = document.getElementById("message");
const customersBox = document.getElementById("customers");

// R6: a refused action shows a clear message and nothing changes.
function showMessage(text, isError) {
  messageBox.textContent = text;
  messageBox.className = isError ? "error" : "ok";
}

function showResult(result, successText) {
  if (result.ok) showMessage(successText, false);
  else showMessage(result.error, true);
}

// R7: save the data after every accepted action.
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
}

function esc(text) {
  return String(text).replace(/[&<>"]/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
  });
}

function renderCustomers() {
  const data = khata.getData();
  if (data.customers.length === 0) {
    customersBox.innerHTML = "<p class='empty'>No customers yet.</p>";
    return;
  }
  let html = "<table><tr><th>Name</th><th>Phone</th><th>Limit</th><th>Balance</th></tr>";
  for (let i = 0; i < data.customers.length; i++) {
    const c = data.customers[i];
    html += "<tr><td>" + esc(c.name) + "</td><td>" + esc(c.phone) + "</td><td>" +
      c.limit + "</td><td>" + khata.getBalance(c.phone) + "</td></tr>";
  }
  html += "</table>";
  customersBox.innerHTML = html;
}

function value(id) {
  return document.getElementById(id).value.trim();
}

function numberValue(id) {
  const text = value(id);
  return text === "" ? NaN : Number(text);
}

function setToday(id) {
  const input = document.getElementById(id);
  if (input && input.value === "") {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    input.value = now.getFullYear() + "-" + month + "-" + day;
  }
}

document.getElementById("customer-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const result = khata.addCustomer({
    name: value("c-name"),
    phone: value("c-phone"),
    limit: numberValue("c-limit")
  });
  if (result.ok) {
    save();
    renderCustomers();
    event.target.reset();
  }
  showResult(result, "Customer added.");
});

document.getElementById("udhaar-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const result = khata.addUdhaar(value("u-phone"), numberValue("u-amount"), value("u-date"));
  if (result.ok) {
    save();
    renderCustomers();
    event.target.reset();
    setToday("u-date");
  }
  showResult(result, "Udhaar added.");
});

document.getElementById("payment-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const result = khata.addPayment(value("p-phone"), numberValue("p-amount"), value("p-date"));
  if (result.ok) {
    save();
    renderCustomers();
    event.target.reset();
    setToday("p-date");
  }
  showResult(result, "Payment received.");
});

setToday("u-date");
setToday("p-date");
renderCustomers();
