const team = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];
function show() {
    console.log("=== DANH SÁCH ===");
    team.forEach(p => {
        console.log(`${p[0]} (${p[2]}): ${p[1]} bàn`);
    });}
function search() {
    let name = prompt("Nhập tên:");

    let kq = team.find(p => 
        p[0].toLowerCase() === name.toLowerCase());

    if (kq) {
       console.log("Tìm thấy:");
        console.log(`${kq[0]} - ${kq[1]} bàn - ${kq[2]}`);
    } else {
        console.log("Không tìm thấy!");
 }
}
function filterPos() {
    let pos = prompt("Nhập vị trí (FW/MF/DF/GK):").toUpperCase();

    let list = team.filter(p => p[2] === pos);

    console.log("KẾT QUẢ:");

    if (list.length === 0) {
        console.log("Không có cầu thủ.");
 } else {
        list.forEach(p => {
            console.log(`- ${p[0]} (${p[1]} bàn)`);
        });
    }
}
function sumGoals() {
    let total = team.reduce((s, p) => s + p[1], 0);
    console.log(`Tổng bàn: ${total}`);
}
function check() {

    let zero = team.some(p => p[1] === 0);
    if (zero) {
        console.log("Có cầu thủ chưa ghi bàn");
    }

    let all = team.every(p => p[1] > 0);
    if (all) {
        console.log("Tất cả cầu thủ đều đã ghi bàn");
    }
}
function menu() {

    let ch;

    do {
        ch = prompt(`
--- QUẢN LÝ ---
1. Xem danh sách
2. Tìm kiếm
3. Lọc vị trí
4. Tổng bàn
5. Kiểm tra
0. Thoát
Chọn:
`);

 switch (ch) {
         case "1": show(); break;
        case "2": search(); break;
        case "3": filterPos(); break;
        case "4": sumGoals(); break;
         case "5": check(); break;
        case "0": console.log("Hẹn gặp lại!"); break;
         default: console.log("Sai lựa chọn!");
        }

    } while (ch !== "0");}
menu();