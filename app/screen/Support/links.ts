const chat = require("../../asset/image/chat.png");
const call = require("../../asset/image/call.png");
const mail = require("../../asset/image/mail.png");


export type TLinks = {
    id: string;
    name: string;
    icon: any;
    desc:string;
    route: string;

}
const links: TLinks[] = [{
    id: "1",
    name: "Contact Us",
    desc:"Tap to contact call center",
    icon: call,
    route: "call"
},
{
    id: "2",
    name: "Chat with us" ,
    desc:"Live chat with our customer support",
    icon: chat,
    route: "chat"
 },
{
    id: "3",
    name: "Email Us",
    desc:"We will reply as quickly as possible",
    icon: mail,
    route: "mail"
}


];

export default links;