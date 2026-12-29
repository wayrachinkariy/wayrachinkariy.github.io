export type Book = {
    slug:string;
    title:string;
    author:string;
    genre:string;
    category:string;
    cover:string;
    age:string;
    RecommendedAge:string;
    themes:string[];
    shortDescription:string;
    description:string;
    year:number;
    pages?:number | null;
    language:string;
    status:string;
    publisher?:string;
    isbn?:string;
    links:{
        label:string;
        url?:string;
        sendMail?: string
    }[]
};