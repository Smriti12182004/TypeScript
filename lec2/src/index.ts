//arg can be of type string array or number array
// string[] or number[]---->(string|number)
type strOrNum=string|number
function firstValue(arg: strOrNum[]) {
    return arg[0];
}
let val=firstValue(["a","b","c","d"]);
let val2=firstValue([1,2,3,4]);
let val3=firstValue([1,"b",3]);

//val--->a
// val.toUpperCase();//giving error====>isme type preswve ni ho raha hai 
// union mein type preseve nahi rehte

//generic
function firstValue2<T>(arg:T[]){
    return arg[0];
}
let resultVal=firstValue2<string>(["a","b","c","d"]);//inn dono mein value preseved reh rahi hai
let resultVal2=firstValue2<number>([1,2,3,4]);
let firstValue3=firstValue2<string>([]);
resultVal?.toUpperCase();//agar value hai to upper case kar do otherwise undefined return karo
resultVal2?.toString();

//Hashmap<>map=new Hashmap<>();
// map1
// 1:[],
// 2:[],
// 3:[]

// map2
// "a":[],
// "b":[]


//?:used to make a parameter optional
//requirement:::> jp user phone number nahi dalna chahta hai to uske liye phone number optional hona chahiye
interface User{
    name:string;
    email:string;
    phone?:number;//here question mark is used to make phone number optional
}

let user:User={
    name:"John Doe",
    email:"john@example.com",
    phone:1234567890
}
let user2:User={
    name:"buzz",
    email:"buzz@example.com",
    // phone:undefined  simply remove phone number to make it optional

}
console.log(user2.phone);

//read only
// requirement:::> once we set the value of a property then we should not be able to change it;
interface Car{
    readonly color:string;
    model:string;
}
