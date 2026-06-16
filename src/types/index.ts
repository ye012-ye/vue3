export interface PersonInter{
    id:string,
    name:string,
    age:number
    // ? 可选属性
    x?:number
}

export type Persons = Array<PersonInter>