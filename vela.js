(() => {
  const phone = "79787824851";
  const products = new Map();
  document.querySelectorAll("[data-product-id]").forEach((card) => {
    products.set(card.dataset.productId, {
      name: card.dataset.productName,
      price: card.dataset.productPrice
    });
  });

  const productSelect = document.querySelector("#orderProduct");
  const sizeSelect = document.querySelector("#orderSize");
  const send = document.querySelector("#orderSend");
  const bubble = document.querySelector("[data-order-bubble]");

  const updateOrder = () => {
    if (!productSelect || !sizeSelect || !send || !bubble) return;
    const product = products.get(productSelect.value);
    const size = sizeSelect.value;
    let message = "Здравствуйте! Хочу подобрать вещь из коллекции VELA.";
    if (product) {
      message = `Здравствуйте! Хочу заказать ${product.name} за ${Number(product.price).toLocaleString("ru-RU")} ₽.`;
      if (size) message += ` Размер: ${size}.`;
      else message += " Подскажите, пожалуйста, по размеру.";
    }
    bubble.textContent = message;
    send.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  productSelect?.addEventListener("change", updateOrder);
  sizeSelect?.addEventListener("change", updateOrder);
  updateOrder();

  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  const count = document.querySelector("[data-catalog-count]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = `Показано: ${visible}`;
    });
  });
})();
