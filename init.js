const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
    .then(() => {
        console.log("connection successful");
    })
    .catch(err => 
        console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats =[
    {
    from: "amit",
    to: "rohan",
    msg: "did you finish the assignment",
    created_at: new Date()
    },
    {
    from: "priya",
    to: "karan",
    msg: "let's meet after class",
    created_at: new Date()
    },
    {
    from: "vikas",
    to: "anita",
    msg: "can you send me the notes",
    created_at: new Date()
    },
    {
    from: "sneha",
    to: "rahul",
    msg: "are you coming to the event",
    created_at: new Date()
    },
    {
    from: "arjun",
    to: "neha",
    msg: "i will call you later",
    created_at: new Date()
    },
    {
    from: "manish",
    to: "pooja",
    msg: "the meeting is at 5 pm",
    created_at: new Date()
    },
    {
    from: "deepak",
    to: "nidhi",
    msg: "please check the document",
    created_at: new Date()
    },
    {
    from: "sahil",
    to: "meena",
    msg: "did you submit the project",
    created_at: new Date()
    },
    {
    from: "ravi",
    to: "ankita",
    msg: "let's study together tomorrow",
    created_at: new Date()
    },
    {
    from: "akash",
    to: "riya",
    msg: "send me the presentation file",
    created_at: new Date()
    },
    {
    from: "tarun",
    to: "kavya",
    msg: "are you free this evening",
    created_at: new Date()
    }
];

Chat.insertMany(allChats).then((res) =>{
    console.log(res)
}).catch((err) => {
    console.log(err)
});