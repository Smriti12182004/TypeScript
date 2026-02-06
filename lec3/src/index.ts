//type narrowing

//union ----type widening
function somevalue(arg:string|number|boolean){
    if(typeof arg === "string"){
    arg.toLowerCase();//error 
    }
    return arg;
}
somevalue("AAASDFDD@##");
somevalue(123);
somevalue(true);

interface Emp{
    name:string;
    empId:number,
    salary:number,
    phone?:number
}
interface TeamLead{
    name:string,
    empId:number,
    salary:number,
    projectId:string
}
type EmpOrTeamLead=Emp|TeamLead;

let e:EmpOrTeamLead={
    name:"John",
    empId:123,
    salary:50000,
    projectId:"sddffg"
}
function returnPhone(arg:EmpOrTeamLead){
    if("phone" in arg){
        return arg.phone;
    }
    return 0;
}
returnPhone(e);


//instamce of 