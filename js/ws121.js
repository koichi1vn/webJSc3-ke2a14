// ke2a14  
// ブイスアンフン
// 2025/10/10

function getOmikuji() {
  var n = Math.floor(Math.random() * 4);             // 0～3 の整数をランダムに生成
  var src = "./imgs/ws121_" + n + ".gif";            // 画像パス
  document.writeln('<img src="' + src + '" alt="omikuji-' + n + '">');
  document.writeln('<div>こんなん出ました〜</div>'); // 画像の下の行
}
document.writeln('<div style="text-align:center;">');// 中央揃えのdivを開く
// 確認ダイアログ → OKなら表示、Cancelなら見出し
if (confirm('おみくじ引きはります？')) {
  getOmikuji();
} else {
  document.writeln('<h1>ぶぶ漬けでもどないどす？</h1>');
}
document.writeln('</div>');
