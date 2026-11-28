// JavaScript cho bài tập CSS Grid
// In thông báo khi trang đã tải xong.
document.addEventListener("DOMContentLoaded", () => {
  console.log("Trang Grid Layout đã tải thành công!");

  // Lấy các phần tử Grid để kiểm tra.
  const gridItems = document.querySelectorAll(".grid-item");
  console.log(`Có ${gridItems.length} grid items trên trang.`);
});
