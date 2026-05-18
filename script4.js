// # Масиви та методи рядкочків

// 1. Напиши цикл, який виведе на консоль числа від 1 до 10.

    // for(let i = 1; i <= 10; i++){
    //     console.log(i)
    // }
// 1. Напиши цикл, який виведе на консоль парні числа від 1 до 20.
    // for(let i = 1; i <=20; i++){
    //     if(i %2 ===0){
    //         console.log(i)

    //     }
    // }

// 1. Напиши цикл, який знайде та виведе на консоль суму всіх чисел від 1 до 100.
    // let result = 0
    // for(let i = 1; i <= 100; i++){
    //     result += i
    // }
    // console.log(result)

// 1. Напиши цикл, який виведе на консоль таблицю множення для числа 7 (від 1 до
//    10).
    // for(let )
    
        // for(let i =1; i <=10 ; i++){

        //     console.log(`7 * ${i} = ${i * 7}`)

        // }
        

        // console.log(`7*1 = 7`)
        // console.log(`7*2 = 14`)
        // console.log(`7*3 = 7`)
        // console.log(`7*4 = 14`)
        // console.log(`7*5 = 7`)
        // console.log(`7*6 = 14`)

// 1. Напиши цикл, який обчислить факторіал числа, введеного користувачем
//    (наприклад, факторіал числа 5: `!5 = 1 * 2 * 3 * 4 * 5`).

    // function task1 (number){
    //     let result = 1
    //     for(let i =1; i <= number; i++ ){

    //         result *= i

    //     }
    //     console.log(result)

    // }
    // task1(5)

// 1. Напиши цикл, який виведе кожну другу літеру рядочку "Hello world"
    // let world = `Hello world`
    // for(i = 0 ; i < world.length; i++){
        
    //     if(i %2 === 0){
    //    console.log(world[i])
    //     }
    // }
// 1. Напиши цикл, який виведе кожну літеру рядочку "Hello world" у зворотньому
//    порядку.
    //   let world = `Hello world`
    // for(i = 1 ; i < world.length + 1; i++){
        
    //    console.log(world[world.length - i])
        
    // }

    // console.log (world[world.length - 1 ])
    //     console.log (world[world.length - 3])



// 1. Напиши цикл, який виведе кожну літеру рядочку "Hello world" поки не зустріне
//    пробіл.
    // let  workds1 = `Hello world`
    // for( i = 0 ; i <workds1.length; i++) {

    //     if(workds1[i] === ` `){
    //     break
    //     } 
    //      console.log(workds1[i])

    // }
// 1. Напиши цикл, який виведе на консоль кожну другу літеру слова "JavaScript".

    // let worlds =`JavaScript`
    // for(i = 0 ; i < worlds.length ; i++){


    //         if(i %2 === 0){console.log(worlds[i])}

    // }

// 1. Напиши функцію, яка приймає рядок та повертає перевернутий рядок
    // function task10(str){

    //     for(i = 0; i < str.length; i++){

    //         console.log(str[str.length -i])
    //     }
    // }

// 1. Напиши функцію, яка приймає рядок та повертає рядок де кожен другий символ у
//    верхньому регістрі

// function task12(str){

//     let result = ``;

//     for(i = 0; i <str.length; i ++){

//         if(i % 2 === 0 ){
//             result += str[i].toUpperCase();
//         }
//         else {
//             result += str[i];
//         }

//     }
//          return result;

// }

       


    


// 1. Напиши функцію getString(str1, str2, count). Функція повинна додати str2 до
//    рядочка str1 стільки разів скільки вказали у параметрі count.