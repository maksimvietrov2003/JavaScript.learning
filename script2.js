// # Числа та порівняння

// ## Задачі

// function sum(name,city,age) {

//     const x = 10;

//     console.log(`Hello ${name} from ${city}. ${name} is ${age} years old`)


//     return x;
// }
// sum("Vasia","Lviv",25)
// sum("Vasia","Lviv",25)
// sum("Vasia","Lviv",25)
// sum("Vasia","Lviv",25)

//  function sum (number1,number2){

//     const result = number1 + number2;
     
//     return result

//  }
//  const x1 = sum(10,25);
//  console.log(x1)
 
//  const isvV = 7 > 8;

// ```
// Задача-1
// Напишіть функцію яка приймає два параметри str1 та str2. Функція повинна повернути булеве значення true якщо перша літера str1 дорівнює останій літері str2. В іншому випадку функція повинна повернути булеве значення false.
// ```

// function task1 (str1,str2){

// const firstStr1 = str1[0];
// const lastStr2 = str2[str2.length-1]
// const result = firstStr1 === lastStr2;
 
// return result
// }

// console.log(task1("adsada","dasa"))

// ```
// Задача-2
// Напишіть функцію яка приймає два параметри str1 та str2. Функція повинна повернути булеве значення true якщо перша літера str1 дорівнює першій літері str2. В іншому випадку функція повинна повернути булеве значення false.
// ```

// function task2 (str1,str2){

//     const firstStr1 = str1[0];
//     const lastStr2 = str2[0]
//     const result = firstStr1 === lastStr2;

//     return result
// }



// ```
// Задача-3
// Напишіть функцію яка приймає два параметри str1 та str2. Функція повинна повернути булеве значення true якщо довжина str1 дорівнює довжині str2. В іншому випадку функція повинна повернути булеве значення false.
// // ```

//     function task3 (str1,str2){
//         const str1length = str1.length
//         const str2length = str2.length
        
//         const result = str1length === str2length;


//         return result
//     }

// ```
// Задача-4
// Напишіть функцію яка приймає число num. Функція повинна повернути булеве значення true якщо кількість цифр у числі парна. В іншому випадку функція повинна повернути булеве значення false.
// ```


// function task4 (num){

//     const numLength = String(num).length

//     const result = numLength %2 === 0

//     return result
// }

// // ```
// Задача-5
// Напишіть функцію, яка приймає два параметри num1 та num2. Функція повинна повернути булеве значення true, якщо num1 більше, ніж num2. В іншому випадку функція повинна повернути булеве значення false.
// ```

    // function task5 (num1,num2){

    //     const result = num1 > num2

    //     return result
    // }

// ```
// Задача-6
// Напишіть функцію, яка приймає два параметри num1 та num2. Функція повинна повернути булеве значення true, якщо num1 ділиться на num2 без остачі. В іншому випадку функція повинна повернути булеве значення false.
// ```

    // function task6 (num1,num2){
    //     const dif = num1 % num2 === 0


    //     return dif

    // }

// ```
// Задача-7
// Напишіть функцію, яка приймає число num. Функція повинна повернути булеве значення true, якщо num є непарним числом. В іншому випадку функція повинна повернути булеве значення false.
// ```

    // function task7 (num){
    //     const result = num %2 !==0

    //     return result
    // }
// ```
// Задача-8
// Напишіть функцію, яка приймає параметр str. Функція повинна повернути булеве значення true, якщо str містить принаймні одну велику літеру. В іншому випадку функція повинна повернути булеве значення false.

// function task8 (str){
//     const result = str === str.toLowerCase()

//         return result
// }


// Підказка: допоможе toLowerCase();
// ```

// ```
// Задача-9
// Напишіть функцію, яка приймає два параметри str1 та str2. Функція повинна повернути булеве значення true, якщо довжина str1 більше, ніж довжина str2. В іншому випадку функція повинна повернути булеве значення false.
// ```

    // function task9 (str1,str2){

    //     const str1length = str1.length
    //     const str2length = str2.length


    //     return str1length > str2length
    // }

