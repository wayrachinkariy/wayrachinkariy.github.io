export type Project = {
    slug:string;
    title:string;
    category:string;
    summary:string;
    stack:string[];
    status:string;
};

export const projects = [
 {
    slug:"programa-nacional-cuna-mas",
    title:"Programa Nacional Cuna Más",
    category:"Educación",
    summary:"Projeto demonstrativo de ingestão, tratamento e disponibilização de dados para análise. Substitua por um estudo de caso real com problema, arquitetura, decisões técnicas e resultados.",
    stack:["Python","SQL","PostgreSQL","Airflow"],
    status:"Case study · Em construção"
},
 {
    slug:"cuentacuentos",
    title:"Cuentacuentos",
    category:"Literatura",
    summary:"Demonstração de uma arquitetura de dados em camadas para organizar dados brutos, transformados e prontos para consumo analítico.",
    stack:["Databricks","PySpark","Delta Lake","dbt"],
    status:"Case study · Em construção"
}
];
