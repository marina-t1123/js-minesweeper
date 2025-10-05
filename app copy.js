// マンスイーパーを作成
// マスの数に対して、爆弾の個数を設定（固定値でいい）
// マスをクリックして、そのマスの周りの８マスの爆弾の数をクリックしたマス内に表示する
// 考慮すること
// そもそも押したマスが爆弾だったら、ゲームオーバーにする
// 爆弾をどう管理するか（マスをクリックした際に、）
// 表の角は３マスしかない場合の処理をどうするか

// 問題点
// 1.randomBomArray
// - 爆弾が指定された個数で作成ができない可能性がある
// - グローバル変数（columns,rows）を関数内で使用していた
// - 処理内で使用をしていたが、処理としては冗長な配列を作成して使用してしまっていた（marina構文）
// - 関数名がより適切な名前をつけることで関数の責務や処理が明確になる（コードが読みやすくなる）

const columns = 6; //列(縦)
const rows = 3; //行（横）
const bomArr = createRandomBomArr(3, columns, rows); // 爆弾の位置を設定する
const countBomArr = addAttributeArr(rows, columns, bomArr); // 爆弾の位置、爆弾のカウント数を設定する

window.onload = () => {
    //マインスイーパーを作成する関数
    const createGame = (countBomArr) => {
        const tableTag = document.querySelector('table');
        let idNum = 0;
        for(let column = 0; column < countBomArr.length ; column++){
            const trTag = document.createElement('tr');
            for(let row = 0; row < countBomArr[column].length; row++){
                const tdTag = document.createElement('td');
                tdTag.setAttribute('id', idNum++);
                tdTag.setAttribute('onclick', 'checkValue(event, bomArr)');
                tdTag.setAttribute('value', countBomArr[column][row]);
                console.log(typeof(countBomArr[column][row]))
                trTag.append(tdTag);
            }
            tableTag.append(trTag);
        }
    }
    createGame(countBomArr);
}

// 爆弾の位置をランダムに設定する関数
function createRandomBomArr(count, columns, rows ) {
    // まず、全マスの個数分の数字を0から順に配列に格納する
    const spaceNumArr = [];
    for(let i = 0; i < rows * columns; i++){
        spaceNumArr.push(i);
    }

    // 爆弾の数字が重複しないように配列内の数字の順番をシャッフルする
    for (let i = spaceNumArr.length - 1; i > 0; i--) {
        const randomNum = Math.floor(Math.random() * (i + 1)); // 0~24の番号からランダムな数字
        let replaceValue = spaceNumArr[i];
        spaceNumArr[i] = spaceNumArr[randomNum];
        spaceNumArr[randomNum] = replaceValue;
    }

    // 爆弾の個数だけ、ランダムな数字を配列から取り出す
    const bomArr = [];
    for (let i = 0; i < count; i++) {
        bomArr.push(spaceNumArr[i]);
    }

    console.log(bomArr)
    return bomArr;
}

// value属性の値をセットするための配列を作成
function addAttributeArr(rows, columns, bomArr) {
    const attributeArr = [];
    console.log(attributeArr)
    let idNum = 0;
    // まずは、爆弾を設置
    for (let row = 0; row < rows; row++) {
        attributeArr.push([]);
        for (let column = 0; column < columns; column++) {
            if(bomArr.includes(idNum)){
                attributeArr[row].push('bom');
            } else {
                attributeArr[row].push('');
            }
            idNum++;
        }
    }

    // bomの設置場所の配列をディープコピー（コピー元の配列）する
    let countBomArr = structuredClone(attributeArr);
    console.log(countBomArr)

    // 次に、各要素の爆弾カウント数を計算して格納する
    for (let row = 0; row < attributeArr.length; row++) {
        for(let column = 0; column < attributeArr[row].length; column++){
            let x = row; // 横軸
            let y = column; // 縦軸
            let countSum = 0; // カウント処理後の数値を格納するための配列

            if(attributeArr[row][column] === 'bom'){ // 爆弾の場合の処理
                countBomArr[row][column] = 'bom';
            } else if((row === 0 && column === 0)){ // 左上角マス
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y -= 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else if(row === 0 && (column > 0 && column < columns - 1)) { // 1行目の２マス目〜最終マスの手前マスまで（横）
                attributeArr[x][y -= 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 2] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y -= 2] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else if(row === 0 && column === columns - 1) { // 右上角マス
                attributeArr[x][y -= 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else if((row > 0 && row < rows -1) && column === 0) { // 1列目の２マス目〜最終マスの手前マス（縦）
                attributeArr[x -= 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y -= 1] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else if((row > 0 && row < rows - 1) && column === columns - 1) { //最終列の２マス目〜最終マスの手前マス（縦）
                attributeArr[x -= 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y -= 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else if(row === rows - 1 && column === 0) { // 左下角マス
                attributeArr[x -= 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else if((row === rows - 1) && (column > 0 && column < columns -1)) { // 最終行の2マス目〜最後マスの手前マス（横）
                attributeArr[x][y -= 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x -= 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else if(row === rows - 1 && column === columns - 1) { // 右下角マス
                attributeArr[x -= 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y -= 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum);
            } else { // それ以外
                attributeArr[x -= 1][y -= 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y -= 2] === 'bom' ? countSum++ : countSum;
                attributeArr[x += 1][y] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                attributeArr[x][y += 1] === 'bom' ? countSum++ : countSum;
                countBomArr[row][column] = String(countSum)
            }
        }
    }
    console.log(countBomArr)
    return countBomArr;
}

// マスをクリックした際の値の判定処理
function checkValue(event) {
    const targetTd = event.target;
    const targetValue = targetTd.getAttribute('value');

    // 爆弾をクリックした際のゲームオーバーの表示
    if(targetValue === 'bom'){
        targetTd.innerText = "💣";
        const allTdTag = document.querySelectorAll('td');
        for(let td = 0; td < allTdTag.length; td++){
            const tdTag = document.getElementById(td);
            if(tdTag.getAttribute('value') === 'bom'){
                tdTag.innerText = "💣";
            }
        }
        const result = document.querySelector('p');
        console.log(result)
        result.innerText = 'ゲームオーバー！';
    } else {
        targetTd.innerText = targetValue;
    }
}


// console.log(randomBomArr(3)); // [2,6,10]


// 5×5 爆弾4個で実装
// step1:まずは爆弾を入れるためのidの数字を４つランダム取得する
  // 1-1 実際のマスの要素数の数字を１から順に配列に格納する
  // 1-2 1-1で作成した配列の数字をランダムに入れ替える
  // 1-3 爆弾の個数だけ、数字の配列の最初から取得する
// step2:それぞれのマスの属性を管理するための管理配列を作成する（引数に、columnsとrows、爆弾のID番号配列を指定する）
  // 2-1 まずは管理配列内に、爆弾の対象要素の値を「bom」、それ以外の値を「''」に変更する
  // 2-2 1で作成した配列を structuredClone()を使用してティープコピーする
  // 2-3 コピーした配列を使用して、それぞれの要素のvalue属性に追加する爆弾のカウント数を値をセットする
    // tableタグを取得
    // 繰り返し処理でtrを作成する
      // trタグを作成
      // tableタグにappendする
      // trタグに格納するtdタグを作成する
        // step１で作成した

