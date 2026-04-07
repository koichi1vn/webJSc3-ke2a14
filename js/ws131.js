// ke2a14 
// ブイスアンフン
// 2025/10/28

// 1単位あたりが何 m か（mm, cm, m, km, in, ft, yd, ch, fur, mile）
let mbase = new Array(0.001, 0.01, 1, 1000, 0.0254, 0.3048, 0.9144, 20.1168, 201.17, 1609.344);

function iniFocus() {
  document.frmOne.txtData.focus();
  document.frmOne.txtData.select();
}
// 単位チェックと変換処理
// f = フォームオブジェクト（this.form）
// obj = 選択されたセレクトボックス（this）
function ex(f, obj) {
  // 1) 入力チェック
  if (f.txtData.value === "") {               
    alert("数値を入力してください");
    f.txtData.focus();
    return;
  }
  // 文字→整数　"11.1" → 11.1
  let val = eval(f.txtData.value);  
  if (isNaN(val)) {
    alert("正しい数値を入力してください");
    f.txtData.focus();
    return;
  }
  // 選択中の項目番号
  let sel = obj.selectedIndex;
  // frmTwo の各テキストに代入
  for (let i = 0; i < document.frmTwo.elements.length; i++) {
    document.frmTwo.elements[i].value = (val * mbase[sel]) / mbase[i];
  }
}
