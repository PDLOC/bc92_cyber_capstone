export default class Validation {
    checkEmpty(value, divId, mess) {
        if (value === "") {
            document.getElementById(divId).innerHTML = mess;
            document.getElementById(divId).style.display = "block";
            return false;
        } else {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "block";
            return true;
        }
    }
}