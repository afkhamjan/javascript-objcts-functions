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

course.enroll()
console.log(course.title)
console.log(course)

course.prize = 999
console.log(course.prize)