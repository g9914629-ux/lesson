// var userName="Jack";
// let userAge=18;
// let userId="123"
// const userHobby="Football";


// const info=userName+" "+userAge+" years old";
// console.log(info);

// // let name = "Gulburak" ;
// let age = 17 ;
// let status = "student";

// console.log(name, age, status);

// let name = " jack";
// console.log (" Пртвет", name, " чем я могу помочь?")

// let nickname = "Jake";
// let status = "worker";
// let adress ="Bishkek";

// console.log( nickname, typeof (nickname))
// console.log ( status, typeof(status))
// console.log( adress, typeof(adress))

// console.log("Привет", nickname, "Ты работаешь", status, "в", adress);

// const name = prompt( " как тебя зовут?");
// const age = prompt( " сколько тебе лет?");
//     console.log(name);
//     console.log( age);

// console.log(`меня зовут ${name}, мне ${ age} лет`);
// console.log( " my name is "+ name + " i am " + age);


// const msg = alert( " примите файлы cookie");
//  const msg2 = confirm( " примите файлы cookie");   
//  console.log(msg);
//  console.log(msg2);
 
 

// const number1 = parseInt( prompt(" ведите первую цмфру") ) //string  ==> number
// const number2  = +prompt(" ведите вторую цифру") //string

// let sum = number1 + number2 
// console.log ( sum )

// NaN = Not a Number

// let age = prompt (" сколько тебе лет")
// if( age >= 18) {
//     console.log( " добро пожаловать")

// } else{ 
//     console.log(" доступ запрещен")
// }

// ==  ---  ровно
// >  --- больше
// >=  --- больше или равно
// < ---- меньше
// <=  ---- меньше или ровно
// !=  --- не ровно

// let color = prompt ( " какой свет горит у цветофора")
// if( color == "red"){
//     alert( " wait")
// } else if( color == "yellow"){
//     alert(" prepare")
// } else if( color == "green"){
//     alert(" go")
// }else{
//     alert(" error")
// }

// const userName = "kat"
// const password = "1234567"


// alert("Добро пожаловать!");

// let email = prompt("Введите ваш e-mail:");
// let password = prompt("Введите ваш пароль:")

// if (email) {
//     console.log("Ваш e-mail: " + email);
//     // alert("E-mail: + email")

// } else {
//     console.log("E-mail не введен.");
//     // alert("Пароль: + password")
// }

// let phone = prompt("Введите номер телефона:")
// console.log("Ваш номер: " + phone);

// let name = prompt("как тебя зовут?")
// let paswword = prompt("введите пароль")
// let kay = "1233567"

// if (paswword == kay){
//     console.log("вход успешно выполнен");
    
// }else{
//     console.log("повторите попытку");
    
// }

// let name = prompt("как тебя зовут?")
// let paswword = prompt("введите пароль")
// let repeatPass = prompt("повторите пароль")

// // console.log(newPaswword );

// if(paswword == repeatPass){
//     console.log("Вход выполнен");
    
// }else{

// let newPaswword = confirm("хотите создать новый пароль?")
// if(newPaswword == true){
//     let updatedPass = prompt("Введите новый пароль")
//     console.log("ваш новый пароль: " + updatedPass);
    
// }else{
//     console.log("попробуйте вспомнить свой пароль ");
    
// }
// }

// let work = prompt("кем ты работаешь?")

// if(work == "директор"){
//     console.log("ваша зарплата 10000$");
    
// } else if(work == "помощник"){
//     console.log("ваша зарплата 7000$");
    
// } else if(work == "стажер"){
//     console.log("ваша зарплата 2000$");
    
// }else {
//     console.log("такого работника у нас нету");
    
// }


// Типы данных
// string === "все что написано внутри ковычек "
// number  === 1,3,12,100,...
// boolean === true, false
// undefined  === undefined


// let mod = "gulburak"
// console.log(mod, typeof(mod));


// let rule = 123
// console.log(rule, typeof(rule));

// let tupe = false
// console.log(tupe, typeof(tupe));

// let log = undefined
// console.log(log,typeof(log));

// let balance = 2000
// let payment = Number(prompt("Введите баланс оплаты:"));


// if ( balance >= payment ){
//     balance = balance - payment;
//     alert("Оплата прошла успешно!");
//     alert("Списано: " + payment + " сом");
//     alert("Остаток на карте: "  + balance + " сом" );
// } else{
//     alert( "Оплата не прошла. ");
//     alert("Недостаточно средств.");
//     alert("На вашей карте: " + balance + " сом");
// }


// let name = "Jack"
// let Email = "okurmen@example.com"
// const userEmail = prompt("Введите елпочту")
// switch (userEmail) {
//     case Email:
//         console.log("Успешная регистрация");
//         break;

//     default:
//         console.log("Неверная елпочта");
//         break;
// }

// while  === цикл

// let number = 0
// while(number <= 10){
//     console.log (number);
//     number = number +3;
// }

// let hotel = alert("Добро пожаловать!");
// let adults = Number(prompt("Сколько взрослых?"));
// let children = confirm("Есть ли дети?");

