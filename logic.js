// logic.js: the rules only. It must not touch the page or localStorage.

function createKhata(savedData) {
  // Start with no customers, or load the saved ones (savedData is optional).
  const customers = savedData && Array.isArray(savedData.customers) ? savedData.customers : [];

  function findCustomer(phone) {
    for (let i = 0; i < customers.length; i++) {
      if (customers[i].phone === phone) return customers[i];
    }
    return null;
  }

  // R1: Add a customer. Needs a name, a phone and a whole-rupee limit above 0.
  // The same phone number cannot be used twice.
  function addCustomer({ name, phone, limit } = {}) {
    if (typeof name !== "string" || name.trim() === "") {
      return { ok: false, error: "A customer needs a name." };
    }
    if (typeof phone !== "string" || phone.trim() === "") {
      return { ok: false, error: "A customer needs a phone number." };
    }
    if (!Number.isInteger(limit) || limit <= 0) {
      return { ok: false, error: "Limit must be a whole number of rupees above 0." };
    }
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (findCustomer(cleanPhone)) {
      return { ok: false, error: "This phone number is already saved." };
    }
    customers.push({ name: cleanName, phone: cleanPhone, limit: limit, transactions: [] });
    return { ok: true };
  }

  // R2: Udhaar/payment amounts must be whole rupees more than 0.
  function isGoodAmount(amount) {
    return Number.isInteger(amount) && amount > 0;
  }

  // R8: Dates are real calendar dates written as "YYYY-MM-DD".
  function isRealDate(text) {
    if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
    const parts = text.split("-");
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;
  }

  // R8: Today's date in the same "YYYY-MM-DD" form. Uses the browser's local date.
  function todayText() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  // R3: Balance = all udhaar minus all payments. Each customer has their own.
  function getBalance(phone) {
    const customer = findCustomer(phone);
    if (!customer) return 0;
    let balance = 0;
    for (let i = 0; i < customer.transactions.length; i++) {
      const t = customer.transactions[i];
      if (t.type === "udhaar") balance += t.amount;
      else if (t.type === "payment") balance -= t.amount;
    }
    return balance;
  }

  // R2 + R3: Add udhaar for a customer.
  function addUdhaar(phone, amount, date) {
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "No customer found with this phone number." };
    }
    if (!isGoodAmount(amount)) {
      return { ok: false, error: "Amount must be a whole number of rupees above 0." };
    }
    if (!isRealDate(date)) {
      return { ok: false, error: "Choose a valid udhaar date." };
    }
    if (date > todayText()) {
      return { ok: false, error: "The udhaar date cannot be in the future." };
    }
    if (getBalance(phone) + amount > customer.limit) {
      return { ok: false, error: "This udhaar would go above the customer's limit." };
    }
    customer.transactions.push({ type: "udhaar", amount: amount, date: date });
    return { ok: true };
  }

  // R2 + R5: Receive a payment. It cannot be more than the balance.
  function addPayment(phone, amount, date) {
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "No customer found with this phone number." };
    }
    if (!isGoodAmount(amount)) {
      return { ok: false, error: "Amount must be a whole number of rupees above 0." };
    }
    if (amount > getBalance(phone)) {
      return { ok: false, error: "Payment cannot be more than the balance." };
    }
    customer.transactions.push({ type: "payment", amount: amount, date: date });
    return { ok: true };
  }

  // R7: Return the data to save. A copy, so callers cannot change it by mistake.
  function getData() {
    return {
      customers: customers.map(function (c) {
        return {
          name: c.name,
          phone: c.phone,
          limit: c.limit,
          transactions: c.transactions.map(function (t) {
            return { type: t.type, amount: t.amount, date: t.date };
          })
        };
      })
    };
  }

  return { addCustomer, addUdhaar, addPayment, getBalance, getData };
}
