var Course = /** @class */ (function () {
    function Course(courseName) {
        this.courseName = courseName;
    }
    Course.prototype.disp = function () {
        console.log("course name:" + this.courseName);
    };
    return Course;
}());
var obj = new Course("Data Analytics");
obj.disp();
