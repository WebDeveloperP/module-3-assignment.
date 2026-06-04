



var num1 = prompt('Enter 1st number');
var num2 = prompt('Enter 2nd number');


num1 = parseFloat(num1, 10);
num2 = parseFloat(num2, 10);

var result;

result = num1 + num2;
document.write(num1 + '+' + num2 + '=' + result + '<br>');


result = num1 - num2;
document.write(num1 + '-' + num2 + '=' + result + '<br>');


result = num1 * num2;
document.write(num1 + '*' + num2 + '=' + result + '<br>');


result = num1 / num2;
document.write(num1 + '/' + num2 + '=' + result + '<br>');


result = num1 % num2;
document.write(num1 + '%' + num2 + '=' + result + '<br>');