// ke2a14 
// ブイスアンフン
// 2025/11/4,7

document.getElementById('idBtn').onclick = function () {
  calcDays(new Date()); // 現在日時
};

function calcDays(lastDate) {
var yBox = document.getElementById('idY');   // 年入力
var mBox = document.getElementById('idM');   // 月入力
var dBox = document.getElementById('idD');   // 日入力
var out  = document.getElementById('idDiv'); // 結果表示用
  // 計算のために、文字 → 数
  var y = Number(yBox.value);
  var m = Number(mBox.value);
  var d = Number(dBox.value);

  //    年>=1970、月1〜12、日1〜31 だけを確認
  if (isNaN(y) || isNaN(m) || isNaN(d) ||
      y < 1970 || m < 1 || m > 12 || d < 1 || d > 31) {
    out.textContent = '入力された日付が不正です！';
    return;
  }

  // 起算日
  var start = new Date(y, m - 1, d);

  //タイムゾーンによる1日ズレ対策：両方とも 0:00 に揃える
  start.setHours(0, 0, 0, 0);
  var today = new Date(lastDate.getTime());
  today.setHours(0, 0, 0, 0);

  // ミリ秒→ 日数
  var diffMs = today.getTime() - start.getTime();
  var oneDay = 1000 * 60 * 60 * 24;
  var days   = Math.floor(diffMs / oneDay); // 未来は負の値になる

  // 表示
  var yy = start.getFullYear();
  var mm = start.getMonth() + 1; if (mm < 10) mm = '0' + mm;
  var dd = start.getDate();      if (dd < 10) dd = '0' + dd;
  var startStr = yy + '/' + mm + '/' + dd;

  out.textContent = startStr + ' から ' + days + ' 日経過';
}
