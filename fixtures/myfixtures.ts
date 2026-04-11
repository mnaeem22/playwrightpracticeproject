import {test as myTest} from '@playwright/test';

type naeem = {
    name: string;
    age: number;
}
const myFixture = myTest.extend<naeem>({
    name: "Naeem",
    age: 30 
})
export const test = myFixture;