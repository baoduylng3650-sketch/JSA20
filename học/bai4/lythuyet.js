// mảng (array) dùng để lưu trữ nhiều giá trị trong 1 biến. Mỗi giá trị khác nhau qua dấu,
// Dấu hiệu nhận biết: []

let dscp = ['Hiền','MKhang','Duy']

// có 2 phần trong array: index(vị trí của ptu), element(phần tử), index đầu tiên bắt đầu là số 0

// in ptu
console.log(dscp[1]);

// có 5 phương thức cơ bản trong Array
// 1. Duyệt mảng
for (let i=0; i < dscp.length; i++) {
    console.log(dscp[i]);
}

// 2. thêm phần tử
// push(): thêm ptu vào cuối
dscp.push('Duyên Anh')
console.log(dscp);

// splice(): thêm ptu vào vtri bất kỳ
dscp.splice(1,1,'Phúc')
console.log(dscp);

// 3. cập nhật ptu
dscp[3] = 'Duy Anh'
console.log(dscp);

// 4. tìm kiếm ptu: indexOf()
console.log(dscp.indexOf('Hiền'));
console.log(dscp.indexOf('Duyên Anh'));

// xóa ptu: splice(start, deleteCount)
let arr = [10, 20, 30, 40, 50]

arr.splice(1, 2)
console.log(arr);

// Object (Đối tượng): chứa những cặp key-value
// Dấu hiệu nhận  biết: {}
let persion = {
    'name':'Duy',
    'age':13,
    'school':'Bình Đa'
}

// truy suất object
//  C1
console.log(persion.school);
//  C2
console.log(persion['age']);

//  có 5 phương thức cơ bản trong object

// 1. Duyệt object: for ... in
for (let key in persion) {
    console.log(key);
    
}

// 2. Thêm khóa
// c1
persion.gt = 'Nam'
console.log(persion);

// c2
persion['so_thich'] = 'cầu lông'
console.log(persion);

// 3. tìm kiếm
if ('age'in persion){

    console.log('có key age trong persion');
}

// 4. xóa khóa 
delete persion.name
console.log(persion);

//  Dom: là cách trình duyệt web sử dụng và thao tác  với các trang web, Dom có cấu trúc giống cây(tree). Cao nhất là document
let ht = document.getElementById('code2')
console.log(ht);

let noi_dung = ht.innerHTML
console.log(noi_dung);

noi_dung_moi = noi_dung + 'chào'
alert(noi_dung_moi)

ht.innerHTML = noi_dung_moi

// các phương thức cơ bản trong Dom
// GetElementsBytagnem
let tagName = document.getElementsByTagName('p')
console.log(tagName);

// getElementsByClassName
let className = document.getElementsByClassName('code4')
console.log(className);

// querySelector
let query = document.querySelector('#code1')
let query2 = document.querySelector('#code2')

// creatElement
let creat = document.createElement('div')

// appendChild: thêm phần tử con vào phần tử cha

// innerHTML: thay đổi nội dung trong phần tử

// style: thay đổi thuộc tính css trong phần tử