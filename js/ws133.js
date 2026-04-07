// ke2a14 
// ブイスアンフン
// 2025/10/31,11/04

function rubyOff(){
    //ルビー文字列要素すべて配列
    let rubyList=document.getElementsByTagName('rt');
    for(i in rubyList){
        rubyList[i].innerHTML='';
    }
    let btn=document.getElementById('btnRubyOff');//ルビー削除ボタン
    btn.value='reloadでルビ再表示';
}