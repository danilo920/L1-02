//Área pública
const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
 
router.get("/", (req, res)=>{
    res.render("pages/index",{"resultado":null, "valores":{"dia":""}});
})
 
    router.post("/classificar",
        body("dia")
        .isInt({min: 2 , max: 7}) .withMessage ('Deve conter um numero inteiro de 2 até 7'),

        (req, res) => {

            const listaErros = validationResult(req);

    if(listaErros.isEmpty()){
        let dia = parseInt(req.body.dia);
    let categoria = "Valor Invalido";

    if(dia == 1 ) {
        categoria = "Domingo";
    } else if(dia == 2){
        categoria = "Segunda-Feira";
    } else if (dia == 3) {
        categoria = "Terça-Feira";
    } else if (dia == 4) {
        categoria = "Quarta-Feira";
        } else if (dia == 5) {
        categoria = "Quinta-Feira";
        } else if (dia == 6) {
        categoria = "Sexta-Feira";
        } else if (dia == 7) {
        categoria = "Sabado";
        }

 let objJson = {"categoria":categoria}
    res.render("pages/index", {  "listaErros": null, "resultado":objJson, "valores":{"dias":req.body.dia}})

    }else{
        console.log(listaErros);
               res.render("pages/index", { "listaErros": listaErros, "resultado": null, "valores": { "idade": req.body.dia } })
    }
})


    

 
module.exports = router;