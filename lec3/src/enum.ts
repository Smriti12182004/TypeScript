//enum--->set of constant values.

//union type
type Role="user"|"admin"
function addProduct(role:Role):string{
    if(role==="user"){
        return "not authorized";
    }
    //logic to add produxt
    return "product added";
}
addProduct("admin");
addProduct("user");
// addProduct("asadad");

//enum type:1st one is zero and rest will be incremented by 1
enum RoleEnum
{
    user="user",
    admin="admin"
}
console.log(RoleEnum.user);//1
console.log(RoleEnum.admin);//2
function addProduct2(role:RoleEnum):string{
    if(role==="user"){
        return "not authorized";
    }
    //logic to add produxt
    return "product added";
}
addProduct2(RoleEnum.admin);
addProduct2(RoleEnum.user);
addProduct2(RoleEnum.admin);