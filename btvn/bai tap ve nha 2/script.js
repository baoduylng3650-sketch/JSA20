// Chức năng thêm sản phẩm vào giỏ hàng
document.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.getElementById("cart-count");
  const toast = document.getElementById("toast");
  const addButtons = document.querySelectorAll(".add-button");

  let totalItems = 0;
  let toastTimer;

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      totalItems += 1;
      cartCount.textContent = totalItems;

      const productName = button.dataset.name;
      toast.textContent = `Đã thêm "${productName}" vào giỏ hàng!`;
      toast.classList.add("show");

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove("show");
      }, 2200);
    });
  });

  console.log("Shopping Web đã sẵn sàng!");
});
