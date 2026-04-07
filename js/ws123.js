// ke2a14 
// ブイスアンフン
// 2025/10/14

//現在の日時オブジェクトの toString()で得た日時文字列をブラウザ表示領域に出力
function showDate(){
  var timenow = new Date();//現在の日時
  document.writeln(timenow.toString());
}
//現在の日時オブジェクトの toString()で得た日時文字列の半角空白文字をすべて文字列
// ブラウザ表示領域に出力。

function divDate(){
  var timenow = new Date();
  var s = timenow.toString();  //現在の日時の文字列
  var time2 = '';//最初
  for (var i = 0; i < s.length; i++){
    var moji = s.charAt(i);//文字列の文字を確認する
    if (moji == ' '){
      time2 += '<br>';//改行
    } else {
      time2 += ch;//改行しない
    }
  }
  document.writeln(time2);
}

