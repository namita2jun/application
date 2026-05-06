class Course {
    courseName: string;

    constructor( courseName: string){
        this.courseName = courseName;
    }

    disp(): void{
        console.log("course name:"+ this.courseName);
    }
}
var obj = new Course("Data Analytics");
obj.disp();