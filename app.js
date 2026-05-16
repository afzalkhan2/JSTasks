// Q No.1

var arr=[23,45,62,44]
var sum=0;

for(var i=0;i<arr.length;i++){

   sum+=arr[i];

}

document.write(" Sum of all Elemets "+sum)


// Q No.2

var arr=[23,45,62,44]
var sum=0;

for(var i=0;i<arr.length;i++){

   sum+=arr[i];

}

var average=(sum/arr.length);

document.write("<br> Average of all Elements "+average)


// Q No.3

var userName1="afzal"
var password1="12345"

var userName2=prompt("Please enter username: ")
var password2=prompt("Please Enter password:  ")

if(!userName2 || !password2){
document.write(" <br> Please Enter your username or password")

}else{


if(userName1==userName2 && password1==password2){

document.write(" <br> Login Successful  ")

}else{

document.write("<br> Invalid Credentials  ")

}
} 


// Q No.4

var billamount=+prompt("Please Eneter your bill:  ")
var discount=0;
var finalBill=0;

if(!billamount ||isNaN(billamount)){

    document.write("<br>  Please Enter your Bill or only numbers allowed")
}else{
if(billamount>5000){

    discount=((billamount*20)/100)
    finalBill=billamount-discount;
    document.write(" <br> Your discount is  "+discount+" Now, you will have to pay  "+finalBill)
}else if(billamount>2000){

    discount=((billamount*10)/100)
    finalBill=billamount-discount;
    document.write(" <br>  Your discount is  "+discount+" Now, you will have to pay  "+finalBill)

}else{

    finalBill=billamount;
    document.write(" <br> No discount. You will have to pay  "+finalBill)


}
}