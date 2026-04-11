import  {test} from './myfixtures';

test("Fixture test demo", async ({name, age}: { name: string; age: number }) => {
    console.log(`Name: ${name}, Age: ${age+13}`);
});