// ```
// Задача-12
// Напишіть функцію, яка приймає рядок str. Функція повинна повернути булеве значення true, якщо str містить хоча б один пробіл. В іншому випадку функція повинна повернути булеве значення false.
// ```

    // function task12 (str){



    // }

// ```
// Задача-14
// Напишіть функцію, яка приймає рядок str. Функція повинна повернути булеве значення true, якщо str є паліндромом (однаковий у зворотному напрямку). В іншому випадку функція повинна повернути булеве значення false.

// Підказка: тут допоможе метод масиву reverse();
// ``` /???????????????????????????????????????????????????????????????????????????????????????????????????????

    function task14 (str){

        const strReverse = str.reverse()
        
        

        const result = str === strReverse

        return result


    }

// ```
// Задача-15
// Напишіть функцію, яка приймає два параметри num1 та num2. Функція повинна повернути булеве значення true, якщо num1 менше або дорівнює num2. В іншому випадку функція повинна повернути булеве значення false.
// ```
function task15 (num1,num2){

    const result = num1 <= num2


    return result
}

// ```
// Задача-17
// Напишіть функцію, яка приймає рядок str. Функція повинна повернути булеве значення true, якщо перша літера str є голосною (a, e, i, o, u). В іншому випадку функція повинна повернути булеве значення false.
// ```
    function task17 (str){

        const strFirst =str[0].toLowerCase();

        const verifik = [`a`,`e`,`i`, `o`, `u` ]

        const result = verifik.includes(strFirst);

        return result
    }

// ```
// Задача-19
// Напишіть функцію, яка приймає два параметри num1 та num2. Функція повинна повернути булеве значення true, якщо num1 і num2 рівні. В іншому випадку функція повинна повернути булеве значення false.
// ```

    function task19 (num1,num2){

        const result = num1 === num2

        return  result
    }

// ```
// Задача-20
// Напишіть функцію, яка приймає число num. Функція повинна повернути булеве значення true, якщо num більше або дорівнює нулю. В іншому випадку функція повинна повернути булеве значення false.
// ```

    function task20 (num){
        const resut = num >= 0

        return resut

    }

// ```
// Задача-21
// Напишіть функцію, яка приймає рядок str. Функція повинна повернути булеве значення true, якщо довжина str є парною. В іншому випадку функція повинна повернути булеве значення false.
// ```

function task21 (str){
    const strlength = str.length;

    const result = strlength % 2 === 0;


    return result
}
// ```
// Задача-22
// Напишіть функцію, яка приймає два параметри num1 та num2. Функція повинна повернути булеве значення true, якщо num1 ділиться на 2, а num2 не ділиться на 2. В іншому випадку функція повинна повернути булеве значення false.
// ```

    function task22 (num1,num2){


        return  num1 % 2 === 0  && num2 % 2 !== 0
    }
// ```
// Задача-23
// Напишіть функцію, яка приймає число num. Функція повинна повернути булеве значення true, якщо num більше 100, але менше 200. В іншому випадку функція повинна повернути булеве значення false.
// ```
function task23 (num){

    return num > 100 && num < 200 
}

// ```
// Задача-24
// Напишіть функцію, яка приймає рядок str. Функція повинна повернути булеве значення true, якщо str містить лише маленькі літери. В іншому випадку функція повинна повернути булеве значення false.

// Підказка: допоможе toLowerCase();
// ```
function task24 (str){

    const strLower = str.toLowerCase()

    


    return  strLower === str
}

// ```
// Задача-25
// Напишіть функцію, яка приймає два параметри str1 та str2. Функція повинна повернути булеве значення true, якщо str1 є частиною str2. В іншому випадку функція повинна повернути булеве значення false.
// ```

function task25 (str1,str2){

    return str2.includes(str2);
}

// ```
// Задача-26
// Напишіть функцію, яка приймає число num. Функція повинна повернути булеве значення true, якщо num є негативним числом. В іншому випадку функція повинна повернути булеве значення false.
// ```
    function task25 (num){
        const result = num < -1

        return result
    }

