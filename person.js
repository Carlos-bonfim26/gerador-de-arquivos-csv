import { appendFileSync } from "fs";
import { createObjectCsvWriter } from "csv-writer";

const csvWriter = createObjectCsvWriter({
    path: "./contacts.csv",
    header: [
        {id: 'name', title: 'Name'},
        {id: 'email', title: 'Email'},  
        {id: 'phone', title: 'Phone'},
        {id: 'dataCriacao', title: 'Data Criacao'}
    ],
    append: true
});
export class Person{
    constructor(name, email, phone, dataCriacao = new Date()){
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.dataCriacao = dataCriacao;
    }
    dataCriacaoFormatted(){
       return this.dataCriacao.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }
   async saveToCSV(){
        try{
            const {name, email, phone} = this;
            await csvWriter.writeRecords([{name, email, phone, dataCriacao: this.dataCriacaoFormatted()}]);
            console.log( `${name} salvo com sucesso!`);
        }catch(err){
            console.error("Erro ao salvar no CSV:", err);
        }
    }
}