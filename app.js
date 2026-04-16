//Takrorlash operatorlari
//while
let num =10;
while(num>0){
    console.log(num);
    num=num-1 //infinity
    
}

// do while
do{
    console.log(num);
    num =num-1
    
}while(num>0)
//for-array elementlari va index muhim bo'lgan
const arr = [1,2,3,4,5]

//for each
for(let i =  0;i <arr.length;i++){
    console.log(i); //array indexlari
    console.log(arr[i]); //array elementlari
    
    
}
//for of-index muhim bo'lmaganda
for(key of arr){
    console.log(key); //array elementlari
    
}