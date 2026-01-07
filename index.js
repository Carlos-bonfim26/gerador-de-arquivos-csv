import { Person } from "./person.js";
import prompt from "prompt";
import dns from "dns";
import validator from "validator";

prompt.start();
prompt.message = "";


function isValidEmail(email) {
  return new Promise((resolve) => {
    if (!validator.isEmail(email)) {
      return false;
    }
    const domain = email.split("@")[1];

    dns.resolveMx(domain, (err, addresses) => {
      if (err || addresses.length === 0) {
        resolve(false);
      } else {
        resolve(true);
      }
    });
  });
}
const startApp = async () => {
  try {
    const questions = [
      {
        name: "nome",
        description: "digite seu nome",
      },
      {
        name: "email",
        description: "digite seu email",
      },
      {
        name: "telefone",
        description: "digite seu telefone",
      },
    ];
    const responses = await prompt.get(questions);
    const person = new Person(
      responses.nome,
      responses.email,
      responses.telefone
    );
    if (!(await isValidEmail(responses.email))) {
      console.log("Email inválido. Tente novamente.");
      return startApp();
    }
    await person.saveToCSV();

    const { again } = await prompt.get({
      name: "again",
      description: "deseja adicionar outro contato? (s/n)",
    });
    if (again.toLowerCase() === "s") {
      await startApp();
    }
  } catch (err) {
    console.error("Error during input:", err);
  }
};
startApp();
