//strictNullChecks: true
// let email: string = "example@example.com";
// email = undefined; 

let phoneNumber: string | null = null;
phoneNumber = "123-456-7890";

let address: string | undefined;
address = "123 Main St";

//void type
function greet(name: string | null):void{
    if (name) {
        console.log(`Hello, ${name}!`);
    } else {
        console.log("Hello, guest!");
    }
}

//never type
function throwError(message: string): never {
    throw new Error(message);
}

// Example usage
greet("Alice");
greet(null);

// en decommentant la ligne ci-dessous, vous pouvez voir comment la fonction throwError fonctionne.
// throwError("This is an error message.");


// Ne pas utiliser le type any, sauf si c'est absolument nécessaire. Le type any désactive la vérification de type et peut entraîner des erreurs difficiles à détecter. Utilisez plutôt des types spécifiques ou des types génériques pour maintenir la sécurité de type dans votre code.
let data: any = "n'importe quoi";
