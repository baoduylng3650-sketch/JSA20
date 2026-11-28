// hàm là ôột kiiô mã được thiết kế để thực hiện 1 nhiệm vụ nào đó
//  tham số (paramter): là biến, nơi nhận giá trị từ bên ngoài truyền vào trong hàm để sử dụng

function xinchao() {
    console.log('xin chào');
}

console.log(xinchao());

// có 2 loại hàm: hàm ko óc giá trị trả về và hàm có giá trị trả về
// return
function tinhtong(a,b) {
    return a + b
}

console.log(tinhtong(10,20))

// thực hành hàng
// b1
function tinh_tong(n) {
    let tong = 0
    for (let i = 1; i<= n; i++){
        tong = tong + 1
    }
    return tong
}

console.log(tinh_tong(5));

// b4
function tinhf(c) {
    return (c*1.8) + 32
}

console.log(tinhf(40));

function tinhc(f) {
    return (f-32) / 1.8
}

console.log(tinhc(30));

// localStorage: cho phép lưu trữ dữ liệu dữ liệu dưới dạng key-value

// lưu giá trị vào local Storage
localStorage.setItem("tuoi", 30)
// lấy giá trị trong local Storage
let tuoi = localStorage.getItem("tuoi")
console.log("tuoi");

// xóa giá trị trong localStorage
localStorage.removeItem("tuoi")


// lay dữ liệu từ form
let form = document.querySelector("form")
console.log(form);

// lắng nghe sự kiện của form
form.addEventListener("submit", function (event) {
    event.preventDefault() // ngăn việc tải lẹ tra
    // ng của trình duyệt

    fname = document.getElementById("fname").value.trim()
    lname = document.getElementById("lname").value.trim()

    // lưu giá trị của user dưới dạng object
    let user = {
        "first_name":fname,
        "last name":lname
    }

    console.log(user);
    
})