import { isValidTodo, getTodoPriority } from './todoUtils';

describe('Todo Utils', () => {
  
  // VOORBEELD - Deze test is al ingevuld om te laten zien hoe het werkt
  test('VOORBEELD: isValidTodo geeft true voor normale tekst', () => {
    const result = isValidTodo('Boodschappen doen');
    expect(result).toBe(true);
  });

  test('isValidTodo geeft false voor lege string', () => {
    const result = isValidTodo('')
    // TODO: Test of '' invalid is
    expect(result).toBe(false);
  });

  test('getTodoPriority geeft high voor urgent', () => {
    const result = getTodoPriority('urgent');
    expect(result).toBe("high"); 
  });

  test('getTodoPriority geeft low voor normale todo', () => {
    const result = getTodoPriority('');
    expect(result).toBe("low"); // Deze test faalt! Vervang deze regel met je eigen test
  });

});
