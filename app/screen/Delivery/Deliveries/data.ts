
export type DataType = {
    id: string;
    type:string;
    name: string;
    active: number;
 
}
export type DataType2 = {
    id: string;
    type:string;
    active: number;
}

export const data : DataType[] = [{
    id: "1",
    type:"enroute",
    name: "All",
    active: 1,
},
{
    id: "2",
    type:"pending",
    name: "Pending",
    active: 2,  
},
{
    id: "3",
    type:"return",
    name: "Return",
    active: 3,  
},
{
    id: "4",
    type:"ongoing",
    name: "Ongoing",
    active: 4,  
},
];

