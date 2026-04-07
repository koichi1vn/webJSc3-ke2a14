// ke2a14 
// ブイスアンフン
// 2025/10/24,28

// ページ読込時に frmOne の txtN にフォーカス
document.frmOne.txtN.focus();
function checker(f) {
  // 名前を記入しないの場合
  if (f.txtN.value == "") {
    alert("お名前が未記入です");
    f.txtN.focus();
    return false; // 送信中止 
  }

  // メールが空，または メールと確認が一致しない場合
  else if (f.txtE.value =="" || f.txtE.value != f.txtR.value) {
    alert("Ｅメールアドレスが正しくありません");
    f.txtE.focus();
    f.txtE.select(); // 全選択
    return false; // 送信中止 
  }
  // 入力内容を出力
  else {
    // 提出フォームを文字列で作成
    let str = '<form name="frmk">';
    str += '<table border="1">';
    str += '<caption>以下の内容で登録しました</caption>';
    str += '<tr><th>お名前</th><td>' + f.txtN.value + '</td></tr>';
    str += '<tr><th>Ｅメールアドレス</th><td>' + f.txtE.value + '</td></tr>';
    str += '</table></form>';

    document.write(str);
    return true;// 成功
  }
}
