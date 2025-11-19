const  isuppercase= require('../utils/esmayuscula');

describe('calculator', () => {
    test.each`
      sentence | expectedResult  
      ${"hola"}       | ${false}        
      ${"Hola"}      | ${false}    
      ${"HOLA"}       | ${true} 
      ${"HOLA MUNDO"}       | ${true}
      ${" "}       | ${true}

    `('$sentence should return $expectedResult', ({sentence,expectedResult}) => {
      expect(isuppercase(sentence,expectedResult)).toBe(expectedResult);
    });
  });