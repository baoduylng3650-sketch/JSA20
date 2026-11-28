let hocsinh = [
    {ten:'An',tuoi:15, lop :'10A1'},
    {ten:'Bình',tuoi:16, lop :'10A2'},
    {ten:'Châu',tuoi:15, lop :'10A1'},
]


// thêm 1 học sinh Dũng 17 tuổi 17 lớp 11A3
let hsMoi = {
    ten:'Dung',
    tuoi:17,
    lop:'11A3'
}

hocsinh.push(hsMoi)
console.log(hocsinh);

// in all thong tin

for(let i=0; i < hocsinh.length; i++) {
    console.log(hocsinh[i]);
    
}