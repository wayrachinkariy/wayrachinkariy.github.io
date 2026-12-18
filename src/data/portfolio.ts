export type Book = {slug:string;title:string;author:string;genre:string;cover:string;age:string;themes:string[];shortDescription:string;description:string;year:number;pages:number;language:string;publisher:string;isbn:string;buyLinks:{label:string;url:string}[]};
export const books: Book[] = [
 {
    slug:"sociedades-rotas",
    title:"Sociedades Rotas",
    author:"Wayra Chinkariy",
    genre:"Distopia",
    cover:"/media/books/sociedades-rotas/01.png",
    age:"15+",
    themes:["família","infância","amadurecimento"],
    shortDescription:"Uma história sobre infância, vínculos e as marcas que permanecem.",
    description:"Insira aqui a sinopse completa da obra, apresentando o conflito central, os personagens e os temas sem revelar o desfecho.",
    year:2026,
    pages:120,
    language:"Português",
    publisher:"Editora / independente",
    isbn:"A preencher",
    buyLinks:[{label:"Comprar",url:"#"}],
},
 {
    slug:"una-desconocida-conocida",
    title:"Una Desconocida Conocida",
    author:"Wayra Chinkariy",
    genre:"Ficção Cristã",
    cover:"/media/books/una-desconocida-conocida/01.png",
    age:"15+",
    themes:["natureza","família","valores"],
    shortDescription:"Narrativas delicadas que aproximam crianças da natureza e da imaginação.",
    description:"Insira aqui a sinopse completa do livro infantil.",
    year:2026,
    pages:32,
    language:"Português"
    ,publisher:"Editora / independente",
    isbn:"A preencher",
    buyLinks:[{label:"Comprar",url:"#"}]
},
 {slug:"ficcao-crista",title:"Dejó las 99 y también a mí",author:"Wayra Chinkariy",genre:"Ficção cristã",cover:"",age:"Adulto",themes:["fé","esperança","relacionamentos"],shortDescription:"Uma narrativa de fé, escolhas e transformação.",description:"Insira aqui a sinopse completa da obra.",year:2026,pages:240,language:"Português",publisher:"Editora / independente",isbn:"A preencher",buyLinks:[{label:"Comprar",url:"#"}]},
 {slug:"el-peso-de-la-consciencia",title:"El peso de la consciencia",author:"Wayra Chinkariy",genre:"Livro infantil ilustrado",cover:"",age:"Infantil",themes:["fé","esperança","relacionamentos"],shortDescription:"Uma narrativa de fé, escolhas e transformação.",description:"Insira aqui a sinopse completa da obra.",year:2026,pages:240,language:"Português",publisher:"Editora / independente",isbn:"A preencher",buyLinks:[{label:"Comprar",url:"#"}]}
];
export const talks = [
 {
    slug:"educacao-intercultural",
    title:"Educação intercultural na prática",
    photos: [
        "/media/talks/autoestima-e-identidade/01.jpeg"
    ],
    audience:"Educadores",
    summary:"Caminhos para reconhecer repertórios culturais, promover pertencimento e enriquecer a aprendizagem.",
    description:"Apresente a proposta, objetivos, público, duração, formato, conteúdos abordados e resultados esperados.",
    duration:"60–90 minutos",
    format:"Presencial ou online",
    topics:["interculturalidade","inclusão","práticas pedagógicas"]
},
 {
    slug:"autoestima-e-identidade",
    title:"Autoestima, identidade e pertencimento",
    photos: [
        "/media/talks/autoestima-e-identidade/01.jpeg"
    ],
    audience:"Estudantes e famílias",
    summary:"Uma conversa sobre identidade, autoconhecimento, respeito e construção da autoestima.",
    description:"Detalhe a palestra, a abordagem, atividades e recursos audiovisuais.",
    duration:"50–60 minutos",
    format:"Presencial ou online",
    topics:["autoestima","identidade","diversidade"]
},
 {
    slug:"literatura-e-infancia",
    title:"Literatura e desenvolvimento na infância",
    photos: [
        "/media/talks/autoestima-e-identidade/01.jpeg"
    ],
    audience:"Famílias e educadores",
    summary:"Como histórias podem abrir conversas, ampliar repertórios e apoiar o desenvolvimento infantil.",
    description:"Detalhe a palestra e inclua fotos, vídeos, depoimentos e materiais relacionados.",
    duration:"60 minutos",
    format:"Presencial ou online",
    topics:["literatura infantil","leitura","desenvolvimento"]}
];
export const skills = ["Python","SQL","PostgreSQL","Power BI","Databricks","Apache Spark","dbt","Apache Airflow","Azure","AWS","ETL / ELT","Git & Docker"];

export const dataProjects = [
 {slug:"pipeline-analytics",title:"Pipeline de dados analítico",category:"Data engineering",summary:"Projeto demonstrativo de ingestão, tratamento e disponibilização de dados para análise. Substitua por um estudo de caso real com problema, arquitetura, decisões técnicas e resultados.",stack:["Python","SQL","PostgreSQL","Airflow"],status:"Case study · Em construção"},
 {slug:"lakehouse-platform",title:"Arquitetura Lakehouse",category:"Modern data platform",summary:"Demonstração de uma arquitetura de dados em camadas para organizar dados brutos, transformados e prontos para consumo analítico.",stack:["Databricks","PySpark","Delta Lake","dbt"],status:"Case study · Em construção"}
];
