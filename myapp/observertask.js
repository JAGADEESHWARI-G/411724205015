let students = [];

function attach(student){
    students.push(student);
}

function detach(student){
    let newStudents = [];

    for(let s of students){
        if(s != student){
            newStudents.push(s);
        }
    }

    students = newStudents;
}

function notify(message){
    for(let s of students){
        console.log(s + " received notification: " + message);
    }
}

function schoolAnnouncement(type){

    console.log("\nSchool Announcement:");

    if(type == 1){
        console.log("Holiday Tomorrow!");
        notify("Holiday Tomorrow!");
    }
    else if(type == 2){
        console.log("Exam starts on Monday!");
        notify("Exam starts on Monday!");
    }
    else if(type == 3){
        console.log("Happy Diwali!");
        notify("Happy Diwali!");
    }
    else{
        console.log("Invalid Announcement");
    }
}
attach("Rahul");
attach("Priya");
attach("Arun");
schoolAnnouncement(1);
detach("Priya");
schoolAnnouncement(3);