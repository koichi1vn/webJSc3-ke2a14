// ke2a14 
// ブイスアンフン
// 2025/10/31

//昼 → 夜のボタン
let btn = document.getElementById('btn01');

//body 要素
let bdy = document.getElementsByTagName('body');

// 定数：表示文字列
const callNight = '夜になれー！';//夜モードでのホンダ表面表示
const callDay   = '昼になぁれ！';//昼モードでのホンダ表面表示

// 変換関数
function henkou() {
  if (btn.className === 'hirubutton') {
    btn.className = 'yorubutton'; // 昼 → 夜 
    btn.textContent = callDay;
    bdy[0].className = 'yorubody';
  } else {
    btn.className = 'hirubutton'; // 夜 → 昼 へ
    btn.textContent = callNight;
    bdy[0].className = 'hirubody';
  }
}
