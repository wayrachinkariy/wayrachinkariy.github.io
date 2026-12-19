export type Book = {
    slug:string;
    title:string;
    author:string;
    genre:string;
    cover:string;
    age:string;
    themes:string[];
    shortDescription:string;
    description:string;
    year:number;
    pages:number;
    language:string;
    publisher:string;
    isbn:string;
    buyLinks:{
        label:string;
        url:string
    }[]
};

export const books: Book[] = [
 {
    slug:"una-desconocida-conocida",
    title:"Una Desconocida Conocida",
    author:"Wayra Chinkariy",
    genre:"Ficção Cristã",
    cover:"/media/books/una-desconocida-conocida/01.png",
    age:"15+",
    themes:["natureza","família","valores"],
    shortDescription:"Uma narrativa sobre fé e plano de Deus.",
    description:"Alva es una joven que emprende un viaje familiar anhelado, pero por infortunios de la vida termina en el seno de una familia extranjera que le oculta una gran verdad.",
    year:2026,
    pages:32,
    language:"Español / Português",
    publisher:"Wattpad",
    isbn:"",
    buyLinks:[{label:"Comprar",url:"#"}]
},
 {
    slug:"sociedades-rotas",
    title:"Sociedades Rotas",
    author:"Wayra Chinkariy",
    genre:"Distopia",
    cover:"/media/books/sociedades-rotas/01.png",
    age:"15+",
    themes:["família","infância","amadurecimento"],
    shortDescription:"Uma história sobre infâncias, vínculos e as marcas que permanecem.",
    description:"Una serie de sucesos llevan a las familias de 4 niños que viven realidades diferentes a que terminen enfrentándose a un mundo que inesperadamente se va carcomiendo desde sus cimientos.",
    year:2026,
    pages:120,
    language:"Español / Português",
    publisher:"Wattpad",
    isbn:"",
    buyLinks:[{label:"Comprar",url:"#"}],
},
 {
    slug:"dejo-las-99-y-tambien-a-mi",
    title:"Dejó las 99 y también a mí",
    author:"Wayra Chinkariy",
    genre:"Ficção Cristã",
    cover:"",
    age:"Adulto",
    themes:["fé","esperança","relacionamentos"],
    shortDescription:"Uma narrativa de fé, escolhas e transformação.",
    description:"En proceso de escrita.",
    year:2026,
    pages:240,
    language:"Español",
    publisher:"Independente",
    isbn:"",
    buyLinks:[{label:"Comprar",url:"#"}]
},
 {
    slug:"el-peso-de-la-consciencia",
    title:"El peso de la consciencia",
    author:"Wayra Chinkariy",
    genre:"Livro infantil ilustrado",
    cover:"",
    age:"6-7",
    themes:["fé","esperança","relacionamentos"],
    shortDescription:"Uma narrativa sobre valores.",
    description:"Cláudia se mede e se pesa todos os dias para acompanhar o seu crescimento, mas um dia, quando come uma torta de morango antes da hora, desobedecendo a sua mãe, percebe que seu peso aumentou muito no dia seguinte. Logo ela entende que a consciência dela ficou pesada após mentir para a mãe que não havia comido.",
    year:2026,
    pages:28,
    language:"Español / Português",
    publisher:"Independente",
    isbn:"",
    buyLinks:[{label:"Comprar",url:"#"}]
}
];