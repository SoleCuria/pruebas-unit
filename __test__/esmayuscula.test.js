const isuppercase = require('../utils/esmayuscula');

test("verificar si hola es mayuscula", () => {

        expect(isuppercase("hola")).toBe(false);

}) 

test("verificar si Hola es mayuscula", () => {

        expect(isuppercase("Hola")).toBe(false);

}) 
test("verificar si HOLA es mayuscula", () => {

        expect(isuppercase("HOLA")).toBe(true);

}) 