// if(children){
//     let count = prompt ("Сколько детей?");
//     alert("Количество детей: " + count);
// }else{
//     alert("Детей нет.");
// }


// let nights = Number(prompt("На сколько ночей?"));
// let food = prompt("Включить питание? (да/нет) ");
// let foodCost = 800;
// let foodOn = foodCost * (adults + children) * nights;
// if(food === "да"){
//     alert(foodOn)
// }else{
//     alert("Питание за свой счет")
// }

// let room = 4000 ;
// // let food = 800 ;

// let roomCost = room * nights;
// let total = roomCost + foodOn;

// alert(
//     "Бронирование оформлено!\n" + "Взрослых: " + adults + "\n" + "Детей: " + children + "\n" + "Стоимость номера: " + roomCost + "сом\n" + "Стоимость питания: " + foodOn + "сом\n" + "Итого к оплате: " + total + "сом");


// let hotel = alert("Добро пожаловать!");
// let name = prompt("Как вас зовут?");
// let adults = Number(prompt ("Сколько взрослых?"));

// let roomCost = 3000;
// let foodCost = 1000;

// let children = prompt("Есть ли дети? (да/нет) ");

// let nights = Number(prompt("На сколько ночей?"));
// let food = prompt("Включить питание? (да/нет)" );

// if(food === "да"){
//     let totalFood = foodCost * food;

// if(children === "да"){
//     let count = Number(prompt("Сколько детей?"));
//     alert("Количество детей: " + count)
//     let people = adults + count;
//     alert(people)
//     console.log("Количество людей: " + people);
//     let totalRoom = roomCost * nights;
//     console.log("Цена за проживание: "+totalRoom)

//     let totalHotel = (roomCost + foodCost)*people;
// console.log("Гость: " + name);

// console.log("Итого к оплате: " + totalHotel);
// }else{
//     console.log("Количество людей: " + adults);
//     let totalRoom2 = roomCost * nights;
//     console.log("Цена за проживание: "+totalRoom2)

//     let totalHotel = (roomCost + foodCost)*adults;
// console.log("Гость: " + name);

// console.log("Итого к оплате: " + totalHotel);
// }
// }else{
//      let count1 = Number(prompt("Сколько детей?"));
//     alert("Количество детей: " + count1)
//     alert("Питание за свой счет.")
//     console.log("Гость: " + name);
//     let people1 = adults + count1;
//     console.log("Количество людей: " + people1);
//     let totalRoom1 = roomCost * nights;
//     console.log("Цена за проживание: "+totalRoom1)
//     console.log("Итого к оплате: " + totalRoom1);
// }



// let namE = prompt("Введите ваше имя: ");
// let movie = prompt("Какой фильм хотите посмотреть?")
// let date = prompt("Введите дату сеанса: ")
// let ticket = Number(prompt("Сколько билетов нужно?"))
// let row = Number(prompt("Какой ряд?"))
// let seat = Number(prompt("Какое место?"))

// if(seat === 12 && 14){
//     alert("Эти места заняты")
// }else{
//     alert("Отличный выбор")
// }

// let vip = confirm("Выбрать вип зал?")
// let popcorn = confirm("Добавить попкорн?")
// let drink = confirm("Добавить напиток?")

// let ticketPrice = 250;
// let vipPrice = 250;
// let popcornPrice = 180;
// let drinkPrice = 150;

// let total = ticket * ticketPrice;

// if (popcorn){
//     total = total + popcornPrice;
// }
// if (drink){
//     total = total + drinkPrice;
// }

// let hall = "Обычный зал"

// if (vip){
//     hall = "VIP-зал"
//     total = total + ticket * vipPrice
// }
 
// let pay = confirm("Подтвердить оплату?")

// if (pay){
//     console.log("Заказ успешно оформлен!\n" + "Имя: " + namE + "\n" + "Дата: " + date + "\n" + "Билетов: "  + ticket + "\n" + "Ряд: " + row + "\n" + "Место: " + seat + "\n" + "Зал: " + hall + "\n"  + "Итого к оплате: " + total)

// } else {
//     alert("Оплата отменена.")
// }


// 12, 14, 20, 8, 15

// && ||  работа только с двумя (малыми) даннными


// while, for --  цикл 
// let number = 25
// while(number > 10){
//     console.log(number);
//     number--
// }

// let number1 = 1
// while(number1 < 15){
//     console.log(number1);
//     number1 = number1 * 2
// }

// for(let i = 0; i< 5; i++){
//     console.log(i)
// }

// declaration, expressiion, arrow


// user("Gulburak", "student", "reading")
// function user(name, status, hobby){
//     console.log("hello! I am " + name )
//     console.log("I am " + status);
//     console.log("I like " + hobby);
//     console.log("=============")
// }
// user("Bek", "mentor", "walking")
// user("Gulburak", "working", "reading")



// //function --- =>

// const bye=(year)=>{
//     console.log("Bye world", + year);
    
// }
// bye(2026)



//anonym, callback


// let btm = document.getElementsByClassName("Plus")
// let btm1 = document.getElementsByClassName("Minus")
// let btm2 = document.getElementById("number")

