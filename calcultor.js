var three=document.getElementById("three");
var add=document.getElementById("add");
var sub=document.getElementById("sub");
var muilt=document.getElementById("muilt");
var divv=document.getElementById("divv");
function thr(value){
    three.value += value
}

function result(){
var mmm=[];
var mnm=[];
var input=three.value;
var mlm=three.value;
var bnb=three.value;
var vvv
for(var i=0;i<input.length;i++){
    if(input[i]=='+' || input[i]=='-'||input[i]=='*'||input[i]=='/'){
        break;
    }
    else {
    mmm.push(input[i]);
    }
}
for(var j=(mlm.length)-1;j>0;j--){
    if(mlm[j]=='+' || mlm[j]=='-'||mlm[j]=='*'||mlm[j]=='/'){
        break;
    }
    else {
       mnm.push(mlm[j]);
    }
}
 var vvv = Number(mmm.join(""));
 var cc=Number(mnm.reverse().join(""));
for(var b=0;b<bnb.length;b++){
    if(bnb[b]=='+'){
        three.value=vvv+cc;
        console.log(vvv+cc);
    }
    else if(bnb[b]=='-'){
        three.value=vvv-cc;
    }
    else if(bnb[b]=='*'){
        three.value=vvv*cc;
    }
    else if(bnb[b]=='/'){
        three.value=vvv/cc;
    }
}

}
function delet(){
    three.value=three.value.slice(0,-1);
}
function cancle(){
  three.value="";
}
