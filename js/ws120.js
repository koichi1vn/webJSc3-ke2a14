// ke2a14
// ブイスアンフン
// 2025/10/03,7

function getDays(lateDate,earlyDate){
    //引数差
    let millis = lateDate.getTime() - earlyDate.getTime();
    return Math.ceil(millis/1000/60/60/24);
}
function getYMDString(date){
    return''+date.getFullYear()+'年'+(date.getMonth()+1)+'月'
            +date.getDate()+'日';
}