// console.log(btm);
// console.log(btm1);
// console.log(btm2);

// let day = 0
// btm[0].style.backgroundColor="grey"
// btm[0].style.borderRadius="5px"
// btm1[0].style.backgroundColor="yellow"
// btm1[0].style.borderRadius="4px"
// btm[0].addEventListener("click", function(){
//     day= day + 1
//     btm2.innerHTML=day
    
// })
// btm1[0].addEventListener("click", function(){
//     if(day>0){

//         day = day - 1
//         btm2.innerHTML=day
//     }
// })

// // let san = 0
// // while(san<10){
// //     san=san+1
// //     console.log(san)
// // }




// let text = document.getElementsByClassName("text")
// console.log(text);

// text[0].innerHTML="<p>student</p>"



// let send = document.getElementById("send")
// console.log(send);
// send.addEventListener("click", function(){
//     send[0]
//     alert("сообщение отправлено")
// })

// const students = [
//   { name: "Абдыкапар кызы Акылай", age: 18 },
//   { name: "Абдимиталипов Курбан", age: 22 },
//   { name: "Абдихамитова Жылдыз", age: 19 },
//   { name: "Айтакунов Акылбек", age: 24 },
//   { name: "Акматова Раяна", age: 17 },
//   { name: "Акунова Алия", age: 20 },
//   { name: "Аланов Ариет", age: 16 },
//   { name: "Анарбаева Мээримгүл", age: 25 },
//   { name: "Атабеков Нурсейит", age: 21 },
//   { name: "Бексултанов Бекжан", age: 23 },
//   { name: "Дуйшакунова Жаннат", age: 18 },
//   { name: "Жакыпов Нурлан", age: 27 },
//   { name: "Жаныбекова Айдай", age: 19 },
//   { name: "Жолонбаев Жахонгир", age: 26 },
//   { name: "Жумаева Бегимай", age: 17 },
//   { name: "Зайнабидинов Даниэл", age: 20 },
//   { name: "Замирбеков Санжарбек", age: 28 },
//   { name: "Зулунова Анжелика", age: 22 },
//   { name: "Ибраев Канат", age: 30 },
//   { name: "Имаров Низамидин", age: 24 },
//   { name: "Калдарбеков Билал", age: 15 },
//   { name: "Калмуратов Айбек", age: 31 },
//   { name: "Кекеев Сыймык", age: 29 },
//   { name: "Кошбакова Ясмина", age: 18 },
//   { name: "Кубанычбекова Медина", age: 21 },
//   { name: "Кубанычбекова Раяна", age: 16 },
//   { name: "Кудайбергенова Сезим", age: 23 },
//   { name: "Курманова Тунук", age: 19 },
//   { name: "Кыргызбаев Баэл", age: 35 }
// ];

// console.log(students);
// console.log("Имя: " + students[0].name);
// console.log("Возраст: "+ students[1].age);
// console.log("Name: " + students[10].name)
// console.log("Students: " + students[5].name);
// console.log("Age: " + students[8].age);
// console.log("Name: " + students[19].name);
// console.log("Возраст: " + students[11].age);
// console.log("Имя: " + students[28].name);
// console.log("Возраст: " + students[28].age);
// console.log("Имя: " + students[20].name);
// console.log("Имя: " + students[3].name);
// console.log("Возраст: " + students[25].age);
// console.log("Возраст: " + students[17].age);
// console.log("Имя: " + students[14].name);

// const link = [
//    "Apple",
//    "Microsoft",
//    "Google"
// ];

// console.log(link);

// let btn = link.map((shrift)=>(shrift.slice(0, 2).toLowerCase()+shrift.charAt(2).toUpperCase()+shrift.slice(3).toLowerCase()))
// console.log(btn);

// const number = [
// 6,
// 5,
// 4,
// 3,
// 2,
// 1,
// 0,
// ]

// let san = number.reduce((summa,number)=>{
//   return summa+number

// },0)

// console.log(san);


// const max = number.reduce((maximym,number)=>{
//   if(number>maximym){
//     return number
//   }
//   return maximym
// })

// console.log(max);

// const title = number.filter((num)=>num>3)
// console.log(title);




const timerDisplay = document.querySelector(".timer-display")
const startBtn = document.querySelector("#startBtn")
const pause = document.querySelector("#pause")
const reset = document.querySelector("#reset")

let timeLeft = 60;
let timer;

function startTimer(){

  timer = setInterval(() => {
    timeLeft--;
    let minutes = Math.floor(timeLeft/60);
    let seconds = timeLeft % 60;
    minutes = String(minutes).padStart(2,"0");
    seconds = String(seconds).padStart(2,"0")
   timerDisplay.textContent = `${minutes}:${seconds}`;    
}, 1000);
}

startBtn.addEventListener("click", startTimer);

function pauseTimer(){
  clearInterval(timer)
  timer = null;
}
pause.addEventListener("click", pauseTimer);

function resetTimer(){
  clearInterval(timer)
  timeLeft = 60;
  timerDisplay.textContent = "01:00"

}
reset.addEventListener("click", resetTimer)




