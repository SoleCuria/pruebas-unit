const palindromo = require('../utils/palindromo');

test("verificar si roma es palindromo", () => {

        expect(palindromo("roma")).toBe("amor");

}) 
test("verificar si sole es palindromo", () => {

        expect(palindromo("sole")).toBe("elos");

}) 

test("verificar si hola, mundo es palindromo", () => {

        expect(palindromo("hola, mundo")).toBe("odnum ,aloh");

}) 
