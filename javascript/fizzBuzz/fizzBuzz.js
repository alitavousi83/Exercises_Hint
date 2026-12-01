 var output = [];
var count = 1 ; 

function fizzbuzz () {
while (count < 51) {

if ( ( count %  5 === 0 ) && (count % 3 === 0) ){
output.push(count +" = FizzBuzz") ; 
}
else  if (count % 3 === 0 ){
  
  output.push( count + " = Fizz");
 }
 else if (count % 5 === 0 ){
    output.push(count +" = Buzz");
 }

 else {
  output.push(count)
 }



  console.log(output);
count ++;
 
}
 
}



 
fizzbuzz ()

