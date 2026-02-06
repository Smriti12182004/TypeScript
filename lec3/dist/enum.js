"use strict";
//enum--->set of constant values.
Object.defineProperty(exports, "__esModule", { value: true });
function addProduct(role) {
    if (role === "user") {
        return "not authorized";
    }
    //logic to add produxt
    return "product added";
}
addProduct("admin");
addProduct("user");
// addProduct("asadad");
//enum type
var RoleEnum;
(function (RoleEnum) {
    RoleEnum[RoleEnum["user"] = 0] = "user";
    RoleEnum[RoleEnum["admin"] = 1] = "admin";
})(RoleEnum || (RoleEnum = {}));
console.log(RoleEnum.user);
console.log(RoleEnum.admin);
//# sourceMappingURL=enum.js.map