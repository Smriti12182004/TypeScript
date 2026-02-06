"use strict";
//type narrowing
Object.defineProperty(exports, "__esModule", { value: true });
//union ----type widening
function somevalue(arg) {
    if (typeof arg === "string") {
        arg.toLowerCase(); //error 
    }
    return arg;
}
somevalue("AAASDFDD@##");
somevalue(123);
somevalue(true);
let e = {
    name: "John",
    empId: 123,
    salary: 50000,
    projectId: "sddffg"
};
function returnPhone(arg) {
    if ("phone" in arg) {
        return arg.phone;
    }
    return 0;
}
returnPhone(e);
//instamce of 
//# sourceMappingURL=index.js.map