// ```
// Задача-27
// Напишіть функцію, яка приймає два параметри num1 та num2. Функція повинна повернути булеве значення true, якщо різниця між num1 та num2 більше 50. В іншому випадку функція повинна повернути булеве значення false.
// ```
    function task27 (num1,num2){

        const result = num1 - num2 === 50

        return result
    }
// ```
// Задача-28
// Напишіть функцію, яка приймає число num. Функція повинна повернути булеве значення true, якщо num є нуль. В іншому випадку функція повинна повернути булеве значення false.
// ```

function task28 (num){

   
    const result = num === 0
    
    return result 
}
// ```
// Задача-29
// Напишіть функцію, яка приймає два параметри str1 та str2. Функція повинна повернути булеве значення true, якщо остання літера str1 є голосною (a, e, i, o, u). В іншому випадку функція повинна повернути булеве значення false.
// ```
function task29 (str1,str2){

    const worlds = [`a`,`e`,`i`,`o`,`u`];

    const str1TolLwerCase = str1[str1.length -1].toLowerCase()

    const result = worlds.includes(str1TolLwerCase)

    return  result
}
// ```
// Задача-30
// Напишіть функцію, яка приймає число num. Функція повинна повернути булеве значення true, якщо num є кратним 10. В іншому випадку функція повинна повернути булеве значення false.

        function task30 (num){


            return num % 10 ===0
        }
// ```

// ## Task 1

// Напиши скрипт, який виводить у консоль заокруглені вгору/вниз і т.д. значення
// змінної `value`. Використовуй методи `Math.floor()`, `Math.ceil()` та
// `Math.round()`. Перевір що буде в консолі при значеннях `27.3` та `27.9`.

// ```js
// const value = 27.5;
// ```

// ---

// ## Task 2

// Яким буде результат виразів?

// ```js
// console.log(5 > 4); /// True 


// console.log(10 >= '7'); ///  true

// console.log('2' > '12'); /// False

// console.log('2' < '12'); /// true

// console.log('4' == 4); /// true

// console.log('6' === 6);  False

// console.log('false' === false); False

// console.log(1 == true);  True

// console.log(1 === true); False

// console.log('0' == false); True

// console.log('0' === false); False

// console.log('Papaya' < 'papaya'); True ?

// console.log('Papaya' === 'papaya'); false

// console.log(undefined == null); true

// console.log(undefined === null); false
// ```

// ---

// ## Task 3

// Напиши скрипт який переведе значення `totalMinutes` (кількість хвилин) рядок у
// форматі годин та хвилин `HH:MM`.

// - 70 покаже 01:10
// - 450 покаже 07:30
// - 1441 покаже 24:01

// ```js
// const totalMinutes = 70;

// const hours = Math.floor(totalMinutes / 60);
// const minutes = totalMinutes % 60;
// console.log(hours);
// console.log(minutes);

// const doubleDigitHours = String(hours).padStart(2, 0);
// const doubleDigitMinutes = String(minutes).padStart(2, 0);
// console.log(`${doubleDigitHours}:${doubleDigitMinutes}`);
// ```

// ---

// ## Task 4

// Отрефактори код так, щоб у змінну `value` присвоювалося значення змінної
// `incomingValue`, якщо воно не дорівнює `undefined` або `null`. У в іншому
// випадку має надаватися значення `defaultValue`. Перевір роботу скрипта для
// сліпучих значень змінної `incomingValue`: null, undefined, 0, false.
// Використовуй оператор "?" (nullish coalescing operator).

// ```js
// const incomingValue = 5;
// const defaultValue = 10;
// const value = incomingValue || defaultValue;
// console.log(value);
// ```

// ---

// ## CodeWars

// 1. [Kata](https://www.codewars.com/kata/55fab1ffda3e2e44f00000c6)
// 1. [Kata](https://www.codewars.com/kata/5748838ce2fab90b86001b1a)
// 1. [Kata](https://www.codewars.com/kata/55f9bca8ecaa9eac7100004a)
// 1. [Kata](https://www.codewars.com/kata/55a5befdf16499bffb00007b/train/javascript)
// 1. [Kata](https://www.codewars.com/kata/5bb0c58f484fcd170700063d)