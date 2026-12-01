# FizzBuzz game :
 این بازی به این صورت انجام میشود که از عدد یک شروع به شمردن میکنیم 
 
  ##  Flizz :
  هنگامی که به عدد 3 یا ضریب عدد 3 میرسیم میگوییم 

```javascript
else  if (count % 3 === 0 ){
  
  output.push( count + " = Fizz");
 }
```


## Buzz : 
 هنگامی که به عدد 5 یا ضریب آنها میرسیم میگوییم 

 ```javascript
 else if (count % 5 === 0 ){
    output.push(count +" = Buzz");
 }
```

 ## FizzBuzz :
 هنگامی که به ضریب مشترک 5 و 3  میرسیم مثلا عدد 15 میگوییم 


 ```javascript
if ( ( count %  5 === 0 ) && (count % 3 === 0) ){
output.push(count +" = FizzBuzz") ; 
}
```


# نکته :
آرایه ها را به این صورت تعرف میکنیم

 ```javascript
 var output = [];
```
باید مساوی یک آکولاد خالی بگذاریم یا مقداری را داخلش بگذاریم . مقادیر را با استفاده از کاما از هم جدا میکنیم 