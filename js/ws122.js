// ke2a14
// ブイスアンフン
// 2025/10/10,14

// 分割元の文字列
let lyr= 'I hear babies cry, and watch them grow. They\'ll learn much more, than I\'ll ever know.';
function writeAll(unit){
    for(let i=0; i<unit.length; i++){
        document.writeln(unit[i]+ '<br>');
    }  
}
 // ピリオドごとに改行する
function linePerDot(){
    writeAll(lyr.split('.'));
}
 // 句読点（. , ）ごとに改行する
function linePerPunc(){
    writeAll(lyr.split(/\.|,/));
}