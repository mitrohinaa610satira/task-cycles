
function rangeSum(start, end) {
    let sum = 0;
    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}


function iterationCount(num) {
    let count = 0;
    let current = num;
    while (current > 0.1) {
        current = current / 2;
        count++;
    }
    return count;
}


function symbolsReplace(text) {
    let result = '';
    let i = 0;
    do {
        // Если позиция (i+1) делится на 3 без остатка, заменяем символ
        if ((i + 1) % 3 === 0) {
            result += '_';
        } else {
            result += text[i];
        }
        i++;
    } while (i < text.length);
    return result;
}

// Экспортируем функции для тестов
module.exports = { rangeSum, iterationCount, symbolsReplace };
<!-- все готово -->