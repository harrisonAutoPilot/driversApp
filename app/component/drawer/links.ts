const truck = require("../../asset/image/truckImg.png");
const note = require("../../asset/image/BellSimple.png");
const support = require("../../asset/image/textChat.png");
const question = require("../../asset/image/question.png");
const doc = require("../../asset/image/docc.png");


export type TLinks = {
    id: string;
    name: string;
    icon: any;
    route: string;
}
const links: TLinks[] = [{
    id: "1",
    name: "My Deliveries",
    icon: truck,
    route: "Delivery"
},
{
    id: "2",
    name: "Notification" ,
    icon: note,
    route: "Notification"
 },
{
    id: "3",
    name: "Support",
    icon: support,
    route: "Support"
},
{
    id: "4",
    name: "Frequently Asked Questions",
    icon: question,
    route: "question"
},
{
    id: "5",
    name: "Terms of Use & Privacy Policy" ,
    icon: doc,
    route: "term"
},

];

export default links;