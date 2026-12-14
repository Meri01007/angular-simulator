import { afterEveryRender } from '@angular/core';

function calculate(a: number, b: number): number {
  return a + b;
}
console.log(calculate(2, 2));

let uploadStatus: 'loading' | 'success' | 'error';

let textFormat: 'uppercase' | 'lowercase' | 'capitalize';

interface UserBio {
  name: string;
  surname: string;
  age?: number;
  country: string;
}

interface User extends UserBio {
  email: string;
}

function istextFormat(text: string, textFormat: 'uppercase' | 'lowercase' | 'capitalize'): string {
  if (textFormat === 'uppercase') {
    return text.toUpperCase();
  } else if (textFormat === 'lowercase') {
    return text.toLowerCase();
  } else {
    return text[0].toLocaleUpperCase() + text.slice(1);
  }
}

function replacingSymbol(text: string, symbol: string): string {
  return text.replaceAll(symbol, '');
}
console.log(replacingSymbol('Vscode', 's'));

const usersArray: UserBio[] = [
  {
    name: 'Meri',
    surname: 'Meri',
    age: 77,
    country: 'Turkmenistan',
  },
  {
    name: 'Ayhan',
    surname: 'Atayev',
    age: 25,
    country: 'Turkmenistan',
  },
  {
    name: 'Dmitry',
    surname: 'Sokolov',
    country: 'Russia',
  },
];

const filteredByCountry = usersArray.filter((user) => user.country === 'Turkmenistan');
console.log(filteredByCountry);