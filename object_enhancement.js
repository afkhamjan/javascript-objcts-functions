//factory funtion

function createcourse(){
    const course = {
    lecture :20,
    section : 3,
    title :'javascript',

    notes:{
        introduction :"welcome to js course"
    },
    enroll(){
        console.log("u r successfully enrolled");
    }

 }
return course;
}

//const course = createcourse();
//course.enroll();          


//constructor function
function Course(title){
    this.title = title;
    this.enroll = function(){
        console.log("successfully enrolled")
    }
}

const course = new Course('javascript');
console.log(course.constructor)