//creating peremennaya (variable)
var n; 
n = 5;
//or
var num = 5.5;
console.log('variable ' + num);
num = 7;
const k = 8; //constant cant change
num = 'hello world';
num = false;
var var1 = null; //nothing

//math
var a = 5;
var b = 15;
var res = a - b;
console.log(res);
console.log('result: ' + (a - b));
a %= 3;
a++;
var str_1 = Number('12'); //makes int/float instead of string
console.log(Math.PI, Math.E, Math.min(0, 1, -4, 6));

//if
var number = 15;
var ishashouse = true;
if (5 >= 5 || !ishashouse) { //or
    console.log(true);
} else if (5 < number && ishashouse) { //and
    console.log('cool');
} else {
    console.log(':(');
}

var stroka = 'word';
switch(stroka) {
    case 4: console.log('its 4');
        break;
    case '45': console.log('its 45');
        break;
    case 'word':
        console.log('its word');
        break;
    default:
        console.log('nothing') //if nothing else works
}

//arrays
var arr = [5, true, 'str', 5.7, -100];
console.log(arr[0]);
arr[3] = 'word';
console.log(arr.length);

var matrix = [
    [4, 6, 8], ['str', 5.7], [5.7, false, -100]
];
matrix[1][0] = 90;
console.log(matrix[1][0]);

arr = [5, 7, 8, 9];
console.log(arr.join('~'));
console.log(arr.sort()); 
console.log(arr.reverse()); //naoborot
var stroka = arr.reverse().join(', ');
console.log(stroka.split(', ')) //split <-> join

//while for
for (var i = 0; i < 10; i++) {
    console.log(i);
}

var j = 10;
while (j > 5) {
    console.log(j);
    j--;
}

var x = 10;
do { //works once always
    console.log(x);
} while (x < 5);

for (var i = 10; i <= 20; i += 2) {
    if (i > 15) 
        break; //continue
}

//alert
alert('meeeeh u stupid'); //cannot make css, only ok
var data = confirm('r u stupid'); //ok and cancel
console.log(data);
var data1 = prompt('say yes if u r stupid', 'yes'); //input
console.log(data1);

//functions and methodes
function info(word) {
    console.log('u stupid bebebe');
    console.log(word);
}
info('meh');
function summa(a, b) {
    var res = a + b; //local variable, only in func
    info(res);
    return res; 
}
summa(5, 7);

//sobitiya
var counter = 0;
function firstbutton(el) {
    counter++;
    alert('nothing good happens when its late n ure dancing alone');
    console.log(counter);
    el.innerHTML = 'u stupid enough to press it ' + counter + ' times' //change value in html
    el.style.background = "lightblue";
    el.style.color = "black";
    //el.style.cssText = ""
}

function secondbutton(el) {
    console.log(el.value);
}

//html
var textt = document.getElementById('text');
console.log(textt.id); //text
console.log(textt.title); //wearing that...
textt.title = 'wearing that dress n red lipstick';

textt.style.color = "blue";
textt.style.backgroundColor = "red";
textt.innerHTML = "this is what i wanted this is what i like<br>ive been a good good girl for a long time";
//document.getElementById("*").style.color = ...

//var spans = document.getElementsByTagName('span');
var spans = document.getElementsByClassName('bb');
for (var i = 0; i < spans.length; i++) {
    console.log(spans[i].innerHTML);
}

document.getElementById('mainform').addEventListener('submit', checkform);
function checkform(event) {
    event.preventDefault(); //dont refresh page
    var el = document.getElementById('mainform');
    //var name = document.getElementById('name').value;
    var name = el.dataname.value;
    var pass = el.datapass.value;
    var repass = el.datarepass.value;
    var gender = el.datamalefem.value;

    var err = "";
    if (name == "" || pass == "" || gender == "") {
        err = 'put sth u stupid';
    } else if (name.length <= 1 || name.length > 10) {
        err = 'put better name u stupid';
    } else if (pass != repass) {
        err = 'u r extremely stupid';
    } else if (pass.split('&').length > 1) {
        err = 'stupid.';
    }

    if (err != '') {
        document.getElementById('error').innerHTML = err;
    } else {
        alert('ok ur not stupid');
        window.location = 'info2.html';
    }
}

//timers
var id = setInterval(newfunc, 1000); //function, milliseconds
function newfunc() {
    counter++;
    console.log(counter);

    if (counter == 3) {
        clearInterval(id); //stop printing in console
    }
}
//setInterval(function(){
//text of function
//}, 1000);

setTimeout(function(){
    console.log('works');
}, 2000);

//functions
var date = new Date();
console.log(date.getFullYear());
console.log(date.getMonth() + 1); //starts w 0, getDate getHours getMinutes getSeconds
date.setHours(23) //time for this site

//classes and objects
class Person {
    constructor(name, age, happiness) {
        this.name = name;
        this.age = age;
        this.happiness = happiness;
    }

    getinfo() { //function
        console.log(this.name, this.age);
    }
}

var alex = new Person('alex', 45, true);
var nina = new Person('nina', 15, false);
console.log(alex.age);