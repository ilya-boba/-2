let language = prompt("Выберите язык: русский или английский");
let day
if (language == 'русский'){
    let DaysRu = ["пн", "вт", "ср", "чт","пт", "сб", "вс"]; 
    console.log(DaysRu);
    day = prompt("Введи свой день недели в сокращенном виде:")
        if (day == DaysRu[0]){
            alert("Понедельник");
        }
        else if (day == DaysRu[1]){
            alert("Вторник");
        }
        else if (day == DaysRu[2]){
            alert("Среда");
        }
        else if (day == DaysRu[3]){
            alert("Четверг");
        }
        else if (day == DaysRu[4]){
            alert("Пятница");
        }
        else if (day == DaysRu[5]){
            alert("Суббота");
        }
        else if (day == DaysRu[6]){
            alert("Воскресенье");
        }
        else{
            alert("Не знаю такой день недели!");
        }
    time = prompt("Сколько у вас времени (в часах) ?")
    if (time >= 6 && time < 12) {
                    alert("Доброе утро");
                }
                    else if (time >= 12 && time < 18) {
                        alert("Добрый день")
                    }
                    else{
                        alert("Добрый вечер");
                    }
}
else if (language == 'английский'){
    let DaysEng = ['mn', 'ts', 'wd', 'th', 'fr', 'st', 'sn'];
    alert(DaysEng);
    day = prompt("write your abbreviated day of the week: ")
        if (day == DaysEng[0]){
            alert("Monday");      
        }
        else if (day == DaysEng[1]){
            alert("Tuesday");
        }
        else if (day == DaysEng[2]){
            alert("Wednesday");
        }
        else if (day == DaysEng[3]){
            alert("Thursday");
        }
        else if (day == DaysEng[4]){
            alert("Friday");
        }
        else if (day == DaysEng[5]){
            alert("Saturday");
        }
        else if (day == DaysEng[6]){
            alert("Sunday");
        }
        else{
            alert("I don t know what day of the week!") 
         }

         time = prompt("What is your time (in hours) ?");
                if (time >= 6 && time < 12) {
                    alert("Good morning");
                }
                    else if (time >= 12 && time < 18) {
                        alert("Good afternoon")
                    }
                    else{
                        alert("Good evening");
                    }             
}
else {
    alert("Я не знаю такого языка! I dont know this language");
}







