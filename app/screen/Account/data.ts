
export type DataType = {
    id: string;
    type:string;
    name: string;
    active: number;
    route: string;  
}
export type DataType2 = {
    id: string;
    type:string;
    active: number;
    route: string;  
}

export const data : DataType[] = [{
    id: "1",
    type:"enroute",
    name: "PROFILE",
    active: 1,
    route: "CustomersDashboard", 
},
{
    id: "2",
    type:"completed",
    name: "PIN-SETTINGS",
    active: 2,
    route: "SavedItem", 
},

];

